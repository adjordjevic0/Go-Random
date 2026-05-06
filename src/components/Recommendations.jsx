import { AlertTriangle, Sparkles } from 'lucide-react';
import { destinations } from '../data/mockData.js';

function Recommendations({ plan }) {
  if (!plan) {
    return (
      <section className="card">
        <h2 className="text-2xl font-black text-slate-900">Recommendations</h2>
        <p className="mt-2 text-sm text-slate-500">Recommendations will appear after plan creation.</p>
      </section>
    );
  }

  const traps = destinations[plan.destination]?.traps ?? [];

  return (
    <section className="card">
      <p className="text-sm font-bold uppercase tracking-[0.2em] text-purple-600">Recommendations</p>
      <h2 className="mt-2 text-2xl font-black text-slate-900">Relevant local experiences</h2>
      <div className="mt-5 space-y-3">
        {plan.recommendations.map((item) => (
          <article key={item.id} className="rounded-2xl border border-slate-100 bg-slate-50 p-4">
            <div className="flex items-center gap-2 text-purple-700">
              <Sparkles size={18} />
              <span className="text-sm font-bold">{item.category}</span>
            </div>
            <h3 className="mt-2 font-black text-slate-900">{item.title}</h3>
            <p className="mt-1 text-sm text-slate-500">{item.reason}</p>
          </article>
        ))}
      </div>
      <div className="mt-5 rounded-2xl bg-amber-50 p-4">
        <div className="flex items-center gap-2 font-black text-amber-800">
          <AlertTriangle size={18} /> Tourist-trap warnings
        </div>
        <ul className="mt-3 list-disc space-y-1 pl-5 text-sm font-medium text-amber-800">
          {traps.map((trap) => <li key={trap}>{trap}</li>)}
        </ul>
      </div>
    </section>
  );
}

export default Recommendations;
