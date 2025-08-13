import create from 'zustand';
import axios from 'axios';
import type { Track } from '@ezsoft/ui';

interface State {
  tracks: Track[];
  query: string;
  setQuery: (q: string) => void;
  fetchTracks: () => Promise<void>;
}

const useStore = create<State>((set, get) => ({
  tracks: [],
  query: '',
  setQuery: (q) => set({ query: q }),
  fetchTracks: async () => {
    const { query } = get();
    const res = await axios.get<Track[]>('/api/tracks', { params: { q: query } });
    set({ tracks: res.data });
  },
}));

export default useStore;
