import { create } from "zustand";
import { moods, type Mood } from "../data/moods";

type VibeState = {
  mood: Mood;
  setMood: (moodId: Mood["id"]) => void;
  lastBurstId: string | null;
  setLastBurstId: (id: string | null) => void;
};

export const useVibeStore = create<VibeState>((set) => ({
  mood: moods[0],
  setMood: (moodId) =>
    set({
      mood: moods.find((m) => m.id === moodId) ?? moods[0],
    }),
  lastBurstId: null,
  setLastBurstId: (id) => set({ lastBurstId: id }),
}));
