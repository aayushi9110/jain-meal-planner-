import "./AppHeader.css";

interface AppHeaderProps {
  onMenuClick: () => void;
}

function AppHeader({ onMenuClick }: AppHeaderProps) {
  return (
    <header className="header">
      <div className="logo">
        <span className="logo-mark">A</span>
        <span className="logo-text">
          ahi<span>m</span>sa
        </span>
      </div>
      <button className="menu-btn" type="button" onClick={onMenuClick}>
        <span />
        <span />
        <span />
      </button>
    </header>
  );
}

export default AppHeader;
