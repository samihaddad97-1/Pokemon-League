import { Component, signal } from '@angular/core';
import { DashboardModule } from './modules/dashboard/dashboard-module';

@Component({
    selector: 'app-root',
    imports: [DashboardModule],
    templateUrl: './app.html',
    styleUrl: './app.scss',
})
export class App {}
