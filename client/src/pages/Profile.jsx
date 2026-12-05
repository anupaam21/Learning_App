import { useEffect, useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { Award, LogOut } from 'lucide-react';
import api, { subjects } from '../api.js';
import { useAuth } from '../context/AuthContext.jsx';

export default function Profile() {
  const { user, logout } = useAuth();
  const [p, setP] = useState(null);
  const navigate = useNavigate();

  useEffect(() => { api.get('/progress/me').then((r) => setP(r.data)); }, [user]);

  return (
    <div className="mx-auto max-w-3xl px-5 py-8">
      <div className="flex items-start justify-between gap-4">
        <div>
          <h1 className="text-3xl font-bold">{user.name}</h1>
          <p className="text-slate-500">{user.email} · joined {new Date(user.createdAt).toLocaleDateString()}</p>
        </div>
        <button onClick={async () => { await logout(); navigate('/'); }} className="flex items-center gap-1.5 rounded-md border border-slate-300 px-3 py-1.5 text-sm font-semibold dark:border-slate-600">
          <LogOut size={15} /> Log out
        </button>
      </div>

      {!p ? <p className="mt-8">Loading progress…</p> : (
        <>
          <section className="mt-8">
            <div className="mb-1 flex justify-between font-semibold">
              <span>Course progress</span>
              <span>{p.done} of {p.total} lessons · {p.percent}%</span>
            </div>
            <div className="h-3 overflow-hidden rounded-full bg-slate-200 dark:bg-slate-700" role="progressbar" aria-valuenow={p.percent} aria-valuemin={0} aria-valuemax={100}>
              <div className="h-full rounded-full bg-emerald-500 transition-all" style={{ width: `${p.percent}%` }} />
            </div>
          </section>

          <section className="mt-8">
            <h2 className="mb-2 text-xl font-bold">Badges</h2>
            {p.badges.length === 0 ? <p className="text-slate-500">No badges yet. Pass a lesson quiz to earn your first one.</p> : (
              <div className="flex flex-wrap gap-2">
                {p.badges.map((b) => (
                  <span key={b} className="flex items-center gap-1.5 rounded-full border border-js px-3 py-1 text-sm font-semibold"><Award size={15} className="text-js" /> {b}</span>
                ))}
              </div>
            )}
          </section>

          <section className="mt-8">
            <h2 className="mb-2 text-xl font-bold">Completed chapters</h2>
            {p.completed.length === 0 ? <p className="text-slate-500">Nothing completed yet. <Link to="/" className="text-css underline">Start learning</Link>.</p> : (
              <ul className="divide-y divide-slate-200 rounded-lg border border-slate-200 dark:divide-slate-700 dark:border-slate-700">
                {p.completed.map((c) => (
                  <li key={c._id}>
                    <Link to={`/learn/${c.slug}`} className="flex items-center justify-between px-4 py-2.5 hover:bg-slate-50 dark:hover:bg-slate-800">
                      <span>{c.title} <span className={`text-sm ${subjects.find((s) => s.key === c.subject)?.color}`}>{subjects.find((s) => s.key === c.subject)?.label}</span></span>
                      <span className="text-sm text-slate-500">Best score {c.score}%</span>
                    </Link>
                  </li>
                ))}
              </ul>
            )}
          </section>
        </>
      )}
    </div>
  );
}
