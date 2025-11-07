import { ComponentFixture, TestBed } from '@angular/core/testing';
import { ReactiveFormsModule } from '@angular/forms';
import { of, throwError } from 'rxjs';
import { DashboardComponent } from './dashboard.component';
import { PokemonService } from '../../services/pokemon.service';
import { TournamentService } from '../../services/tournament.service';
import { TournamentPokemon } from '../../models/tournament-pokemon.model';

describe('DashboardComponent Tests:', () => {
    let component: DashboardComponent;
    let fixture: ComponentFixture<DashboardComponent>;
    let pokemonService: jasmine.SpyObj<PokemonService>;
    let tournamentService: jasmine.SpyObj<TournamentService>;

    const mockPokemons: TournamentPokemon[] = [
        {
            id: 1,
            name: 'Pikachu',
            type: 'electric',
            baseExperience: 112,
            wins: 5,
            losses: 2,
            ties: 1,
            winRate: 67,
            image: null,
        },
        {
            id: 2,
            name: 'Charizard',
            type: 'fire',
            baseExperience: 240,
            wins: 7,
            losses: 1,
            ties: 0,
            winRate: 88,
            image: null,
        },
    ];

    beforeEach(async () => {
        const pokemonServiceSpy = jasmine.createSpyObj('PokemonService', ['getPokemons']);
        const tournamentServiceSpy = jasmine.createSpyObj('TournamentService', [
            'simulateRoundRobin',
        ]);

        await TestBed.configureTestingModule({
            declarations: [DashboardComponent],
            imports: [ReactiveFormsModule],
            providers: [
                { provide: PokemonService, useValue: pokemonServiceSpy },
                { provide: TournamentService, useValue: tournamentServiceSpy },
            ],
        }).compileComponents();

        pokemonService = TestBed.inject(PokemonService) as jasmine.SpyObj<PokemonService>;
        tournamentService = TestBed.inject(TournamentService) as jasmine.SpyObj<TournamentService>;

        fixture = TestBed.createComponent(DashboardComponent);
        component = fixture.componentInstance;
        fixture.detectChanges();
    });

    it('should create', () => {
        expect(component).toBeTruthy();
    });

    it('should initialize form with default values', () => {
        expect(component.form.value).toEqual({
            sortBy: 'wins',
            direction: 'desc',
        });
    });

    it('should simulate tournament successfully', () => {
        pokemonService.getPokemons.and.returnValue(of(mockPokemons));
        tournamentService.simulateRoundRobin.and.returnValue(mockPokemons);

        component.simulateTournament();

        expect(pokemonService.getPokemons).toHaveBeenCalled();
        expect(tournamentService.simulateRoundRobin).toHaveBeenCalled();
        expect(component.pokemons$.value.length).toBe(2);
    });

    it('should set loading state during tournament simulation', () => {
        pokemonService.getPokemons.and.returnValue(of(mockPokemons));
        tournamentService.simulateRoundRobin.and.returnValue(mockPokemons);

        expect(component.loading$.value).toBe(false);
        component.simulateTournament();
        expect(component.loading$.value).toBe(false);
    });

    it('should handle error when fetching pokemons', () => {
        pokemonService.getPokemons.and.returnValue(throwError(() => new Error('API Error')));

        component.simulateTournament();

        expect(component.error$.value).toBe('Failed to load Pokémon data. Please try again.');
        expect(component.loading$.value).toBe(false);
    });

    it('should sort pokemons by wins descending', () => {
        const sorted = component['sort'](mockPokemons, 'wins', 'desc');

        expect(sorted[0].wins).toBe(7);
        expect(sorted[1].wins).toBe(5);
    });

    it('should sort pokemons by wins ascending', () => {
        const sorted = component['sort'](mockPokemons, 'wins', 'asc');

        expect(sorted[0].wins).toBe(5);
        expect(sorted[1].wins).toBe(7);
    });

    it('should sort pokemons by name ascending', () => {
        const sorted = component['sort'](mockPokemons, 'name', 'asc');

        expect(sorted[0].name).toBe('Charizard');
        expect(sorted[1].name).toBe('Pikachu');
    });

    it('should clear error when starting new simulation', () => {
        component.error$.next('Previous error');
        pokemonService.getPokemons.and.returnValue(of(mockPokemons));
        tournamentService.simulateRoundRobin.and.returnValue(mockPokemons);

        component.simulateTournament();

        expect(component.error$.value).toBeNull();
    });

    it('should track pokemon by id', () => {
        const pokemon = mockPokemons[0];
        const id = component.trackById(0, pokemon);

        expect(id).toBe(1);
    });

    it('should clean up on destroy', () => {
        spyOn(component['destroyed$'], 'next');
        spyOn(component['destroyed$'], 'complete');
        spyOn(component.loading$, 'complete');
        spyOn(component.pokemons$, 'complete');
        spyOn(component.error$, 'complete');

        component.ngOnDestroy();

        expect(component['destroyed$'].next).toHaveBeenCalled();
        expect(component['destroyed$'].complete).toHaveBeenCalled();
        expect(component.loading$.complete).toHaveBeenCalled();
        expect(component.pokemons$.complete).toHaveBeenCalled();
        expect(component.error$.complete).toHaveBeenCalled();
    });
});
