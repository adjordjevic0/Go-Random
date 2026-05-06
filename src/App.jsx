import { useMemo, useState } from 'react';
import AppLayout from './components/AppLayout.jsx';
import AuthPanel from './components/AuthPanel.jsx';
import Dashboard from './components/Dashboard.jsx';
import TripPlanner from './components/TripPlanner.jsx';
import Recommendations from './components/Recommendations.jsx';
import BudgetSummary from './components/BudgetSummary.jsx';
import BookingPayment from './components/BookingPayment.jsx';
import OfflinePlans from './components/OfflinePlans.jsx';
import { loadPlans, savePlans } from './utils/storage.js';
import { createDailySchedule, estimateBudget, getRecommendations } from './services/travelPlanner.js';

function App() {
  const [user, setUser] = useState(null);
  const [plans, setPlans] = useState(loadPlans);
  const [activePlanId, setActivePlanId] = useState(plans[0]?.id ?? null);

  const activePlan = useMemo(
    () => plans.find((plan) => plan.id === activePlanId) ?? plans[0] ?? null,
    [plans, activePlanId],
  );

  function handleSavePlan(planInput) {
    const completePlan = {
      ...planInput,
      id: crypto.randomUUID(),
      createdAt: new Date().toISOString(),
      schedule: createDailySchedule(planInput),
      budget: estimateBudget(planInput),
      recommendations: getRecommendations(planInput),
      bookings: [],
    };

    const nextPlans = [completePlan, ...plans];
    setPlans(nextPlans);
    savePlans(nextPlans);
    setActivePlanId(completePlan.id);
  }

  function handleBooking(booking) {
    if (!activePlan) return;
    const nextPlans = plans.map((plan) =>
      plan.id === activePlan.id
        ? { ...plan, bookings: [...plan.bookings, { ...booking, paidAt: new Date().toISOString() }] }
        : plan,
    );
    setPlans(nextPlans);
    savePlans(nextPlans);
  }

  if (!user) {
    return <AuthPanel onAuthenticated={setUser} />;
  }

  return (
    <AppLayout user={user} onLogout={() => setUser(null)}>
      <Dashboard plans={plans} activePlan={activePlan} />
      <div className="grid gap-6 xl:grid-cols-[1.15fr_0.85fr]">
        <TripPlanner onSavePlan={handleSavePlan} />
        <div className="space-y-6">
          <BudgetSummary plan={activePlan} />
          <Recommendations plan={activePlan} />
        </div>
      </div>
      <div className="grid gap-6 xl:grid-cols-[0.95fr_1.05fr]">
        <BookingPayment activePlan={activePlan} onBooking={handleBooking} />
        <OfflinePlans plans={plans} activePlanId={activePlanId} onSelectPlan={setActivePlanId} />
      </div>
    </AppLayout>
  );
}

export default App;
