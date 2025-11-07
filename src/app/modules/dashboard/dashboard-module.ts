import { CommonModule } from '@angular/common';
import { NgModule } from '@angular/core';
import { ReactiveFormsModule } from '@angular/forms';
import { DashboardComponent } from '../../components/dashboard/dashboard.component';
import { PokemonCardComponent } from '../../components/pokemon-card/pokemon-card.component';

@NgModule({
    declarations: [DashboardComponent],
    imports: [CommonModule, ReactiveFormsModule, PokemonCardComponent],
    exports: [DashboardComponent],
})
export class DashboardModule {}
