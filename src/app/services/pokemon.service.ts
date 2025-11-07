import { HttpClient } from '@angular/common/http';
import { Injectable } from '@angular/core';
import { forkJoin, map, Observable } from 'rxjs';
import { PokeApiPokemon, TournamentPokemon } from '../models/tournament-pokemon.model';

const API = 'https://pokeapi.co/api/v2/pokemon';
const NUMBER_OF_POKEMONS_IN_TOURNAMENT = 16;
const NUMBER_OF_POKEMONS_IN_API = 151;

@Injectable({ providedIn: 'root' })
export class PokemonService {
    constructor(private http: HttpClient) {}

    /** Generates unique random IDs for fetching Pokémon */
    private randomUniqueIds(count: number): number[] {
        const set = new Set<number>();
        while (set.size < count) set.add(Math.floor(Math.random() * NUMBER_OF_POKEMONS_IN_API) + 1);
        return [...set];
    }

    /**
     * Fetches random Pokémon from PokéAPI and transforms to tournament format
     * Uses forkJoin to make parallel API calls for better performance
     */
    getPokemons(): Observable<TournamentPokemon[]> {
        const ids = this.randomUniqueIds(NUMBER_OF_POKEMONS_IN_TOURNAMENT);
        const requests = ids.map((id) => this.http.get<PokeApiPokemon>(`${API}/${id}`));

        return forkJoin(requests).pipe(
            map((list) =>
                list.map((p) => {
                    // Extract primary type (slot 1 is always primary type)
                    const primaryTypeObj = p.types.find((t) => t.slot === 1) ?? p.types[0];
                    const primaryType = primaryTypeObj?.type?.name ?? 'normal';

                    const image = p.sprites.front_default ?? null;

                    // Transform API response to tournament model with initial stats
                    return {
                        id: p.id,
                        name: this.capitalizeName(p.name),
                        type: primaryType,
                        baseExperience: p.base_experience ?? 0,
                        wins: 0,
                        losses: 0,
                        ties: 0,
                        winRate: 0,
                        image,
                    };
                }),
            ),
        );
    }

    private capitalizeName(s: string): string {
        if (!s) return '';
        return s[0].toUpperCase() + s.slice(1);
    }
}
