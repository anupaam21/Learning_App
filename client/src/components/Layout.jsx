import { useEffect, useState } from 'react';
import { Outlet, useMatch } from 'react-router-dom';
import api from '../api.js';
import Navbar from './Navbar.jsx';
import Sidebar from './Sidebar.jsx';

export default function Layout() {
  const [lessons, setLessons] = useState([]);
  const [open, setOpen] = useState(() => window.innerWidth >= 768);
  const match = useMatch('/learn/:slug');
  const slug = match?.params.slug;

  useEffect(() => { api.get('/lessons').then((r) => setLessons(r.data)).catch(() => {}); }, []);

  const subject = lessons.find((l) => l.slug === slug)?.subject;

  return (
    <div className="min-h-screen bg-white text-slate-800 dark:bg-slate-900 dark:text-slate-100">
      <Navbar lessons={lessons} subject={subject} showMenu={!!match} onMenu={() => setOpen((o) => !o)} />
      <div className="flex">
        {match && open && <Sidebar lessons={lessons} subject={subject} slug={slug} onNavigate={() => window.innerWidth < 768 && setOpen(false)} />}
        <main className="min-w-0 flex-1"><Outlet context={{ lessons }} /></main>
      </div>
    </div>
  );
}
