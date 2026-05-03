import { useMemo, useState } from "react";
import type { ComponentType } from "react";
import AppHeader from "./components/AppHeader/AppHeader";
import BottomNav from "./components/BottomNav/BottomNav";
import MenuOverlay from "./components/MenuOverlay/MenuOverlay";
import Onboarding from "./components/Onboarding/Onboarding";
import {
  groceryItems,
  homeStats,
  inventory,
  meals,
  menuItems,
  navItems,
  recipes,
  weekPlan,
} from "./data/appData";
import CalendarPage from "./pages/CalendarPage";
import FridgePage from "./pages/FridgePage";
import GroceryPage from "./pages/GroceryPage";
import HomePage from "./pages/HomePage";
import ProfilePage from "./pages/ProfilePage";
import RecipesPage from "./pages/RecipesPage";
import type { HomeStat, Meal, WeekDay, Recipe, InventoryItem, GroceryItem, UserProfile } from "./types";

type PageKey = "home" | "calendar" | "recipes" | "fridge" | "grocery" | "profile";

interface PageProps {
  stats: HomeStat[];
  meals: Meal[];
  weekPlan: WeekDay[];
  recipes: Recipe[];
  inventory: InventoryItem[];
  items: GroceryItem[];
}

const pageMap: Record<PageKey, ComponentType<Partial<PageProps>>> = {
  home: HomePage as ComponentType<Partial<PageProps>>,
  calendar: CalendarPage as ComponentType<Partial<PageProps>>,
  recipes: RecipesPage as ComponentType<Partial<PageProps>>,
  fridge: FridgePage as ComponentType<Partial<PageProps>>,
  grocery: GroceryPage as ComponentType<Partial<PageProps>>,
  profile: ProfilePage as ComponentType<Partial<PageProps>>,
};

const APP_STYLES = `
  :root {
    --cream: #f5efe2;
    --ivory: #fefcf6;
    --ink: #2d2418;
    --ink-soft: #5a4c38;
    --sage: #6b7e5a;
    --saffron: #d97732;
    --saffron-deep: #b85a1d;
    --line: rgba(45, 36, 24, 0.12);
  }

  * {
    box-sizing: border-box;
    margin: 0;
    padding: 0;
  }

  body {
    font-family: "Open Sans", sans-serif;
    color: var(--ink);
    background:
      radial-gradient(circle at 0% 0%, #e8dcc1, transparent 50%),
      radial-gradient(circle at 100% 100%, #cdb896, transparent 45%),
      #c8b28f;
    min-height: 100vh;
  }

  button,
  input {
    font: inherit;
  }

  .app-bg {
    min-height: 100vh;
    display: grid;
    place-items: center;
    padding: 18px;
  }

  .phone {
    width: min(390px, 100%);
    height: min(844px, 96vh);
    background: var(--cream);
    border-radius: 38px;
    border: 10px solid #1f1811;
    position: relative;
    overflow: hidden;
    box-shadow: 0 26px 50px rgba(0, 0, 0, 0.35);
  }

  .status-bar {
    height: 44px;
    padding: 12px 20px 0;
    display: flex;
    justify-content: space-between;
    font-family: "Open Sans", sans-serif;
    font-size: 11px;
  }

  .screen {
    height: calc(100% - 150px);
    overflow: auto;
    padding: 2px 18px 80px;
  }

  .page {
    display: grid;
    gap: 12px;
  }

  @media (max-width: 440px) {
    .phone {
      border-width: 0;
      border-radius: 0;
      width: 100%;
      height: 100vh;
    }

    .app-bg {
      padding: 0;
    }
  }
`;

function App() {
  const [activePage, setActivePage] = useState<PageKey>("home");
  const [menuOpen, setMenuOpen] = useState<boolean>(false);
  const [profile, setProfile] = useState<UserProfile | null>(() => {
    try {
      const stored = localStorage.getItem("userProfile");
      return stored ? (JSON.parse(stored) as UserProfile) : null;
    } catch {
      return null;
    }
  });

  const CurrentPage = useMemo(() => pageMap[activePage], [activePage]);

  const handlePageSelect = (key: string): void => setActivePage(key as PageKey);

  const handleOnboardingComplete = (p: UserProfile) => {
    setProfile(p);
  };

  return (
    <main className="app-bg">
      <style>{APP_STYLES}</style>
      <div className="phone">
        <div className="status-bar">
          <span>9:41</span>
          <span>5G 100%</span>
        </div>

        {!profile ? (
          <Onboarding onComplete={handleOnboardingComplete} />
        ) : (
          <>
            <AppHeader onMenuClick={() => setMenuOpen(true)} />

            <section className="screen">
              <CurrentPage
                stats={homeStats}
                meals={meals}
                weekPlan={weekPlan}
                recipes={recipes}
                inventory={inventory}
                items={groceryItems}
              />
            </section>

            <BottomNav items={navItems} activePage={activePage} onSelect={handlePageSelect} />

            <MenuOverlay
              open={menuOpen}
              items={menuItems}
              onClose={() => setMenuOpen(false)}
              onSelect={handlePageSelect}
            />
          </>
        )}
      </div>
    </main>
  );
}

export default App;
