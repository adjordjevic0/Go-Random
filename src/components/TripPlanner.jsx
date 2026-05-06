import { useState } from 'react';
import { destinations, preferences } from '../data/mockData.js';

const initialForm = {
  destination: 'Rome',
  startDate: '',
  endDate: '',
  duration: 3,
  budgetLimit: 600,
  preferences: ['Food', 'Culture'],
};

function TripPlanner({ onSavePlan }) {
  const [form, setForm] = useState(initialForm);
  const [error, setError] = useState('');

  function updateField(event) {
    setForm({ ...form, [event.target.name]: event.target.value });
  }

  function togglePreference(preference) {
    const nextPreferences = form.preferences.includes(preference)
      ? form.preferences.filter((item) => item !== preference)
      : [...form.preferences, preference];
    setForm({ ...form, preferences: nextPreferences });
  }

  function handleSubmit(event) {
    event.preventDefault();
    if (!form.destination || !form.startDate || !form.endDate || !form.duration) {
      setError('Destination, dates, and duration are mandatory fields.');
      return;
    }
    setError('');
    onSavePlan({ ...form, duration: Number(form.duration), budgetLimit: Number(form.budgetLimit) });
  }

  return (
    <section className="card">
      <p className="text-sm font-bold uppercase tracking-[0.2em] text-sky-600">Trip planning</p>
      <h2 className="mt-2 text-2xl font-black text-slate-900">Create personalized travel plan</h2>
      <p className="mt-2 text-sm text-slate-500">Select destination, dates, budget, and preferences to generate a day-by-day plan.</p>

      <form className="mt-6 space-y-5" onSubmit={handleSubmit}>
        <div>
          <label className="label" htmlFor="destination">Destination</label>
          <select className="input" id="destination" name="destination" value={form.destination} onChange={updateField}>
            {Object.entries(destinations).map(([city, data]) => (
              <option key={city} value={city}>{city}, {data.country}</option>
            ))}
          </select>
        </div>
        <div className="grid gap-4 sm:grid-cols-2">
          <div>
            <label className="label" htmlFor="startDate">Start date</label>
            <input className="input" id="startDate" name="startDate" type="date" value={form.startDate} onChange={updateField} />
          </div>
          <div>
            <label className="label" htmlFor="endDate">End date</label>
            <input className="input" id="endDate" name="endDate" type="date" value={form.endDate} onChange={updateField} />
          </div>
        </div>
        <div className="grid gap-4 sm:grid-cols-2">
          <div>
            <label className="label" htmlFor="duration">Duration / days</label>
            <input className="input" id="duration" name="duration" min="1" max="30" type="number" value={form.duration} onChange={updateField} />
          </div>
          <div>
            <label className="label" htmlFor="budgetLimit">Budget limit / EUR</label>
            <input className="input" id="budgetLimit" name="budgetLimit" min="1" type="number" value={form.budgetLimit} onChange={updateField} />
          </div>
        </div>

        <div>
          <span className="label">Preferences</span>
          <div className="flex flex-wrap gap-2">
            {preferences.map((preference) => (
              <button
                key={preference}
                type="button"
                onClick={() => togglePreference(preference)}
                className={`rounded-full px-4 py-2 text-sm font-bold transition ${
                  form.preferences.includes(preference)
                    ? 'bg-sky-600 text-white'
                    : 'bg-slate-100 text-slate-600 hover:bg-slate-200'
                }`}
              >
                {preference}
              </button>
            ))}
          </div>
        </div>

        {error && <p className="rounded-2xl bg-amber-50 p-3 text-sm font-semibold text-amber-700">{error}</p>}
        <button className="btn-primary w-full" type="submit">Generate and save travel plan</button>
      </form>
    </section>
  );
}

export default TripPlanner;
