import { Link, Outlet, useNavigate } from 'react-router-dom';
import { useState, useEffect } from 'react';
import useStore from '../store';

export default function Layout() {
  const navigate = useNavigate();
  const setQuery = useStore((s) => s.setQuery);
  const [q, setQ] = useState('');

  const onSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setQuery(q);
    navigate('/');
  };

  useEffect(() => {
    const handler = (e: KeyboardEvent) => {
      if (e.key === '/') {
        e.preventDefault();
        const input = document.getElementById('search');
        input?.focus();
      }
    };
    window.addEventListener('keydown', handler);
    return () => window.removeEventListener('keydown', handler);
  }, []);

  return (
    <div className="min-h-screen flex flex-col bg-background text-foreground">
      <header className="p-4 border-b border-accent flex justify-between items-center">
        <Link to="/" className="text-2xl glitch">ezsoft</Link>
        <form onSubmit={onSubmit} className="flex-1 mx-4">
          <input
            id="search"
            value={q}
            onChange={(e) => setQ(e.target.value)}
            className="w-full bg-background border border-accent px-2 py-1 outline-none"
            placeholder="search"
          />
        </form>
        <nav className="space-x-4">
          <Link className="button-hover" to="/upload">
            Upload
          </Link>
          <Link className="button-hover" to="/me">
            Me
          </Link>
        </nav>
      </header>
      <main className="flex-1 p-4">
        <Outlet />
      </main>
      <footer className="border-t border-accent p-2 text-center text-accent text-sm">
        press / to focus search
      </footer>
    </div>
  );
}
