import { useState } from "react";
import "./DayPlanCard.css";
import type { WeekDay } from "../../types";

interface DayPlanCardProps {
  day: WeekDay;
}

function DayPlanCard({ day }: DayPlanCardProps) {
  const [open, setOpen] = useState(day.summary === "Today");

  return (
    <article className={`day-card ${open ? "open" : ""}`}>
      <button type="button" className="day-head" onClick={() => setOpen((prev) => !prev)}>
        <div className="day-badge">
          <span>{day.day}</span>
          <strong>{day.date}</strong>
        </div>
        <div className="day-text">
          <h4>{day.title}</h4>
          <p>{day.summary}</p>
        </div>
        <span className="day-chevron">{open ? "v" : ">"}</span>
      </button>
      {open ? (
        <div className="day-meals">
          {day.meals.map((item) => (
            <p key={`${day.id}-${item}`}>{item}</p>
          ))}
        </div>
      ) : null}
    </article>
  );
}

export default DayPlanCard;
