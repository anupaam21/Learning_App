import { useEffect, useState } from 'react';
import { Link, useOutletContext, useParams } from 'react-router-dom';
import { ArrowLeft, ArrowRight, Play } from 'lucide-react';
import api from '../api.js';
import CodeBlock from '../components/CodeBlock.jsx';
import Quiz from '../components/Quiz.jsx';

// Turns `backticks` inside text into inline <code>
const Inline = ({ text }) =>
  text.split(/`([^`]+)`/).map((s, i) =>
    i % 2 ? <code key={i} className="rounded bg-slate-100 px-1 py-0.5 font-mono text-sm text-rose-600 dark:bg-slate-800 dark:text-rose-300">{s}</code> : s
  );

export default function Lesson() {
  const { slug } = useParams();
  const { lessons } = useOutletContext();
  const [lesson, setLesson] = useState(null);
  const [notFound, setNotFound] = useState(false);

  useEffect(() => {
    setLesson(null); setNotFound(false);
    api.get(`/lessons/${slug}`).then((r) => { setLesson(r.data); window.scrollTo(0, 0); }).catch(() => setNotFound(true));
  }, [slug]);

  if (notFound) return <p className="p-8">This lesson does not exist.</p>;
  if (!lesson) return <p className="p-8">Loading lesson…</p>;

  const siblings = lessons.filter((l) => l.subject === lesson.subject);
  const i = siblings.findIndex((l) => l.slug === slug);
  const prev = siblings[i - 1];
  const next = siblings[i + 1];

  return (
    <article className="mx-auto max-w-3xl px-5 py-8">
      <h1 className="mb-4 text-3xl font-bold">{lesson.title}</h1>

      {lesson.content.map((b, k) =>
        b.type === 'heading' ? <h2 key={k} className="mb-2 mt-8 text-xl font-bold">{b.value}</h2>
        : b.type === 'code' ? <CodeBlock key={k} code={b.value} lang={b.lang} />
        : <p key={k} className="my-3 leading-relaxed"><Inline text={b.value} /></p>
      )}

      <Link to={`/editor/${lesson._id}`} className="mt-6 inline-flex items-center gap-2 rounded-md bg-emerald-600 px-4 py-2 font-semibold text-white hover:bg-emerald-700">
        <Play size={16} /> Try it yourself
      </Link>

      <Quiz lessonId={lesson._id} />

      <div className="mt-10 flex justify-between gap-3">
        {prev ? <Link to={`/learn/${prev.slug}`} className="flex items-center gap-2 rounded-md border border-slate-300 px-4 py-2 font-semibold hover:bg-slate-50 dark:border-slate-600 dark:hover:bg-slate-800"><ArrowLeft size={16} /> {prev.title}</Link> : <span />}
        {next ? <Link to={`/learn/${next.slug}`} className="flex items-center gap-2 rounded-md bg-slate-900 px-4 py-2 font-semibold text-white dark:bg-white dark:text-slate-900">{next.title} <ArrowRight size={16} /></Link> : <span />}
      </div>
    </article>
  );
}
