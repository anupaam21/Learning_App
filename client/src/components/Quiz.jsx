import { useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import { Award, CheckCircle2, XCircle } from 'lucide-react';
import api from '../api.js';
import { useAuth } from '../context/AuthContext.jsx';

export default function Quiz({ lessonId }) {
  const { user, setUser } = useAuth();
  const [questions, setQuestions] = useState([]);
  const [answers, setAnswers] = useState([]);
  const [result, setResult] = useState(null);
  const [busy, setBusy] = useState(false);
  const [error, setError] = useState('');

  const reset = (len = questions.length) => { setAnswers(Array(len).fill(null)); setResult(null); setError(''); };

  useEffect(() => {
    setQuestions([]);
    api.get(`/quiz/${lessonId}`)
      .then((r) => { setQuestions(r.data.questions); reset(r.data.questions.length); })
      .catch(() => setQuestions([]));
  }, [lessonId]); // eslint-disable-line

  if (!questions.length) return null;
  const allAnswered = answers.every((a) => a !== null);

  const submit = async () => {
    setBusy(true); setError('');
    try {
      const { data } = await api.post(`/quiz/${lessonId}/submit`, { answers });
      setResult(data);
      setUser(data.user);
    } catch (e) {
      setError(e.response?.data?.message || 'Could not submit the quiz. Try again.');
    }
    setBusy(false);
  };

  const optionStyle = (qi, oi) => {
    if (!result) return answers[qi] === oi ? 'border-css bg-css/10' : 'border-slate-300 hover:bg-slate-50 dark:border-slate-600 dark:hover:bg-slate-800';
    if (oi === result.results[qi].correct) return 'border-emerald-500 bg-emerald-500/10';
    if (oi === answers[qi]) return 'border-rose-500 bg-rose-500/10';
    return 'border-slate-200 opacity-60 dark:border-slate-700';
  };

  return (
    <section className="mt-12 rounded-xl border border-slate-200 p-5 dark:border-slate-700">
      <h2 className="text-xl font-bold">Check your understanding</h2>
      <p className="mb-4 text-sm text-slate-500">Score 60% or more to complete this lesson.</p>

      {questions.map((q, qi) => (
        <div key={qi} className="mb-5">
          <p className="mb-2 font-semibold">{qi + 1}. {q.question}</p>
          <div className="grid gap-2 sm:grid-cols-2">
            {q.options.map((o, oi) => (
              <button
                key={oi}
                disabled={!!result}
                onClick={() => setAnswers((a) => a.map((v, i) => (i === qi ? oi : v)))}
                className={`flex items-center justify-between rounded-md border px-3 py-2 text-left text-[15px] ${optionStyle(qi, oi)}`}
              >
                <span className="font-mono text-sm">{o}</span>
                {result && oi === result.results[qi].correct && <CheckCircle2 size={16} className="text-emerald-500" />}
                {result && oi === answers[qi] && oi !== result.results[qi].correct && <XCircle size={16} className="text-rose-500" />}
              </button>
            ))}
          </div>
        </div>
      ))}

      {error && <p className="mb-3 text-sm text-rose-500">{error}</p>}

      {!result && (
        user ? (
          <button onClick={submit} disabled={!allAnswered || busy} className="rounded-md bg-css px-4 py-2 font-semibold text-white disabled:opacity-40">
            {busy ? 'Checking…' : 'Submit answers'}
          </button>
        ) : (
          <p className="text-sm">
            <Link to="/login" className="font-semibold text-css underline">Log in</Link> to submit the quiz and save your progress.
          </p>
        )
      )}

      {result && (
        <div className={`rounded-md p-4 ${result.passed ? 'bg-emerald-500/10' : 'bg-amber-500/10'}`}>
          <p className="font-semibold">
            You scored {result.score}/{result.total} ({result.percent}%).{' '}
            {result.passed ? 'Lesson completed.' : 'Review the lesson and try again.'}
          </p>
          {result.newBadges.map((b) => (
            <p key={b} className="mt-1 flex items-center gap-1.5 text-sm"><Award size={16} className="text-js" /> New badge: {b}</p>
          ))}
          {!result.passed && <button onClick={() => reset()} className="mt-3 rounded-md border border-slate-400 px-3 py-1.5 text-sm font-semibold">Retry quiz</button>}
        </div>
      )}
    </section>
  );
}
