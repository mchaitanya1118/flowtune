import { create } from "zustand";

interface AppState {
  isPlaying: boolean;
  setIsPlaying: (playing: boolean) => void;
  simulationTime: number;
  incrementTime: () => void;
}

export const useStore = create<AppState>((set) => ({
  isPlaying: true,
  setIsPlaying: (playing) => set({ isPlaying: playing }),
  simulationTime: 0,
  incrementTime: () => set((state) => ({ simulationTime: state.simulationTime + 1 })),
}));
