import { useState } from 'react';
import axios from 'axios';
import { useNavigate } from 'react-router-dom';

export default function Upload() {
  const [file, setFile] = useState<File | null>(null);
  const [title, setTitle] = useState('');
  const [artist, setArtist] = useState('');
  const navigate = useNavigate();

  const onSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!file) return;
    const form = new FormData();
    form.append('file', file);
    if (title) form.append('title', title);
    if (artist) form.append('artist', artist);
    await axios.post('/api/tracks', form);
    navigate('/');
  };

  return (
    <form onSubmit={onSubmit} className="space-y-4 max-w-md">
      <input
        type="file"
        accept="audio/*"
        onChange={(e) => setFile(e.target.files?.[0] || null)}
        className="block w-full text-sm text-foreground"
      />
      <input
        type="text"
        placeholder="title"
        value={title}
        onChange={(e) => setTitle(e.target.value)}
        className="w-full bg-background border border-accent px-2 py-1"
      />
      <input
        type="text"
        placeholder="artist"
        value={artist}
        onChange={(e) => setArtist(e.target.value)}
        className="w-full bg-background border border-accent px-2 py-1"
      />
      <button type="submit" className="border border-accent px-4 py-1 button-hover">
        upload
      </button>
    </form>
  );
}
