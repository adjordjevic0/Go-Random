import { useState } from 'react';
import { Map, ShieldCheck } from 'lucide-react';
import { demoUser } from '../data/mockData.js';

function AuthPanel({ onAuthenticated }) {
  const [mode, setMode] = useState('login');
  const [form, setForm] = useState({ name: '', email: demoUser.email, password: demoUser.password });
  const [error, setError] = useState('');

  function updateField(event) {
    setForm({ ...form, [event.target.name]: event.target.value });
  }

  function handleSubmit(event) {
    event.preventDefault();
    setError('');

    if (!form.email.includes('@') || form.password.length < 6) {
      setError('Please enter a valid email and a password with at least 6 characters.');
      return;
    }

    if (mode === 'login' && (form.email !== demoUser.email || form.password !== demoUser.password)) {
      setError('Invalid login credentials. Use demo credentials or switch to registration.');
      return;
    }

    onAuthenticated({ id: demoUser.id, name: form.name || demoUser.name, email: form.email });
  }

  return (
    <main className="grid min-h-screen place-items-center bg-gradient-to-br from-sky-100 via-white to-emerald-100 px-4 py-10">
      <section className="grid w-full max-w-5xl overflow-hidden rounded-[2rem] bg-white shadow-soft lg:grid-cols-2">
        <div className="bg-slate-950 p-8 text-white sm:p-10">
          <div className="mb-12 inline-flex rounded-2xl bg-white/10 p-3">
            <Map size={30} />
          </div>
          <h1 className="text-4xl font-black leading-tight">Plan smarter trips, faster.</h1>
          <p className="mt-5 text-slate-300">
            Create day-by-day itineraries, estimate costs, avoid common tourist traps, and keep saved plans available offline.
          </p>
          <div className="mt-8 rounded-3xl border border-white/10 bg-white/10 p-5">
            <div className="flex items-center gap-3 text-emerald-200">
              <ShieldCheck size={20} />
              <span className="font-bold">Demo login</span>
            </div>
            <p className="mt-3 text-sm text-slate-300">Email: {demoUser.email}</p>
            <p className="text-sm text-slate-300">Password: {demoUser.password}</p>
          </div>
        </div>

        <form className="p-8 sm:p-10" onSubmit={handleSubmit}>
          <p className="text-sm font-bold uppercase tracking-[0.2em] text-sky-600">{mode}</p>
          <h2 className="mt-2 text-3xl font-black text-slate-900">Welcome to Go Random</h2>
          <p className="mt-2 text-sm text-slate-500">Secure account access is required before using planning features.</p>

          {mode === 'register' && (
            <div className="mt-6">
              <label className="label" htmlFor="name">Full name</label>
              <input className="input" id="name" name="name" value={form.name} onChange={updateField} placeholder="Enter your name" />
            </div>
          )}

          <div className="mt-6">
            <label className="label" htmlFor="email">Email address</label>
            <input className="input" id="email" name="email" type="email" value={form.email} onChange={updateField} />
          </div>
          <div className="mt-4">
            <label className="label" htmlFor="password">Password</label>
            <input className="input" id="password" name="password" type="password" value={form.password} onChange={updateField} />
          </div>

          {error && <p className="mt-4 rounded-2xl bg-rose-50 p-3 text-sm font-semibold text-rose-700">{error}</p>}

          <button className="btn-primary mt-6 w-full" type="submit">
            {mode === 'login' ? 'Log in to dashboard' : 'Create account'}
          </button>
          <button
            className="mt-4 w-full text-sm font-bold text-sky-700"
            type="button"
            onClick={() => setMode(mode === 'login' ? 'register' : 'login')}
          >
            {mode === 'login' ? 'Need an account? Register' : 'Already registered? Log in'}
          </button>
        </form>
      </section>
    </main>
  );
}

export default AuthPanel;
