import { create } from 'zustand';
import { Game } from '@/types/game';

interface GameState {
  games: Game[];
  currentIndex: number;
  offset: number;
  hasMore: boolean;
  isLoading: boolean;
  steamId: string | null;
  seed: number | null;
  pitches: Map<string, string>;
  
  setSteamId: (steamId: string) => void;
  setSeed: (seed: number) => void;
  addGames: (games: Game[]) => void;
  setHasMore: (hasMore: boolean) => void;
  setIsLoading: (loading: boolean) => void;
  setOffset: (offset: number) => void;
  setPitch: (gameId: string, pitch: string) => void;
  getPitch: (gameId: string) => string | undefined;
  getCurrentGame: () => Game | null;
  nextGame: () => void;
  reset: () => void;
}

export const useGameStore = create<GameState>((set, get) => ({
  games: [],
  currentIndex: 0,
  offset: 0,
  hasMore: true,
  isLoading: false,
  steamId: null,
  seed: null,
  pitches: new Map(),

  setSteamId: (steamId) => set({ steamId }),

  setSeed: (seed) => set({ seed }),

  addGames: (games) => set((state) => ({
    games: [...state.games, ...games],
  })),

  setHasMore: (hasMore) => set({ hasMore }),

  setIsLoading: (isLoading) => set({ isLoading }),

  setOffset: (offset) => set({ offset }),

  setPitch: (gameId, pitch) => set((state) => {
    const newPitches = new Map(state.pitches);
    newPitches.set(gameId, pitch);
    return { pitches: newPitches };
  }),

  getPitch: (gameId) => get().pitches.get(gameId),

  getCurrentGame: () => {
    const { games, currentIndex } = get();
    return games[currentIndex] || null;
  },

  nextGame: () => set((state) => ({
    currentIndex: state.currentIndex + 1,
  })),

  reset: () => set({
    games: [],
    currentIndex: 0,
    offset: 0,
    hasMore: true,
    isLoading: false,
    pitches: new Map(),
  }),
}));
