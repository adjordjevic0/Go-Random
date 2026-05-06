import { CalendarDays, Clock, CreditCard, Users } from 'lucide-react';

function MetricCard({ icon: Icon, label, value }) {
  return (
    <div className="card flex items-center gap-4">
      <div className="rounded-2xl bg-sky-50 p-3 text-sky-700">
        <Icon size={22} />
      </div>
      <div>
        <p className="text-sm font-semibold text-slate-500">{label}</p>
        <p className="text-2xl font-black text-slate-900">{value}</p>
      </div>
    </div>
  );
}

function Dashboard({ plans, activePlan }) {
  return (
    <section className="grid gap-6 lg:grid-cols-[1.3fr_0.7fr]">
      <div className="card bg-gradient-to-br from-sky-600 to-sky-800 text-white">
        <p className="text-sm font-bold uppercase tracking-[0.25em] text-sky-100">Dashboard</p>
        <h2 className="mt-3 text-3xl font-black">Your travel control center</h2>
        <p className="mt-3 max-w-2xl text-sky-100">
          Build a complete trip plan, manage budget, review relevant recommendations, book services, and access saved plans offline.
        </p>
        {activePlan && (
          <div className="mt-6 rounded-3xl bg-white/15 p-5">
            <p className="text-sm text-sky-100">Current plan</p>
            <h3 className="text-2xl font-black">{activePlan.destination}</h3>
            <p className="text-sm text-sky-50">{activePlan.startDate} → {activePlan.endDate} • {activePlan.duration} days</p>
          </div>
        )}
      </div>
      <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-1">
        <MetricCard icon={CalendarDays} label="Saved plans" value={plans.length} />
        <MetricCard icon={Clock} label="Planning target" value="≤ 10 min" />
        <MetricCard icon={CreditCard} label="Payment target" value="≥ 95%" />
        <MetricCard icon={Users} label="3-month user KPI" value="1,000+" />
      </div>
    </section>
  );
}

export default Dashboard;
