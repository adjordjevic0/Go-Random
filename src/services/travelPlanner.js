import { destinations } from '../data/mockData';

export function createDailySchedule(plan) {
  const destination = destinations[plan.destination];
  const items = destination?.highlights ?? ['Local landmark visit', 'Neighborhood walk', 'Local dining experience'];

  return Array.from({ length: Number(plan.duration) || 1 }, (_, index) => ({
    day: index + 1,
    morning: items[index % items.length],
    afternoon: index % 2 === 0 ? 'Budget-friendly local activity' : 'Self-guided walking route',
    evening: index % 2 === 0 ? 'Local restaurant recommendation' : 'Relaxed scenic viewpoint',
  }));
}

export function estimateBudget(plan) {
  const destination = destinations[plan.destination];
  const dailyBudget = destination?.dailyBudget ?? 75;
  const duration = Number(plan.duration) || 1;
  const base = dailyBudget * duration;

  return {
    accommodation: Math.round(base * 0.45),
    food: Math.round(base * 0.25),
    activities: Math.round(base * 0.2),
    transport: Math.round(base * 0.1),
    total: base,
  };
}

export function getRecommendations(plan) {
  const destination = destinations[plan.destination];
  if (!destination) return [];

  return destination.highlights.map((title, index) => ({
    id: `${plan.destination}-${index}`,
    title,
    category: plan.preferences[index % Math.max(plan.preferences.length, 1)] || 'Local experience',
    reason: `Recommended for ${plan.destination} based on your selected preferences.`,
  }));
}
