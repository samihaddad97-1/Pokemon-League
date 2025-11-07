import { TestBed } from '@angular/core/testing';
import { HttpClientTestingModule, HttpTestingController } from '@angular/common/http/testing';
import { PokemonService } from './pokemon.service';
import { PokeApiPokemon } from '../models/tournament-pokemon.model';

describe('PokemonService Tests:', () => {
    let service: PokemonService;
    let httpMock: HttpTestingController;

    beforeEach(() => {
        TestBed.configureTestingModule({
            imports: [HttpClientTestingModule],
        });
        service = TestBed.inject(PokemonService);
        httpMock = TestBed.inject(HttpTestingController);
    });

    afterEach(() => {
        httpMock.verify();
    });

    it('should be created', () => {
        expect(service).toBeTruthy();
    });

    it('should fetch 16 unique pokemons', (done) => {
        const mockPokemon: PokeApiPokemon = {
            id: 1,
            name: 'pikachu',
            base_experience: 112,
            types: [{ slot: 1, type: { name: 'electric', url: '' } }],
            sprites: { front_default: 'image.png' },
        };

        service.getPokemons().subscribe((pokemons) => {
            expect(pokemons.length).toBe(16);
            expect(pokemons[0]).toEqual({
                id: 1,
                name: 'Pikachu',
                type: 'electric',
                baseExperience: 112,
                wins: 0,
                losses: 0,
                ties: 0,
                winRate: 0,
                image: 'image.png',
            });
            done();
        });

        const requests = httpMock.match((req) => req.url.includes('pokeapi.co'));
        expect(requests.length).toBe(16);
        requests.forEach((req) => req.flush(mockPokemon));
    });

    it('should capitalize pokemon names', (done) => {
        const mockPokemon: PokeApiPokemon = {
            id: 25,
            name: 'charizard',
            base_experience: 240,
            types: [{ slot: 1, type: { name: 'fire', url: '' } }],
            sprites: { front_default: null },
        };

        service.getPokemons().subscribe((pokemons) => {
            expect(pokemons[0].name).toBe('Charizard');
            done();
        });

        const requests = httpMock.match((req) => req.url.includes('pokeapi.co'));
        requests.forEach((req) => req.flush(mockPokemon));
    });

    it('should handle missing sprite data', (done) => {
        const mockPokemon: PokeApiPokemon = {
            id: 1,
            name: 'test',
            base_experience: 100,
            types: [{ slot: 1, type: { name: 'normal', url: '' } }],
            sprites: { front_default: null },
        };

        service.getPokemons().subscribe((pokemons) => {
            expect(pokemons[0].image).toBeNull();
            done();
        });

        const requests = httpMock.match((req) => req.url.includes('pokeapi.co'));
        requests.forEach((req) => req.flush(mockPokemon));
    });
});
