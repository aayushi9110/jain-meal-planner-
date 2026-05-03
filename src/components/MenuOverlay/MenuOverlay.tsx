import "./MenuOverlay.css";
import type { MenuItem } from "../../types";

interface MenuOverlayProps {
  open: boolean;
  items: MenuItem[];
  onClose: () => void;
  onSelect: (key: string) => void;
}

function MenuOverlay({ open, items, onClose, onSelect }: MenuOverlayProps) {
  return (
    <aside className={`menu-overlay ${open ? "active" : ""}`}>
      <button type="button" className="menu-close" onClick={onClose}>
        x
      </button>
      <p className="menu-eyebrow">Navigate</p>
      <ul className="menu-list">
        {items.map((item) => (
          <li key={item.key}>
            <button
              type="button"
              className="menu-link"
              onClick={() => {
                onSelect(item.key);
                onClose();
              }}
            >
              <span>{item.text}</span>
              <span>{item.number}</span>
            </button>
          </li>
        ))}
      </ul>
    </aside>
  );
}

export default MenuOverlay;
