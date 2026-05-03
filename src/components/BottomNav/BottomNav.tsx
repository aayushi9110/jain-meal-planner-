import "./BottomNav.css";
import type { NavItem } from "../../types";

interface BottomNavProps {
  items: NavItem[];
  activePage: string;
  onSelect: (key: string) => void;
}

function BottomNav({ items, activePage, onSelect }: BottomNavProps) {
  return (
    <nav className="bottom-nav">
      {items.map((item) => (
        <button
          key={item.key}
          type="button"
          className={`nav-item ${activePage === item.key ? "active" : ""}`}
          onClick={() => onSelect(item.key)}
        >
          <span className="nav-icon">{item.icon}</span>
          <span>{item.label}</span>
        </button>
      ))}
    </nav>
  );
}

export default BottomNav;
