import { Link } from 'react-router-dom';
import type { Track } from '@ezsoft/ui';

export default function TrackCard({ track }: { track: Track }) {
  return (
    <div className="border border-accent p-2 glitch">
      <div className="flex justify-between items-center">
        <div>
          <h3 className="font-bold">{track.title}</h3>
          <p className="text-accent text-sm">{track.artist}</p>
        </div>
        <span className="text-xs border border-accent px-1">ezsoft</span>
      </div>
      <audio controls src={`/api/tracks/${track.id}/stream`} className="w-full mt-2" />
      <Link to={`/track/${track.id}`} className="text-accent text-sm button-hover">
        open
      </Link>
    </div>
  );
}
