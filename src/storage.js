export const STORAGE_KEY = "focusTool:v1";
const pad = (n) => String(n).padStart(2, "0");
export const dateKey = (d = new Date()) =>
  `${d.getFullYear()}-${pad(d.getMonth() + 1)}-${pad(d.getDate())}`;
export const uid = () =>
  crypto.randomUUID?.() || `${Date.now()}-${Math.random()}`;
export function defaults() {
  return {
    version: 1,
    profile: { name: "Alex" },
    daily: {},
    tasks: [],
    schedule: [],
    notes: [],
    habits: [
      { id: "morning", name: "Morning exercise" },
      { id: "water", name: "Water" },
      { id: "reading", name: "Reading" },
      { id: "workout", name: "Workout" },
    ],
    focusSessions: [],
    rewards: [],
    timer: {
      mode: "focus",
      durationSeconds: 1500,
      remainingSeconds: 1500,
      isRunning: false,
      startedAt: null,
      endAt: null,
      taskId: null,
      cycleId: null,
    },
    settings: {
      focusMinutes: 25,
      shortBreakMinutes: 5,
      longBreakMinutes: 15,
      soundEnabled: true,
      theme: "summer",
    },
  };
}
export function migrateAppState(raw) {
  const base = defaults();
  if (!raw || raw.version !== 1) return base;
  return {
    ...base,
    ...raw,
    profile: { ...base.profile, ...raw.profile },
    daily: raw.daily || {},
    tasks: raw.tasks || [],
    schedule: raw.schedule || [],
    notes: raw.notes || [],
    habits: Array.isArray(raw.habits) ? raw.habits : base.habits,
    focusSessions: raw.focusSessions || [],
    rewards: raw.rewards || [],
    timer: { ...base.timer, ...raw.timer },
    settings: { ...base.settings, ...raw.settings },
  };
}
export function loadAppState() {
  try {
    return migrateAppState(JSON.parse(localStorage.getItem(STORAGE_KEY)));
  } catch (e) {
    console.warn("Focus Tool storage was reset", e);
    return defaults();
  }
}
export function saveAppState(s) {
  try {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(s));
  } catch (e) {
    console.error("Could not save Focus Tool", e);
  }
}
export function resetAppState() {
  localStorage.removeItem(STORAGE_KEY);
  return defaults();
}
