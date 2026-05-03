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

const JAIN_QUOTES = [
  {
    text: "The greatest mistake of a soul is non-awareness of its own nature.",
    attr: "Lord Mahavir",
  },
  {
    text: "Do not injure, abuse, oppress, enslave, insult, torment, torture, or kill any creature or living being.",
    attr: "Lord Mahavir",
  },
  {
    text: "A man is seated on top of a tree in the midst of a burning forest. He sees all living beings perish. But he doesn't realise that the same fate is soon to overtake him also. That man is a fool.",
    attr: "Lord Mahavir",
  },
  {
    text: "Have compassion towards all living beings. Hatred leads to destruction.",
    attr: "Lord Mahavir",
  },
  {
    text: "Kill not, cause no pain. Nonviolence is the greatest religion.",
    attr: "Lord Mahavir",
  },
  {
    text: "Fight with yourself; why fight with external foes? He who conquers himself through himself will obtain happiness.",
    attr: "Lord Mahavir",
  },
  {
    text: "The soul comes alone and goes alone, no one companies it, and no one becomes its mate.",
    attr: "Lord Mahavir",
  },
  {
    text: "Attachment and aversion are the root cause of karma, and karma originates from infatuation. Karma is the root cause of birth and death.",
    attr: "Lord Mahavir",
  },
  {
    text: "One who is pure in thought, word and deed, one who neither harms nor causes harm — that soul treads the path of liberation.",
    attr: "Jain Teaching",
  },
  {
    text: "Eating with awareness is the first act of ahimsa we perform each day.",
    attr: "Jain Teaching",
  },
  {
    text: "He who neglects or disregards the existence of earth, air, fire, water and vegetation disregards his own existence which is entwined with them.",
    attr: "Lord Mahavir",
  },
  {
    text: "All breathing, existing, living, sentient creatures should not be slain, nor treated with violence, nor abused, nor tormented.",
    attr: "Acaranga Sutra",
  },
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

const DAY_NAMES = ["Sun", "Mon", "Tue", "Wed", "Thu", "Fri", "Sat"];

function getWeekDays(): { dateKey: string; label: string; date: number; isToday: boolean; isFuture: boolean }[] {
  const today = new Date();
  today.setHours(0, 0, 0, 0);
  const days = [];
  for (let i = 6; i >= 0; i--) {
    const d = new Date(today);
    d.setDate(today.getDate() - i);
    const dateKey = d.toISOString().slice(0, 10);
    days.push({
      dateKey,
      label: DAY_NAMES[d.getDay()],
      date: d.getDate(),
      isToday: i === 0,
      isFuture: false,
    });
  }
  return days;
}

function loadWeekData(): Record<string, DayData | null> {
  const result: Record<string, DayData | null> = {};
  getWeekDays().forEach(({ dateKey }) => {
    try {
      const raw = localStorage.getItem(`dayData_${dateKey}`);
      result[dateKey] = raw ? JSON.parse(raw) : null;
    } catch {
      result[dateKey] = null;
    }
  });
  return result;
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

  /* ── Jain quotes ── */
  .hp-quotes-card {
    background: linear-gradient(145deg, #2a1f0e 0%, #1e1408 100%);
    border-radius: 22px; padding: 20px 18px 18px;
    border: 1px solid rgba(217,119,50,0.25);
    position: relative; overflow: hidden;
  }
  .hp-quotes-card::before {
    content: "☸"; position: absolute;
    top: -10px; right: 12px;
    font-size: 80px; opacity: 0.06; color: #d97b32;
    line-height: 1; pointer-events: none;
  }
  .hp-quotes-eyebrow {
    font-size: 9px; font-weight: 800; letter-spacing: 0.18em;
    text-transform: uppercase; color: rgba(217,150,60,0.7);
    margin-bottom: 10px; display: flex; align-items: center; gap: 6px;
  }
  .hp-quotes-eyebrow::before {
    content: ""; display: inline-block;
    width: 16px; height: 1px; background: rgba(217,150,60,0.4);
  }
  .hp-quote-item {
    padding: 12px 0;
    border-bottom: 1px solid rgba(255,255,255,0.06);
  }
  .hp-quote-item:last-of-type { border-bottom: none; padding-bottom: 0; }
  .hp-quote-item:first-of-type { padding-top: 0; }
  .hp-quote-text {
    font-size: 13px; font-weight: 500; line-height: 1.55;
    color: #f0e6d0; font-style: italic;
  }
  .hp-quote-attr {
    margin-top: 6px; font-size: 10px; font-weight: 700;
    color: rgba(217,150,60,0.8); letter-spacing: 0.06em;
    display: flex; align-items: center; gap: 5px;
  }
  .hp-quote-attr::before {
    content: "—"; color: rgba(217,150,60,0.4);
  }
  .hp-quotes-nav {
    display: flex; align-items: center; justify-content: space-between;
    margin-top: 14px; padding-top: 12px;
    border-top: 1px solid rgba(255,255,255,0.06);
  }
  .hp-quotes-dots { display: flex; gap: 5px; }
  .hp-quotes-dot {
    width: 5px; height: 5px; border-radius: 50%;
    background: rgba(217,150,60,0.25); transition: background 0.2s;
  }
  .hp-quotes-dot.active { background: rgba(217,150,60,0.8); width: 14px; border-radius: 3px; }
  .hp-quotes-btn {
    background: rgba(217,150,60,0.15); border: 1px solid rgba(217,150,60,0.25);
    color: rgba(217,150,60,0.9); border-radius: 20px;
    padding: 5px 12px; font-size: 11px; font-weight: 700;
    cursor: pointer; transition: background 0.18s;
  }
  .hp-quotes-btn:active { background: rgba(217,150,60,0.28); }

  /* ── Weekly streak calendar ── */
  .hp-week-card {
    background: var(--ivory); border-radius: 18px;
    border: 1px solid var(--line); padding: 14px 16px;
  }
  .hp-week-header {
    display: flex; align-items: center; justify-content: space-between;
    margin-bottom: 12px;
  }
  .hp-week-title {
    font-size: 13px; font-weight: 800; color: var(--ink);
  }
  .hp-week-streak {
    font-size: 11px; font-weight: 700; color: var(--saffron-deep);
    background: rgba(217,119,50,0.12); border: 1px solid rgba(217,119,50,0.25);
    padding: 3px 9px; border-radius: 12px;
  }
  .hp-week-days {
    display: grid; grid-template-columns: repeat(7, 1fr); gap: 4px;
  }
  .hp-week-day {
    display: flex; flex-direction: column; align-items: center; gap: 3px;
  }
  .hp-week-day-name {
    font-size: 9px; font-weight: 700; letter-spacing: 0.06em;
    text-transform: uppercase; color: var(--ink-soft);
  }
  .hp-week-day-name.today-lbl { color: var(--saffron); }
  .hp-week-dot-wrap {
    width: 32px; height: 32px; border-radius: 50%;
    display: grid; place-items: center;
    position: relative; overflow: hidden;
  }
  .hp-week-dot-wrap.empty { background: #f0ece4; border: 1.5px solid var(--line); }
  .hp-week-dot-wrap.partial { background: #fff5e6; border: 1.5px solid rgba(217,119,50,0.4); }
  .hp-week-dot-wrap.full { background: #e8f5e9; border: 1.5px solid #81c784; }
  .hp-week-dot-wrap.future { background: transparent; border: 1.5px dashed var(--line); }
  .hp-week-dot-wrap.is-today { box-shadow: 0 0 0 2px var(--saffron); }
  .hp-week-dot-icon { font-size: 14px; line-height: 1; }
  .hp-week-day-date {
    font-size: 9px; font-weight: 800; color: var(--ink-soft);
  }
  .hp-week-day-date.today-date { color: var(--saffron); }
  .hp-week-day-frac {
    font-size: 8px; font-weight: 600; color: var(--ink-soft); letter-spacing: -0.02em;
  }
  .hp-week-day-frac.full-frac { color: #2e7d32; }
  .hp-week-legend {
    display: flex; gap: 10px; margin-top: 10px; flex-wrap: wrap;
  }
  .hp-week-legend-item {
    display: flex; align-items: center; gap: 4px;
    font-size: 9px; font-weight: 600; color: var(--ink-soft);
  }
  .hp-week-legend-dot {
    width: 8px; height: 8px; border-radius: 50%;
  }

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
  const [weekData, setWeekData] = useState<Record<string, DayData | null>>(() => loadWeekData());
  const [quoteIdx, setQuoteIdx] = useState(() => new Date().getDate() % JAIN_QUOTES.length);

  useEffect(() => {
    saveDayData(dayData);
    setWeekData(loadWeekData());
  }, [dayData]);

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

        {/* Weekly streak calendar */}
        {(() => {
          const weekDays = getWeekDays();
          const total = HABITS.length;
          let streakCount = 0;
          for (let i = weekDays.length - 1; i >= 0; i--) {
            const d = weekData[weekDays[i].dateKey];
            const done = d ? Object.values(d.habits).filter(Boolean).length : 0;
            if (done === total) streakCount++;
            else break;
          }
          return (
            <div className="hp-week-card">
              <div className="hp-week-header">
                <div className="hp-week-title">This week</div>
                <div className="hp-week-streak">🔥 {streakCount} perfect day{streakCount !== 1 ? "s" : ""}</div>
              </div>
              <div className="hp-week-days">
                {weekDays.map((day) => {
                  const d = day.isToday ? dayData : weekData[day.dateKey];
                  const done = d ? Object.values(d.habits).filter(Boolean).length : 0;
                  const hasData = d !== null;
                  const status = !hasData ? "empty" : done === total ? "full" : done > 0 ? "partial" : "empty";
                  const icon = status === "full" ? "✅" : status === "partial" ? "🌤️" : "○";
                  return (
                    <div key={day.dateKey} className="hp-week-day">
                      <span className={`hp-week-day-name${day.isToday ? " today-lbl" : ""}`}>
                        {day.label}
                      </span>
                      <div className={`hp-week-dot-wrap ${status}${day.isToday ? " is-today" : ""}`}>
                        <span className="hp-week-dot-icon">{icon}</span>
                      </div>
                      <span className={`hp-week-day-date${day.isToday ? " today-date" : ""}`}>
                        {day.date}
                      </span>
                      <span className={`hp-week-day-frac${status === "full" ? " full-frac" : ""}`}>
                        {hasData ? `${done}/${total}` : "–"}
                      </span>
                    </div>
                  );
                })}
              </div>
              <div className="hp-week-legend">
                <div className="hp-week-legend-item">
                  <div className="hp-week-legend-dot" style={{ background: "#81c784" }} />
                  All habits done
                </div>
                <div className="hp-week-legend-item">
                  <div className="hp-week-legend-dot" style={{ background: "#ffb74d" }} />
                  Partial
                </div>
                <div className="hp-week-legend-item">
                  <div className="hp-week-legend-dot" style={{ background: "#d9cfc4" }} />
                  No data
                </div>
              </div>
            </div>
          );
        })()}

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

        {/* Jain / Mahavir quotes */}
        {(() => {
          const visibleCount = 2;
          const start = quoteIdx;
          const visible = Array.from({ length: visibleCount }, (_, i) =>
            JAIN_QUOTES[(start + i) % JAIN_QUOTES.length]
          );
          const next = () => setQuoteIdx((q) => (q + visibleCount) % JAIN_QUOTES.length);
          return (
            <div className="hp-quotes-card">
              <div className="hp-quotes-eyebrow">Wisdom of Mahavir</div>
              {visible.map((q, i) => (
                <div key={start + i} className="hp-quote-item">
                  <div className="hp-quote-text">"{q.text}"</div>
                  <div className="hp-quote-attr">{q.attr}</div>
                </div>
              ))}
              <div className="hp-quotes-nav">
                <div className="hp-quotes-dots">
                  {Array.from({ length: Math.ceil(JAIN_QUOTES.length / visibleCount) }).map((_, i) => (
                    <div
                      key={i}
                      className={`hp-quotes-dot${Math.floor(quoteIdx / visibleCount) === i ? " active" : ""}`}
                    />
                  ))}
                </div>
                <button className="hp-quotes-btn" onClick={next}>Next wisdom →</button>
              </div>
            </div>
          );
        })()}

      </div>
    </>
  );
}
