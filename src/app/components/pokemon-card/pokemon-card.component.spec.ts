import { ComponentFixture, TestBed } from '@angular/core/testing';
import { PokemonCardComponent } from './pokemon-card.component';
import { TournamentPokemon } from '../../models/tournament-pokemon.model';

describe('PokemonCardComponent Tests:', () => {
    let component: PokemonCardComponent;
    let fixture: ComponentFixture<PokemonCardComponent>;

    const mockPokemon: TournamentPokemon = {
        id: 1,
        name: 'Pikachu',
        type: 'electric',
        baseExperience: 112,
        wins: 10,
        losses: 2,
        ties: 0,
        winRate: 83,
        image: 'image.png',
    };

    beforeEach(async () => {
        await TestBed.configureTestingModule({
            imports: [PokemonCardComponent],
        }).compileComponents();

        fixture = TestBed.createComponent(PokemonCardComponent);
        component = fixture.componentInstance;
        component.pokemon = mockPokemon;
        fixture.detectChanges();
    });

    it('should create', () => {
        expect(component).toBeTruthy();
    });

    it('should display trophy for 100% win rate', () => {
        component.pokemon = { ...mockPokemon, winRate: 100 };

        expect(component.showTrophy).toBe(true);
    });

    it('should not display trophy for less than 100% win rate', () => {
        component.pokemon = { ...mockPokemon, winRate: 99 };

        expect(component.showTrophy).toBe(false);
    });

    it('should return high progress bar class for win rate >= 80', () => {
        component.pokemon = { ...mockPokemon, winRate: 85 };

        expect(component.progressBarClass).toBe('high');
    });

    it('should return medium progress bar class for win rate between 60-79', () => {
        component.pokemon = { ...mockPokemon, winRate: 65 };

        expect(component.progressBarClass).toBe('medium');
    });

    it('should return low progress bar class for win rate < 60', () => {
        component.pokemon = { ...mockPokemon, winRate: 45 };

        expect(component.progressBarClass).toBe('low');
    });

    it('should handle pokemon with 0 win rate', () => {
        component.pokemon = { ...mockPokemon, wins: 0, losses: 10, winRate: 0 };

        expect(component.pokemon.winRate).toBe(0);
        expect(component.progressBarClass).toBe('low');
    });

    it('should handle pokemon with all ties', () => {
        component.pokemon = { ...mockPokemon, wins: 0, losses: 0, ties: 10, winRate: 0 };

        expect(component.pokemon.ties).toBe(10);
        expect(component.pokemon.wins).toBe(0);
        expect(component.pokemon.losses).toBe(0);
    });
});
