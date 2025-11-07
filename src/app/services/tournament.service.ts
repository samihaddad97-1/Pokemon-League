import { Injectable } from '@angular/core';
import { TournamentPokemon } from '../models/tournament-pokemon.model';

@Injectable({ providedIn: 'root' })
export class TournamentService {
    // Type advantage rules: key beats value (e.g., water beats fire)
    private tournamentRules: Record<string, string> = {
        water: 'fire',
        fire: 'grass',
        grass: 'electric',
        electric: 'water',
        ghost: 'psychic',
        psychic: 'fighting',
        fighting: 'dark',
        dark: 'ghost',
    };

    /**
     * Simulates a round-robin tournament where each Pokémon battles every other
     * Updates wins/losses/ties for each Pokémon and calculates win rate percentage
     */
    simulateRoundRobin(pokemons: TournamentPokemon[]): TournamentPokemon[] {
        // Each Pokémon battles every other Pokémon once
        for (let i = 0; i < pokemons.length; i++) {
            for (let j = i + 1; j < pokemons.length; j++) {
                const a = pokemons[i];
                const b = pokemons[j];

                const result = this.battle(a, b);
                if (result === 1) {
                    a.wins++;
                    b.losses++;
                } else if (result === -1) {
                    b.wins++;
                    a.losses++;
                } else {
                    a.ties++;
                    b.ties++;
                }
            }
        }

        // Calculate win rate as percentage
        const totalBattles = pokemons.length - 1;
        pokemons.forEach((p) => {
            p.winRate = Math.round((p.wins / totalBattles) * 100);
        });

        return pokemons;
    }

    /**
     * Determines battle outcome between two Pokémon
     * Priority: 1) Type advantage, 2) Base experience, 3) Tie
     * @returns 1 if 'a' wins, -1 if 'b' wins, 0 for tie
     */
    private battle(a: TournamentPokemon, b: TournamentPokemon): 1 | -1 | 0 {
        // Check type advantages first
        if (this.tournamentRules[a.type] === b.type) return 1;
        if (this.tournamentRules[b.type] === a.type) return -1;

        // If no type advantage, use base experience as tiebreaker
        if (a.baseExperience > b.baseExperience) return 1;
        if (b.baseExperience > a.baseExperience) return -1;

        return 0;
    }
}
