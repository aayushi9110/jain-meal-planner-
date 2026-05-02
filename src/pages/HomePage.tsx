import MealList from "../components/MealList/MealList";
import ProgressRing from "../components/ProgressRing/ProgressRing";
import SectionCard from "../components/SectionCard/SectionCard";
import StatGrid from "../components/StatGrid/StatGrid";
import type { HomeStat, Meal } from "../types";

interface HomePageProps {
  stats: HomeStat[];
  meals: Meal[];
}

const HOME_PAGE_STYLES = `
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

  .badge {
    border: 1px solid var(--saffron);
    color: var(--saffron-deep);
    border-radius: 999px;
    padding: 6px 10px;
    font-family: "Open Sans", sans-serif;
    font-size: 10px;
  }

  .wellness-row {
    display: flex;
    gap: 12px;
    align-items: center;
  }

  .wellness-copy h4 {
    font-family: "Open Sans", sans-serif;
    font-size: 26px;
    line-height: 1;
  }

  .wellness-copy p {
    margin-top: 6px;
    color: var(--ink-soft);
  }
`;

function HomePage({ stats, meals }: HomePageProps) {
  return (
    <>
      <style>{HOME_PAGE_STYLES}</style>
      <div className="page">
        <section className="hero">
          <p>Good morning, Riya</p>
          <h1>
            Balanced body, <em>mindful</em> soul.
          </h1>
          <p>
            A Jain wellness companion rooted in ahimsa and ayurvedic food rhythm.
          </p>
        </section>

        <SectionCard title="Wellness today" subtitle="Day 47" right={<span className="badge">Sattva Adept</span>}>
          <div className="wellness-row">
            <ProgressRing value={73} label="On track" sublabel="2940 / 4000" />
            <div className="wellness-copy">
              <h4>Level VII / XII</h4>
              <p>Add 22g more protein for a complete day.</p>
            </div>
          </div>
        </SectionCard>

        <StatGrid items={stats} />

        <SectionCard title="Today's meals" subtitle="Before sunset dinner">
          <MealList items={meals} />
        </SectionCard>
      </div>
    </>
  );
}

export default HomePage;
