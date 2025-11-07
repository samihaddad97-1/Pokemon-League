import { TestBed } from '@angular/core/testing';
import { TournamentService } from './tournament.service';
import { TournamentPokemon } from '../models/tournament-pokemon.model';

describe('TournamentService Tests:', () => {
    let service: TournamentService;

    beforeEach(() => {
        TestBed.configureTestingModule({});
        service = TestBed.inject(TournamentService);
    });

    it('should be created', () => {
        expect(service).toBeTruthy();
    });

    it('should simulate round robin tournament', () => {
        const pokemons: TournamentPokemon[] = [
            {
                id: 1,
                name: 'Pikachu',
                type: 'electric',
                baseExperience: 112,
                wins: 0,
                losses: 0,
                ties: 0,
                winRate: 0,
                image: null,
            },
            {
                id: 2,
                name: 'Charizard',
                type: 'fire',
                baseExperience: 240,
                wins: 0,
                losses: 0,
                ties: 0,
                winRate: 0,
                image: null,
            },
        ];

        const result = service.simulateRoundRobin(pokemons);

        expect(result.length).toBe(2);
        expect(result[0].wins + result[0].losses + result[0].ties).toBe(1);
        expect(result[1].wins + result[1].losses + result[1].ties).toBe(1);
    });

    it('should calculate win rates correctly', () => {
        const pokemons: TournamentPokemon[] = [
            {
                id: 1,
                name: 'A',
                type: 'water',
                baseExperience: 100,
                wins: 0,
                losses: 0,
                ties: 0,
                winRate: 0,
                image: null,
            },
            {
                id: 2,
                name: 'B',
                type: 'fire',
                baseExperience: 100,
                wins: 0,
                losses: 0,
                ties: 0,
                winRate: 0,
                image: null,
            },
        ];

        const result = service.simulateRoundRobin(pokemons);

        // Water beats fire, so A should have 100% win rate
        expect(result[0].wins).toBe(1);
        expect(result[0].winRate).toBe(100);
        expect(result[1].losses).toBe(1);
        expect(result[1].winRate).toBe(0);
    });

    it('should handle ties when no type advantage and equal experience', () => {
        const pokemons: TournamentPokemon[] = [
            {
                id: 1,
                name: 'A',
                type: 'normal',
                baseExperience: 100,
                wins: 0,
                losses: 0,
                ties: 0,
                winRate: 0,
                image: null,
            },
            {
                id: 2,
                name: 'B',
                type: 'normal',
                baseExperience: 100,
                wins: 0,
                losses: 0,
                ties: 0,
                winRate: 0,
                image: null,
            },
        ];

        const result = service.simulateRoundRobin(pokemons);

        expect(result[0].ties).toBe(1);
        expect(result[1].ties).toBe(1);
    });

    it('should resolve by base experience when no type advantage', () => {
        const pokemons: TournamentPokemon[] = [
            {
                id: 1,
                name: 'Strong',
                type: 'normal',
                baseExperience: 200,
                wins: 0,
                losses: 0,
                ties: 0,
                winRate: 0,
                image: null,
            },
            {
                id: 2,
                name: 'Weak',
                type: 'normal',
                baseExperience: 50,
                wins: 0,
                losses: 0,
                ties: 0,
                winRate: 0,
                image: null,
            },
        ];

        const result = service.simulateRoundRobin(pokemons);

        expect(result[0].wins).toBe(1);
        expect(result[1].losses).toBe(1);
    });
});
