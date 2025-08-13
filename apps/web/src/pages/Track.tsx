import { useEffect, useState } from 'react';
import { useParams } from 'react-router-dom';
import axios from 'axios';
import type { Track } from '@ezsoft/ui';

export default function TrackPage() {
  const { id } = useParams();
  const [track, setTrack] = useState<Track | null>(null);

  useEffect(() => {
    axios.get(`/api/tracks/${id}`).then((res) => setTrack(res.data));
  }, [id]);

  if (!track) return <p>loading...</p>;

  return (
    <div>
      <h1 className="text-2xl font-bold">{track.title}</h1>
      <p className="text-accent">{track.artist}</p>
      <span className="text-xs border border-accent px-1">ezsoft</span>
      <audio controls src={`/api/tracks/${track.id}/stream`} className="w-full mt-4" />
      <p className="text-sm text-accent mt-2">
        uploaded {new Date(track.uploadedAt).toLocaleString()}
      </p>
    </div>
  );
}
