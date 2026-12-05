import { useState } from 'react';
import { Link, useLocation, useNavigate } from 'react-router-dom';
import { useAuth } from '../context/AuthContext.jsx';

const emailRx = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

export default function AuthForm({ mode }) {
  const isRegister = mode === 'register';
  const { login, register } = useAuth();
  const navigate = useNavigate();
  const location = useLocation();
  const [form, setForm] = useState({ name: '', email: '', password: '' });
  const [errors, setErrors] = useState({});
  const [serverError, setServerError] = useState('');
  const [busy, setBusy] = useState(false);

  const validate = () => {
    const e = {};
    if (isRegister && form.name.trim().length < 2) e.name = 'Enter your name (at least 2 characters).';
    if (!emailRx.test(form.email)) e.email = 'Enter a valid email address.';
    if (form.password.length < 6) e.password = 'Use at least 6 characters.';
    return e;
  };

  const submit = async (ev) => {
    ev.preventDefault();
    const e = validate();
    setErrors(e); setServerError('');
    if (Object.keys(e).length) return;
    setBusy(true);
    try {
      await (isRegister ? register(form) : login({ email: form.email, password: form.password }));
      navigate(location.state?.from || '/profile', { replace: true });
    } catch (err) {
      setServerError(err.response?.data?.message || 'Could not reach the server.');
    }
    setBusy(false);
  };

  const field = (name, label, type = 'text') => (
    <div>
      <label htmlFor={name} className="mb-1 block text-sm font-semibold">{label}</label>
      <input id={name} type={type} value={form[name]} onChange={(e) => setForm({ ...form, [name]: e.target.value })}
        className="w-full rounded-md border border-slate-300 bg-transparent px-3 py-2 dark:border-slate-600" />
      {errors[name] && <p className="mt-1 text-sm text-rose-500">{errors[name]}</p>}
    </div>
  );

  return (
    <form onSubmit={submit} noValidate className="mx-auto mt-12 max-w-sm space-y-4 px-5">
      <h1 className="text-2xl font-bold">{isRegister ? 'Create your account' : 'Log in'}</h1>
      {isRegister && field('name', 'Name')}
      {field('email', 'Email', 'email')}
      {field('password', 'Password', 'password')}
      {serverError && <p className="text-sm text-rose-500">{serverError}</p>}
      <button disabled={busy} className="w-full rounded-md bg-css py-2 font-semibold text-white disabled:opacity-50">
        {busy ? 'Please wait…' : isRegister ? 'Create account' : 'Log in'}
      </button>
      <p className="text-sm">
        {isRegister ? 'Already have an account? ' : 'New here? '}
        <Link to={isRegister ? '/login' : '/register'} className="font-semibold text-css underline">{isRegister ? 'Log in' : 'Create an account'}</Link>
      </p>
    </form>
  );
}
