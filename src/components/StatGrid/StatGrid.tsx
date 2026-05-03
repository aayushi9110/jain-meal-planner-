import "./StatGrid.css";
import type { HomeStat } from "../../types";

interface StatGridProps {
  items: HomeStat[];
}

function StatGrid({ items }: StatGridProps) {
  return (
    <div className="stats-grid">
      {items.map((item) => (
        <article key={item.title} className="stat-card">
          <p className="stat-value">
            {item.value}
            <span>{item.unit}</span>
          </p>
          <p className="stat-label">{item.title}</p>
        </article>
      ))}
    </div>
  );
}

export default StatGrid;
