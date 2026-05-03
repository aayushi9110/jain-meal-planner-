import { useState, useEffect } from "react";
import ProgressRing from "../components/ProgressRing/ProgressRing";
import type { Meal } from "../types";

interface HomePageProps {
  meals: Meal[];
}

interface DayData {
  date: string;
  water: number;
  habits: Record<string, boolean>;
}

const HABITS = [
  { key: "sunrise", icon: "🌅", label: "Sunrise meal" },
  { key: "meditation", icon: "🧘", label: "Meditate" },
  { key: "walk", icon: "🚶", label: "Walk" },
  { key: "noscreen", icon: "📵", label: "No screens AM" },
  { key: "journal", icon: "📖", label: "Journal" },
  { key: "gratitude", icon: "🙏", label: "Gratitude" },
];

const SATVIC_QUOTES = [
  "A pure mind begins with a pure plate.",
  "Eat with awareness, live with intention.",
  "Ahimsa flows from what we choose to nourish.",
  "Simplicity in food, clarity in life.",
  "The body follows the rhythm you set each morning.",
];

const MEAL_ICONS: Record<string, string> = {
  Morning: "🌅", Lunch: "☀️", Evening: "🌤️", Dinner: "🌙",
};

function todayKey() {
  return new Date().toISOString().slice(0, 10);
}

function loadDayData(waterGoal: number): DayData {
  try {
    const raw = localStorage.getItem(`dayData_${todayKey()}`);
    if (raw) return JSON.parse(raw);
  } catch { /* empty */ }
  return {
    date: todayKey(),
    water: 0,
    habits: Object.fromEntries(HABITS.map((h) => [h.key, false])),
  };
}

function saveDayData(data: DayData) {
  localStorage.setItem(`dayData_${todayKey()}`, JSON.stringify(data));
}

function getUserProfile() {
  try {
    const raw = localStorage.getItem("userProfile");
    return raw ? JSON.parse(raw) : null;
  } catch { return null; }
}

function getGreeting() {
  const h = new Date().getHours();
  if (h < 5) return "Good night";
  if (h < 12) return "Good morning";
  if (h < 17) return "Good afternoon";
  if (h < 20) return "Good evening";
  return "Good night";
}

const STYLES = `
  .hp-wrap { display: flex; flex-direction: column; gap: 14px; padding-bottom: 32px; }

  /* ── Hero ── */
  .hp-hero {
    background: linear-gradient(145deg, #e8d9be 0%, #d6c49e 100%);
    border-radius: 22px; padding: 18px 18px 16px;
    border: 1px solid rgba(45,36,24,0.12);
    position: relative; overflow: hidden;
  }
  .hp-hero::before {
    content: ""; position: absolute;
    top: -30px; right: -30px;
    width: 130px; height: 130px; border-radius: 50%;
    background: radial-gradient(circle, rgba(217,119,50,0.18), transparent 70%);
  }
  .hp-greeting {
    font-size: 10px; font-weight: 700; letter-spacing: 0.14em;
    text-transform: uppercase; color: var(--saffron);
  }
  .hp-headline {
    font-size: 24px; font-weight: 800; color: var(--ink);
    line-height: 1.15; margin: 6px 0 8px;
  }
  .hp-headline em { color: var(--saffron-deep); font-style: italic; }
  .hp-quote {
    font-size: 12px; color: var(--ink-soft); line-height: 1.5;
    font-style: italic; border-left: 2px solid var(--saffron);
    padding-left: 8px; margin-top: 4px;
  }
  .hp-day-badge {
    display: inline-flex; align-items: center; gap: 4px;
    padding: 4px 10px; border-radius: 20px;
    background: rgba(217,119,50,0.15); border: 1px solid rgba(217,119,50,0.3);
    font-size: 10px; font-weight: 700; color: var(--saffron-deep);
    margin-top: 10px;
  }

  /* ── Daily score card ── */
  .hp-score-card {
    background: var(--ivory); border-radius: 18px;
    border: 1px solid var(--line); padding: 14px 16px;
    display: flex; gap: 14px; align-items: center;
  }
  .hp-score-copy { flex: 1; }
  .hp-score-title { font-size: 14px; font-weight: 800; color: var(--ink); }
  .hp-score-sub { font-size: 12px; color: var(--ink-soft); margin-top: 3px; line-height: 1.4; }
  .hp-level-badge {
    display: inline-block; margin-top: 8px;
    padding: 3px 10px; border-radius: 20px;
    background: rgba(107,126,90,0.15); border: 1px solid rgba(107,126,90,0.3);
    font-size: 10px; font-weight: 700; color: #3a5230; letter-spacing: 0.04em;
  }

  /* ── Habits ── */
  .hp-section-label {
    font-size: 10px; font-weight: 800; letter-spacing: 0.12em;
    text-transform: uppercase; color: var(--ink-soft);
    display: flex; align-items: center; justify-content: space-between;
  }
  .hp-section-label span { font-size: 11px; font-weight: 700; color: var(--saffron); }
  .hp-habits-grid {
    display: grid; grid-template-columns: 1fr 1fr 1fr; gap: 7px;
  }
  .hp-habit {
    display: flex; flex-direction: column; align-items: center; gap: 4px;
    padding: 10px 6px; border-radius: 14px;
    border: 1.5px solid var(--line); background: var(--ivory);
    cursor: pointer; transition: all 0.18s; user-select: none;
  }
  .hp-habit:active { transform: scale(0.95); }
  .hp-habit.done {
    border-color: #a5d6a7; background: #f0fff2;
  }
  .hp-habit-icon { font-size: 22px; line-height: 1; }
  .hp-habit-label {
    font-size: 10px; font-weight: 600; color: var(--ink-soft);
    text-align: center; line-height: 1.2;
  }
  .hp-habit.done .hp-habit-label { color: #2e7d32; }
  .hp-habit-check {
    width: 14px; height: 14px; border-radius: 50%;
    border: 1.5px solid var(--line); background: white;
    display: grid; place-items: center; font-size: 8px;
    transition: all 0.18s;
  }
  .hp-habit.done .hp-habit-check {
    border-color: #4caf50; background: #4caf50; color: white;
  }

  /* ── Water tracker ── */
  .hp-water-card {
    background: linear-gradient(135deg, #e8f4fb 0%, #d8edf7 100%);
    border-radius: 18px; border: 1px solid rgba(100,160,200,0.25);
    padding: 14px 16px;
  }
  .hp-water-header {
    display: flex; align-items: center; justify-content: space-between;
    margin-bottom: 12px;
  }
  .hp-water-title {
    font-size: 13px; font-weight: 800; color: #1a4a6b;
    display: flex; align-items: center; gap: 6px;
  }
  .hp-water-goal {
    font-size: 11px; font-weight: 600;
    color: #2a6a9a; background: rgba(100,160,200,0.2);
    padding: 3px 9px; border-radius: 12px;
  }
  .hp-glasses-row {
    display: flex; gap: 6px; flex-wrap: wrap; justify-content: flex-start;
  }
  .hp-glass {
    display: flex; flex-direction: column; align-items: center; gap: 2px;
    cursor: pointer; transition: transform 0.15s; user-select: none;
  }
  .hp-glass:active { transform: scale(0.9); }
  .hp-glass-icon { font-size: 24px; line-height: 1; filter: grayscale(1) opacity(0.35); transition: filter 0.2s; }
  .hp-glass.filled .hp-glass-icon { filter: none; }
  .hp-glass-num { font-size: 8px; font-weight: 700; color: #5a9abc; }
  .hp-glass.filled .hp-glass-num { color: #1a6a9a; }
  .hp-water-progress {
    margin-top: 10px; display: flex; align-items: center; gap: 8px;
  }
  .hp-water-bar-bg {
    flex: 1; height: 6px; border-radius: 3px;
    background: rgba(100,160,200,0.25); overflow: hidden;
  }
  .hp-water-bar-fill {
    height: 100%; border-radius: 3px;
    background: linear-gradient(90deg, #5bb8f5, #1a8cd8);
    transition: width 0.3s;
  }
  .hp-water-label {
    font-size: 11px; font-weight: 700; color: #1a6a9a; white-space: nowrap;
  }

  /* ── Streak row ── */
  .hp-streaks {
    display: grid; grid-template-columns: 1fr 1fr; gap: 8px;
  }
  .hp-streak-card {
    padding: 12px 14px; border-radius: 14px;
    border: 1px solid var(--line); background: var(--ivory);
  }
  .hp-streak-val {
    font-size: 26px; font-weight: 800; color: var(--ink); line-height: 1;
  }
  .hp-streak-val em { color: var(--saffron); font-style: normal; font-size: 14px; }
  .hp-streak-lbl {
    font-size: 10px; font-weight: 700; text-transform: uppercase;
    letter-spacing: 0.08em; color: var(--ink-soft); margin-top: 3px;
  }
  .hp-streak-icon { font-size: 18px; margin-bottom: 4px; }

  /* ── Meal timeline ── */
  .hp-meals-card {
    background: var(--ivory); border-radius: 18px;
    border: 1px solid var(--line); padding: 14px 16px;
    display: flex; flex-direction: column; gap: 0;
  }
  .hp-meals-title {
    font-size: 13px; font-weight: 800; color: var(--ink); margin-bottom: 10px;
    display: flex; align-items: center; justify-content: space-between;
  }
  .hp-meals-sub { font-size: 10px; font-weight: 600; color: var(--ink-soft); }
  .hp-meal-row {
    display: flex; align-items: center; gap: 10px;
    padding: 8px 0; position: relative;
  }
  .hp-meal-row:not(:last-child)::after {
    content: ""; position: absolute; left: 15px; bottom: 0;
    width: 1px; height: 100%; background: var(--line);
  }
  .hp-meal-dot {
    width: 30px; height: 30px; border-radius: 50%;
    background: var(--cream); border: 1.5px solid var(--line);
    display: grid; place-items: center; font-size: 14px;
    flex-shrink: 0; z-index: 1;
  }
  .hp-meal-dot.logged { border-color: #a5d6a7; background: #f0fff2; }
  .hp-meal-dot.pending { border-color: rgba(217,119,50,0.4); background: #fff8f0; }
  .hp-meal-body { flex: 1; min-width: 0; }
  .hp-meal-slot {
    font-size: 9px; font-weight: 700; letter-spacing: 0.1em;
    text-transform: uppercase; color: var(--ink-soft);
  }
  .hp-meal-name {
    font-size: 13px; font-weight: 700; color: var(--ink);
    white-space: nowrap; overflow: hidden; text-overflow: ellipsis;
  }
  .hp-meal-name.pending-text { color: var(--ink-soft); font-style: italic; }
  .hp-meal-kcal {
    font-size: 10px; color: var(--saffron-deep); font-weight: 600;
  }
`;

export default function HomePage({ meals }: HomePageProps) {
  const profile = getUserProfile();
  const firstName = profile?.name?.split(" ")[0] || "Friend";
  const waterGoalL = parseFloat(profile?.waterLitres || "2");
  const glassesGoal = Math.round(waterGoalL / 0.25);
  const quote = SATVIC_QUOTES[new Date().getDay() % SATVIC_QUOTES.length];

  const [dayData, setDayData] = useState<DayData>(() => loadDayData(waterGoalL));

  useEffect(() => { saveDayData(dayData); }, [dayData]);

  const toggleHabit = (key: string) => {
    setDayData((d) => ({
      ...d,
      habits: { ...d.habits, [key]: !d.habits[key] },
    }));
  };

  const setWater = (glasses: number) => {
    setDayData((d) => ({ ...d, water: d.water === glasses ? glasses - 1 : glasses }));
  };

  const habitsDone = Object.values(dayData.habits).filter(Boolean).length;
  const habitsTotal = HABITS.length;
  const habitsPct = Math.round((habitsDone / habitsTotal) * 100);
  const waterPct = Math.round((dayData.water / glassesGoal) * 100);
  const scoreVal = Math.round((habitsPct * 0.6) + (waterPct * 0.4));

  const getScoreLabel = () => {
    if (scoreVal >= 80) return "Excellent · Sattva Adept";
    if (scoreVal >= 60) return "Good · On the path";
    if (scoreVal >= 40) return "Building · Keep going";
    return "Just starting · Every step counts";
  };

  return (
    <>
      <style>{STYLES}</style>
      <div className="hp-wrap">

        {/* Hero */}
        <div className="hp-hero">
          <div className="hp-greeting">{getGreeting()}, {firstName}</div>
          <h1 className="hp-headline">
            Pure body,<br /><em>peaceful</em> mind.
          </h1>
          <div className="hp-quote">{quote}</div>
          <div className="hp-day-badge">🔥 Satvic streak · 12 days</div>
        </div>

        {/* Daily score */}
        <div className="hp-score-card">
          <ProgressRing value={scoreVal} label="Today" sublabel={`${habitsDone}/${habitsTotal} habits`} />
          <div className="hp-score-copy">
            <div className="hp-score-title">Daily Wellness Score</div>
            <div className="hp-score-sub">
              {habitsDone === habitsTotal
                ? "All habits complete today! 🎉"
                : `${habitsTotal - habitsDone} habit${habitsTotal - habitsDone > 1 ? "s" : ""} left for a perfect day.`}
            </div>
            <div className="hp-level-badge">{getScoreLabel()}</div>
          </div>
        </div>

        {/* Habits */}
        <div className="hp-section-label">
          Today's habits
          <span>{habitsDone}/{habitsTotal} done</span>
        </div>
        <div className="hp-habits-grid">
          {HABITS.map((h) => {
            const done = dayData.habits[h.key];
            return (
              <button key={h.key} className={`hp-habit${done ? " done" : ""}`} onClick={() => toggleHabit(h.key)}>
                <span className="hp-habit-icon">{h.icon}</span>
                <span className="hp-habit-label">{h.label}</span>
                <span className="hp-habit-check">{done ? "✓" : ""}</span>
              </button>
            );
          })}
        </div>

        {/* Water tracker */}
        <div className="hp-water-card">
          <div className="hp-water-header">
            <div className="hp-water-title">💧 Water intake</div>
            <div className="hp-water-goal">{waterGoalL}L daily goal</div>
          </div>
          <div className="hp-glasses-row">
            {Array.from({ length: glassesGoal }).map((_, i) => {
              const filled = i < dayData.water;
              return (
                <div key={i} className={`hp-glass${filled ? " filled" : ""}`} onClick={() => setWater(i + 1)}>
                  <span className="hp-glass-icon">🥛</span>
                  <span className="hp-glass-num">{i + 1}</span>
                </div>
              );
            })}
          </div>
          <div className="hp-water-progress">
            <div className="hp-water-bar-bg">
              <div className="hp-water-bar-fill" style={{ width: `${Math.min(waterPct, 100)}%` }} />
            </div>
            <span className="hp-water-label">
              {(dayData.water * 0.25).toFixed(2).replace(/\.?0+$/, "")}L / {waterGoalL}L
            </span>
          </div>
        </div>

        {/* Streaks */}
        <div className="hp-streaks">
          <div className="hp-streak-card">
            <div className="hp-streak-icon">🔥</div>
            <div className="hp-streak-val">12 <em>days</em></div>
            <div className="hp-streak-lbl">Satvic streak</div>
          </div>
          <div className="hp-streak-card">
            <div className="hp-streak-icon">🍽️</div>
            <div className="hp-streak-val">23 <em>made</em></div>
            <div className="hp-streak-lbl">Recipes this month</div>
          </div>
          <div className="hp-streak-card">
            <div className="hp-streak-icon">💪</div>
            <div className="hp-streak-val">38<em>g</em></div>
            <div className="hp-streak-lbl">Protein today</div>
          </div>
          <div className="hp-streak-card">
            <div className="hp-streak-icon">⚡</div>
            <div className="hp-streak-val">1420<em>kcal</em></div>
            <div className="hp-streak-lbl">Calories today</div>
          </div>
        </div>

        {/* Meal timeline */}
        <div className="hp-meals-card">
          <div className="hp-meals-title">
            Today's meals
            <span className="hp-meals-sub">Before-sunset eating</span>
          </div>
          {meals.map((meal) => {
            const logged = meal.kcal !== null;
            return (
              <div key={meal.slot} className="hp-meal-row">
                <div className={`hp-meal-dot${logged ? " logged" : " pending"}`}>
                  {MEAL_ICONS[meal.slot] || "🍽️"}
                </div>
                <div className="hp-meal-body">
                  <div className="hp-meal-slot">{meal.slot} · {meal.detail}</div>
                  <div className={`hp-meal-name${!logged ? " pending-text" : ""}`}>{meal.name}</div>
                  {meal.kcal && <div className="hp-meal-kcal">{meal.kcal} kcal · {meal.protein} protein</div>}
                </div>
              </div>
            );
          })}
        </div>

      </div>
    </>
  );
}
