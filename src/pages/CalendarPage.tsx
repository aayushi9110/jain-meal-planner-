import DayPlanCard from "../components/DayPlanCard/DayPlanCard";
import SectionCard from "../components/SectionCard/SectionCard";
import type { WeekDay } from "../types";

interface CalendarPageProps {
  weekPlan: WeekDay[];
}

const CALENDAR_PAGE_STYLES = `
  .hero {
    background: linear-gradient(135deg, #ede1ca, #e0cfb0);
    border-radius: 24px;
    padding: 18px;
    border: 1px solid var(--line);
  }

  .hero p:first-child {
    font-family: "Open Sans", sans-serif;
    font-size: 10px;
    text-transform: uppercase;
    letter-spacing: 0.16em;
    color: var(--ink-soft);
  }

  .hero h1 {
    margin-top: 8px;
    font-family: "Open Sans", sans-serif;
    font-size: 37px;
    line-height: 0.95;
  }

  .hero h1 em {
    color: var(--saffron-deep);
    font-style: italic;
  }

  .hero h1 + p {
    margin-top: 10px;
    font-size: 17px;
    color: var(--ink-soft);
  }

  .hero-small h1 {
    font-size: 32px;
  }

  .summary-grid {
    display: grid;
    grid-template-columns: repeat(3, minmax(0, 1fr));
    gap: 8px;
  }

  .summary-grid div {
    background: var(--cream);
    border-radius: 12px;
    border: 1px solid var(--line);
    padding: 10px;
    text-align: center;
  }

  .summary-grid strong {
    display: block;
    font-family: "Open Sans", sans-serif;
    font-size: 24px;
  }

  .summary-grid span {
    font-family: "Open Sans", sans-serif;
    font-size: 9px;
    text-transform: uppercase;
    color: var(--ink-soft);
  }

  .day-list {
    display: grid;
    gap: 8px;
  }
`;

function CalendarPage({ weekPlan }: CalendarPageProps) {
  return (
    <>
      <style>{CALENDAR_PAGE_STYLES}</style>
      <div className="page">
        <section className="hero hero-small">
          <p>Page 03</p>
          <h1>
            Weekly <em>calendar</em>
          </h1>
          <p>Plan meals around Jain parva tithis and daytime digestion windows.</p>
        </section>

        <SectionCard title="Week summary" subtitle="Apr 20 - 26">
          <div className="summary-grid">
            <div>
              <strong>18/28</strong>
              <span>Meals planned</span>
            </div>
            <div>
              <strong>2</strong>
              <span>Parva days</span>
            </div>
            <div>
              <strong>9.8k</strong>
              <span>Calories</span>
            </div>
          </div>
        </SectionCard>

        <div className="day-list">
          {weekPlan.map((day) => (
            <DayPlanCard key={day.id} day={day} />
          ))}
        </div>
      </div>
    </>
  );
}

export default CalendarPage;
