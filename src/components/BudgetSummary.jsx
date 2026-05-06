function BudgetSummary({ plan }) {
  if (!plan) {
    return (
      <section className="card">
        <h2 className="text-2xl font-black text-slate-900">Budget summary</h2>
        <p className="mt-2 text-sm text-slate-500">Create a trip plan to see cost estimation.</p>
      </section>
    );
  }

  const rows = [
    ['Accommodation', plan.budget.accommodation],
    ['Food', plan.budget.food],
    ['Activities', plan.budget.activities],
    ['Transport', plan.budget.transport],
  ];

  return (
    <section className="card">
      <p className="text-sm font-bold uppercase tracking-[0.2em] text-emerald-600">Budget</p>
      <h2 className="mt-2 text-2xl font-black text-slate-900">Estimated total: €{plan.budget.total}</h2>
      <p className="mt-1 text-sm text-slate-500">Budget limit: €{plan.budgetLimit}</p>
      <div className="mt-5 space-y-3">
        {rows.map(([label, value]) => (
          <div key={label} className="flex items-center justify-between rounded-2xl bg-slate-50 p-3">
            <span className="font-semibold text-slate-600">{label}</span>
            <span className="font-black text-slate-900">€{value}</span>
          </div>
        ))}
      </div>
      {plan.budget.total > plan.budgetLimit && (
        <p className="mt-4 rounded-2xl bg-rose-50 p-3 text-sm font-semibold text-rose-700">
          Estimated cost is above the selected budget. Consider low-budget preferences or shorter duration.
        </p>
      )}
    </section>
  );
}

export default BudgetSummary;
