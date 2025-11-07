export interface TournamentPokemon {
    id: number;
    name: string;
    type: string; // primary type (slot 1)
    baseExperience: number;
    wins: number;
    losses: number;
    ties: number;
    winRate: number; // (wins / total battles) * 100
    image?: string | null;
}

export interface PokeApiPokemon {
    id: number;
    name: string;
    base_experience: number;
    types: Array<{ slot: number; type: { name: string; url: string } }>;
    sprites: {
        front_default?: string | null;
    };
}
