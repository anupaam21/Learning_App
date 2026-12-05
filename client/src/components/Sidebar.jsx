import { Link } from 'react-router-dom';
import { CheckCircle2, Circle } from 'lucide-react';
import { subjects } from '../api.js';
import { useAuth } from '../context/AuthContext.jsx';

export default function Sidebar({ lessons, subject, slug, onNavigate }) {
  const { user } = useAuth();
  const info = subjects.find((s) => s.key === subject);
  const items = lessons.filter((l) => l.subject === subject);
  const isDone = (id) => user?.completed.some((c) => c.lesson === id);

  return (
    <aside className="fixed bottom-0 top-14 z-20 w-64 shrink-0 overflow-y-auto border-r border-slate-200 bg-white p-3 dark:border-slate-700 dark:bg-slate-900 md:sticky md:h-[calc(100vh-3.5rem)]">
      <h2 className={`mb-2 px-2 text-lg font-bold ${info?.color}`}>{info?.label} Tutorial</h2>
      <ul className="space-y-0.5">
        {items.map((l) => (
          <li key={l.slug}>
            <Link
              to={`/learn/${l.slug}`}
              onClick={onNavigate}
              className={`flex items-center gap-2 rounded px-2 py-1.5 text-[15px] ${l.slug === slug ? `${info?.bg} font-semibold text-white` : 'hover:bg-slate-100 dark:hover:bg-slate-800'}`}
            >
              {isDone(l._id) ? <CheckCircle2 size={15} className={l.slug === slug ? '' : 'text-emerald-500'} /> : <Circle size={15} className="opacity-40" />}
              {l.title}
            </Link>
          </li>
        ))}
      </ul>
    </aside>
  );
}
