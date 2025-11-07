import { Component, Input } from '@angular/core';
import { TournamentPokemon } from '../../models/tournament-pokemon.model';
import { CommonModule } from '@angular/common';

@Component({
    selector: 'app-pokemon-card',
    templateUrl: './pokemon-card.component.html',
    styleUrls: ['./pokemon-card.component.scss'],
    imports: [CommonModule],
})
export class PokemonCardComponent {
    @Input() pokemon!: TournamentPokemon;

    /** Display trophy icon for undefeated Pokémon (100% win rate) */
    get showTrophy(): boolean {
        return this.pokemon.winRate === 100;
    }

    /** Determine progress bar color based on win rate thresholds */
    get progressBarClass(): string {
        if (this.pokemon.winRate >= 80) return 'high';
        if (this.pokemon.winRate >= 60) return 'medium';
        return 'low';
    }
}
