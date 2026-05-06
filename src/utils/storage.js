const PLAN_KEY = 'go-random-saved-plans';

export function loadPlans() {
  try {
    return JSON.parse(localStorage.getItem(PLAN_KEY)) ?? [];
  } catch {
    return [];
  }
}

export function savePlans(plans) {
  localStorage.setItem(PLAN_KEY, JSON.stringify(plans));
}
