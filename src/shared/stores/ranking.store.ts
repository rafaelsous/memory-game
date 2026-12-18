import AsyncStorage from "@react-native-async-storage/async-storage";
import { create } from "zustand";
import { createJSONStorage, persist } from "zustand/middleware";

import { Difficulty } from "../interfaces/difficulty";

export interface GameStore {
  id: string;
  category: string;
  difficulty: Difficulty;
  date: Date;
  time: number;
}

interface RankingStore {
  scores: GameStore[];
  addScore: (score: Omit<GameStore, "id" | "date">) => void;
  deleteScore: (id: string) => void;
}

const difficultyWeight: Record<Difficulty, number> = {
  Fácil: 1,
  Médio: 2,
  Difícil: 3,
};

export const useRankingStore = create<RankingStore>()(
  persist(
    (set) => ({
      scores: [],
      addScore: (game) => {
        const score: GameStore = {
          ...game,
          id: Date.now().toString(),
          date: new Date(),
        };

        set((state) => ({
          scores: [...state.scores, score].sort((a, b) => {
            const diffA = difficultyWeight[a.difficulty] || 0;
            const diffB = difficultyWeight[b.difficulty];

            if (diffA !== diffB) return diffB - diffA;

            return a.time - b.time;
          }),
        }));
      },
      deleteScore: (id) => {
        set((state) => ({
          scores: state.scores.filter((score) => score.id !== id),
        }));
      },
    }),
    {
      name: "@memory-game:scores",
      storage: createJSONStorage(() => AsyncStorage),
    },
  ),
);
