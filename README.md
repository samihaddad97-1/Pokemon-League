# Pokémon League Tournament Simulator

A modern Angular application that simulates Pokémon tournaments using a round-robin battle system. This app fetches random Pokémon from the PokéAPI and runs tournaments based on type advantages and base experience.

## Getting Started

### Prerequisites

- Node.js (v18 or higher)
- npm (v9 or higher)
- Angular CLI (v20.1.6)

###  Running the Application

1. Clone the repository:
2. Install dependencies:

```bash
npm install
```

3. Start the local development server:

```bash
npm start
# or
ng serve
```

## Running Tests

### Unit Tests

Run all unit tests:

```bash
npm test
# or
ng test
```


## Project Structure

```
src/app/
├── components/
│   ├── dashboard/
│   │   ├── dashboard.component.ts          # Tournament simulation logic
│   │   ├── dashboard.component.html        # Main dashboard template
│   │   ├── dashboard.component.scss        # Dashboard styles
│   │   └── dashboard.component.spec.ts     # Dashboard tests
│   └── pokemon-card/
│       ├── pokemon-card.component.ts       # Card presentation logic
│       ├── pokemon-card.component.html     # Card template
│       ├── pokemon-card.component.scss     # Card styles
│       └── pokemon-card.component.spec.ts  # Card tests
├── services/
│   ├── pokemon.service.ts                  # API integration
│   ├── pokemon.service.spec.ts             # Pokemon service tests
│   ├── tournament.service.ts               # Tournament logic
│   └── tournament.service.spec.ts          # Tournament tests
├── models/
│   └── tournament-pokemon.model.ts         # TypeScript interfaces
├── modules/
│   └── dashboard/
│       └── dashboard-module.ts             # Dashboard module definition
├── app.ts                                  # Root component
├── app.html                                # Root template
└── app.config.ts                           # App configuration
```

## Features

### Tournament Simulation

- Fetches 16 random Pokémon from the first 151
- Round-robin tournament (every Pokémon battles every other Pokémon)
- Type-based advantages (water beats fire, fire beats grass, etc.)
- Base experience as tiebreaker

### Dynamic Sorting

- Sort by: Wins, Losses, Ties, Win Rate, Name
- Sort direction: Ascending or Descending
- Reactive updates using RxJS

### Visual Features

- Type-specific badge colors
- Win/Loss/Tie statistics with backgrounds
- Progress bar with color coding:
    - Green (High): ≥80% win rate
    - Orange (Medium): 60-79% win rate
    - Red (Low): <60% win rate
- Trophy indicator for 100% win rate
- Responsive grid layout using Bootstrap

### Error Handling

- User-friendly error messages
- Loading states
- Graceful API failure handling