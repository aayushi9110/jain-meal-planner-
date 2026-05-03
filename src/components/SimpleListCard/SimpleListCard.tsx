import { type ReactNode } from "react";
import "./SimpleListCard.css";

interface SimpleListCardProps<T> {
  items: T[];
  renderItem: (item: T, index: number) => ReactNode;
}

function SimpleListCard<T>({ items, renderItem }: SimpleListCardProps<T>) {
  return <div className="simple-list">{items.map(renderItem)}</div>;
}

export default SimpleListCard;
