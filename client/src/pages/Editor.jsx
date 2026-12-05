import { useEffect, useState } from 'react';
import { Link, useParams } from 'react-router-dom';
import { ArrowLeft, Play, RotateCcw } from 'lucide-react';
import api from '../api.js';

const tabs = ['html', 'css', 'js'];
const empty = { html: '', css: '', js: '' };
const build = (c) =>
  `<!DOCTYPE html><html><head><meta charset="utf-8"><style>${c.css}</style></head><body>${c.html}<script>${c.js}<\/script></body></html>`;

export default function Editor() {
  const { lessonId } = useParams();
  const [lesson, setLesson] = useState(null);
  const [code, setCode] = useState(empty);
  const [tab, setTab] = useState('html');
  const [doc, setDoc] = useState('');

  const defaults = (l) => ({ html: l?.example?.html || '', css: l?.example?.css || '', js: l?.example?.js || '' });

  useEffect(() => {
    api.get(`/lessons/${lessonId}`).then((r) => {
      const ex = defaults(r.data);
      setLesson(r.data); setCode(ex); setDoc(build(ex));
    }).catch(() => setLesson(false));
  }, [lessonId]);

  const run = () => setDoc(build(code));
  const reset = () => { const ex = defaults(lesson); setCode(ex); setDoc(build(ex)); };

  const onKeyDown = (e) => {
    if (e.key === 'Enter' && (e.ctrlKey || e.metaKey)) return run();
    if (e.key === 'Tab') {
      e.preventDefault();
      const { selectionStart: s, selectionEnd: en, value } = e.target;
      setCode((c) => ({ ...c, [tab]: value.slice(0, s) + '  ' + value.slice(en) }));
      requestAnimationFrame(() => { e.target.selectionStart = e.target.selectionEnd = s + 2; });
    }
  };

  if (lesson === false) return <p className="p-8">Lesson not found.</p>;
  if (!lesson) return <p className="p-8">Loading editor…</p>;

  return (
    <div className="flex h-[calc(100vh-3.5rem)] flex-col">
      <div className="flex flex-wrap items-center gap-2 border-b border-slate-200 px-3 py-2 dark:border-slate-700">
        <Link to={`/learn/${lesson.slug}`} className="flex items-center gap-1 text-sm font-semibold hover:underline"><ArrowLeft size={15} /> {lesson.title}</Link>
        <div className="ml-auto flex items-center gap-2">
          {tabs.map((t) => (
            <button key={t} onClick={() => setTab(t)} className={`rounded px-3 py-1 text-sm font-semibold ${tab === t ? 'bg-slate-900 text-white dark:bg-white dark:text-slate-900' : 'hover:bg-slate-100 dark:hover:bg-slate-800'}`}>
              {t === 'js' ? 'JS' : t.toUpperCase()}
            </button>
          ))}
          <button onClick={run} className="flex items-center gap-1 rounded bg-emerald-600 px-3 py-1 text-sm font-semibold text-white hover:bg-emerald-700"><Play size={14} /> Run code</button>
          <button onClick={reset} className="flex items-center gap-1 rounded border border-slate-300 px-3 py-1 text-sm font-semibold dark:border-slate-600"><RotateCcw size={14} /> Reset</button>
        </div>
      </div>

      <div className="grid min-h-0 flex-1 grid-rows-2 md:grid-cols-2 md:grid-rows-1">
        <textarea
          value={code[tab]}
          onChange={(e) => setCode((c) => ({ ...c, [tab]: e.target.value }))}
          onKeyDown={onKeyDown}
          spellCheck={false}
          aria-label={`${tab} code`}
          className="resize-none border-b border-slate-200 bg-slate-50 p-4 font-mono text-sm outline-none dark:border-slate-700 dark:bg-slate-950 md:border-b-0 md:border-r"
        />
        {/* No allow-same-origin: user code cannot touch the app's cookies or storage */}
        <iframe title="Output" sandbox="allow-scripts" srcDoc={doc} className="h-full w-full bg-white" />
      </div>
    </div>
  );
}
