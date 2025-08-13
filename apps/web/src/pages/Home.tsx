import { useEffect } from 'react';
import useStore from '../store';
import TrackCard from '../components/TrackCard';

export default function Home() {
  const { tracks, fetchTracks } = useStore();
  useEffect(() => {
    fetchTracks();
  }, [fetchTracks]);
  return (
    <div className="grid gap-4 md:grid-cols-3">
      {tracks.map((t) => (
        <TrackCard key={t.id} track={t} />
      ))}
    </div>
  );
}
