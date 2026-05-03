import "./MealList.css";
import type { Meal } from "../../types";

interface MealListProps {
  items: Meal[];
}

function MealList({ items }: MealListProps) {
  return (
    <div className="meal-list">
      {items.map((meal) => (
        <article key={`${meal.slot}-${meal.name}`} className="meal-item">
          <div>
            <p className="meal-slot">{meal.slot}</p>
            <h4>{meal.name}</h4>
            <p className="meal-detail">{meal.detail}</p>
          </div>
          <div className="meal-meta">
            <p>{meal.kcal ? `${meal.kcal} kcal` : "--"}</p>
            <p>{meal.protein}</p>
          </div>
        </article>
      ))}
    </div>
  );
}

export default MealList;
