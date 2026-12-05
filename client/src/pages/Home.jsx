import { Link, useOutletContext } from 'react-router-dom';
import { subjects } from '../api.js';

const blurbs = {
  html: 'Structure a page with headings, links and lists.',
  css: 'Style it with selectors, colours and the box model.',
  js: 'Make it respond to clicks with variables and functions.',
};

export default function Home() {
  const { lessons } = useOutletContext();
  return (
    <div className="mx-auto max-w-4xl px-5 py-14">
      <h1 className="max-w-2xl text-4xl font-bold leading-tight sm:text-5xl">Learn to build web pages by editing real code.</h1>
      <p className="mt-4 max-w-xl text-lg text-slate-600 dark:text-slate-300">Read a short lesson, change the example in the editor, then take the quiz. Pass it and the chapter is marked complete.</p>

      <div className="mt-10 grid gap-4 sm:grid-cols-3">
        {subjects.map((s) => {
          const items = lessons.filter((l) => l.subject === s.key);
          return (
            <Link key={s.key} to={items[0] ? `/learn/${items[0].slug}` : '/'} className={`rounded-xl border-l-4 border border-slate-200 p-5 hover:bg-slate-50 dark:border-slate-700 dark:hover:bg-slate-800 ${s.border}`}>
              <h2 className={`text-xl font-bold ${s.color}`}>{s.label}</h2>
              <p className="mt-1 text-[15px]">{blurbs[s.key]}</p>
              <p className="mt-3 text-sm text-slate-500">{items.length} lessons</p>
            </Link>
          );
        })}
      </div>
    </div>
  );
}
