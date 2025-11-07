import { Component, OnInit, OnDestroy, inject } from '@angular/core';
import { FormBuilder } from '@angular/forms';
import {
    BehaviorSubject,
    catchError,
    combineLatest,
    map,
    of,
    startWith,
    Subject,
    takeUntil,
    tap,
} from 'rxjs';
import { PokemonService } from '../../services/pokemon.service';
import { TournamentService } from '../../services/tournament.service';
import { TournamentPokemon } from '../../models/tournament-pokemon.model';

@Component({
    selector: 'app-dashboard',
    templateUrl: './dashboard.component.html',
    styleUrls: ['./dashboard.component.scss'],
    standalone: false,
})
export class DashboardComponent implements OnInit, OnDestroy {
    private formBuilder = inject(FormBuilder);
    // Subject for cleanup - emits when component is destroyed
    private destroyed$ = new Subject<void>();

    // State streams exposed to template via async pipe
    loading$ = new BehaviorSubject<boolean>(false);
    pokemons$ = new BehaviorSubject<TournamentPokemon[]>([]);
    error$ = new BehaviorSubject<string | null>(null);

    // Reactive form controls for sorting
    form = this.formBuilder.group({
        sortBy: ['wins'],
        direction: ['desc'],
    });

    constructor(
        private pokemonService: PokemonService,
        private tournamentService: TournamentService,
    ) {}

    ngOnInit(): void {
        this.subscribeToFormChanges();
    }

    ngOnDestroy(): void {
        // Cleanup: complete all subjects to prevent memory leaks
        this.destroyed$.next();
        this.destroyed$.complete();
        this.loading$.complete();
        this.pokemons$.complete();
        this.error$.complete();
    }

    /**
     * Fetches Pokémon, simulates tournament, and updates state
     * Flow: API fetch -> tournament simulation -> sort -> update state
     */
    simulateTournament(): void {
        this.loading$.next(true);
        this.error$.next(null);
        this.pokemonService
            .getPokemons()
            .pipe(
                map((pokemons) => this.tournamentService.simulateRoundRobin(pokemons)),
                map((pokemons) =>
                    this.sort(pokemons, this.form.value.sortBy!, this.form.value.direction!),
                ),
                tap((pokemons) => {
                    this.pokemons$.next(pokemons);
                    this.loading$.next(false);
                }),
                catchError((error) => {
                    this.error$.next('Failed to load Pokémon data. Please try again.');
                    this.loading$.next(false);
                    console.error('Error loading Pokemon:', error);
                    return of([]);
                }),
                takeUntil(this.destroyed$),
            )
            .subscribe();
    }

    private sort(list: TournamentPokemon[], key: string, direction: string): TournamentPokemon[] {
        return [...list].sort((a, b) => {
            const aValue = a[key as keyof TournamentPokemon];
            const bValue = b[key as keyof TournamentPokemon];
            const comparison =
                typeof aValue === 'string'
                    ? aValue.localeCompare(bValue as string)
                    : (aValue as number) - (bValue as number);
            return direction === 'asc' ? comparison : -comparison;
        });
    }

    trackById(_: number, p: TournamentPokemon) {
        return p.id;
    }

    /**
     * Listen to form changes and reactively re-sort the Pokémon list
     * Uses startWith to trigger initial sort with default form values
     */
    private subscribeToFormChanges(): void {
        combineLatest([this.form.valueChanges.pipe(startWith(this.form.value))])
            .pipe(
                map(([formValue]) => {
                    return this.sort(this.pokemons$.value, formValue.sortBy!, formValue.direction!);
                }),
                takeUntil(this.destroyed$),
            )
            .subscribe((sortedPokemons) => {
                this.pokemons$.next(sortedPokemons);
            });
    }
}
