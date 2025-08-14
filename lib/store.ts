import { create } from 'zustand';

type PerfState = {
  reducedMotion: boolean;
  setReducedMotion: (v: boolean) => void;
  quality: 'high' | 'low';
  setQuality: (q: 'high' | 'low') => void;
};

export const usePerfStore = create<PerfState>((set) => ({
  reducedMotion: false,
  setReducedMotion: (v) => set({ reducedMotion: v }),
  quality: 'high',
  setQuality: (q) => set({ quality: q }),
}));