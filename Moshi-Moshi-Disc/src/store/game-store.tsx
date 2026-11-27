
import { create } from 'zustand';

export type Player = {
  id: number;
  name: string;
  color: string;
};

type GameState = {
  players: Player[];
  currentPlayerIndex: number;
  gameStarted: boolean;

  setPlayers: (players: Player[]) => void;
  startGame: () => void;
  nextTurn: () => void;
  resetGame: () => void;
};

export const useGameStore = create<GameState>((set) => ({
  players: [],
  currentPlayerIndex: 0,
  gameStarted: false,

  setPlayers: (players) => set({ players }),

  startGame: () =>
    set({
      currentPlayerIndex: 0,
      gameStarted: true,
    }),

  nextTurn: () =>
    set((state) => ({
      currentPlayerIndex:
        (state.currentPlayerIndex + 1) % state.players.length,
    })),

  resetGame: () =>
    set({
      players: [],
      currentPlayerIndex: 0,
      gameStarted: false,
    }),
}));
