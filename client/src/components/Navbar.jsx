import { useEffect, useState } from 'react';
import { Link, NavLink, useNavigate } from 'react-router-dom';
import { Menu, Search as SearchIcon, UserCircle, Code2 } from 'lucide-react';
import api, { subjects } from '../api.js';
import { useAuth } from '../context/AuthContext.jsx';

function SearchBox() {
  const [q, setQ] = useState('');
  const [results, setResults] = useState([]);
  const navigate = useNavigate();

  useEffect(() => {
    if (!q.trim()) return setResults([]);
    const t = setTimeout(() => api.get('/lessons', { params: { q } }).then((r) => setResults(r.data)).catch(() => {}), 250);
    return () => clearTimeout(t);
  }, [q]);

  const go = (slug) => { navigate(`/learn/${slug}`); setQ(''); };

  return (
    <div className="relative ml-auto w-full max-w-xs">
      <SearchIcon size={16} className="absolute left-3 top-1/2 -translate-y-1/2 text-slate-400" />
      <input
        value={q}
        onChange={(e) => setQ(e.target.value)}
        placeholder="Search lessons"
        aria-label="Search lessons"
        className="w-full rounded-md border border-slate-300 bg-transparent py-1.5 pl-9 pr-3 text-sm dark:border-slate-600"
      />
      {q.trim() && (
        <ul className="absolute left-0 right-0 top-full mt-1 overflow-hidden rounded-md border border-slate-200 bg-white shadow-lg dark:border-slate-700 dark:bg-slate-800">
          {results.length === 0 && <li className="px-3 py-2 text-sm text-slate-500">No lessons match “{q}”.</li>}
          {results.map((l) => (
            <li key={l.slug}>
              <button onMouseDown={() => go(l.slug)} className="flex w-full items-center justify-between px-3 py-2 text-left text-sm hover:bg-slate-100 dark:hover:bg-slate-700">
                {l.title}
                <span className="text-xs text-slate-500">{subjects.find((s) => s.key === l.subject)?.label}</span>
              </button>
            </li>
          ))}
        </ul>
      )}
    </div>
  );
}

export default function Navbar({ lessons, subject, showMenu, onMenu }) {
  const { user } = useAuth();

  return (
    <header className="sticky top-0 z-30 flex h-14 items-center gap-3 border-b border-slate-200 bg-white/95 px-3 backdrop-blur dark:border-slate-700 dark:bg-slate-900/95 sm:px-4">
      {showMenu && (
        <button onClick={onMenu} aria-label="Toggle chapter list" className="rounded p-1.5 hover:bg-slate-100 dark:hover:bg-slate-800">
          <Menu size={20} />
        </button>
      )}
      <Link to="/" className="flex items-center gap-2 font-display text-lg font-bold">
        <Code2 size={22} className="text-css" /> LearnHub
      </Link>

      <nav className="ml-2 hidden gap-1 md:flex">
        {subjects.map((s) => {
          const first = lessons.find((l) => l.subject === s.key);
          return (
            <NavLink
              key={s.key}
              to={first ? `/learn/${first.slug}` : '/'}
              className={`rounded px-3 py-1 text-sm font-semibold ${subject === s.key ? `${s.bg} text-white` : 'hover:bg-slate-100 dark:hover:bg-slate-800'}`}
            >
              {s.label}
            </NavLink>
          );
        })}
      </nav>

      <SearchBox />

      {user ? (
        <Link to="/profile" className="flex items-center gap-1.5 rounded p-1.5 text-sm font-semibold hover:bg-slate-100 dark:hover:bg-slate-800">
          <UserCircle size={20} /> <span className="hidden sm:inline">{user.name.split(' ')[0]}</span>
        </Link>
      ) : (
        <Link to="/login" className="rounded bg-slate-900 px-3 py-1.5 text-sm font-semibold text-white dark:bg-white dark:text-slate-900">Log in</Link>
      )}
    </header>
  );
}
