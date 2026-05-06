import { DownloadCloud } from 'lucide-react';

function OfflinePlans({ plans, activePlanId, onSelectPlan }) {
  return (
    <section className="card">
      <div className="flex items-start justify-between gap-4">
        <div>
          <p className="text-sm font-bold uppercase tracking-[0.2em] text-emerald-600">Offline mode</p>
          <h2 className="mt-2 text-2xl font-black text-slate-900">Saved travel plans</h2>
          <p className="mt-2 text-sm text-slate-500">Plans are stored in localStorage for basic offline viewing.</p>
        </div>
        <div className="rounded-2xl bg-emerald-50 p-3 text-emerald-700">
          <DownloadCloud size={24} />
        </div>
      </div>

      {plans.length === 0 ? (
        <p className="mt-6 rounded-2xl bg-slate-50 p-4 text-sm font-semibold text-slate-600">No saved plans yet.</p>
      ) : (
        <div className="mt-6 space-y-4">
          {plans.map((plan) => (
            <article
              key={plan.id}
              className={`rounded-2xl border p-4 ${plan.id === activePlanId ? 'border-emerald-400 bg-emerald-50' : 'border-slate-200 bg-white'}`}
            >
              <div className="flex flex-wrap items-start justify-between gap-3">
                <div>
                  <h3 className="text-lg font-black text-slate-900">{plan.destination}</h3>
                  <p className="text-sm text-slate-500">{plan.startDate} → {plan.endDate} • {plan.duration} days</p>
                </div>
                <button className="btn-secondary py-2" type="button" onClick={() => onSelectPlan(plan.id)}>Open</button>
              </div>
              <div className="mt-4 grid gap-3 md:grid-cols-3">
                {plan.schedule.slice(0, 3).map((day) => (
                  <div key={day.day} className="rounded-2xl bg-white/70 p-3">
                    <p className="text-sm font-black text-slate-900">Day {day.day}</p>
                    <p className="mt-1 text-xs text-slate-500">{day.morning}</p>
                    <p className="text-xs text-slate-500">{day.afternoon}</p>
                    <p className="text-xs text-slate-500">{day.evening}</p>
                  </div>
                ))}
              </div>
              {plan.bookings.length > 0 && (
                <p className="mt-3 rounded-2xl bg-sky-50 p-3 text-sm font-semibold text-sky-700">
                  {plan.bookings.length} confirmed booking(s)
                </p>
              )}
            </article>
          ))}
        </div>
      )}
    </section>
  );
}

export default OfflinePlans;
