import SectionCard from "../components/SectionCard/SectionCard";
import SimpleListCard from "../components/SimpleListCard/SimpleListCard";
import type { InventoryItem } from "../types";

interface FridgePageProps {
  inventory: InventoryItem[];
}

const FRIDGE_PAGE_STYLES = `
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

  .inventory-card {
    border: 1px solid var(--line);
    background: var(--cream);
    border-radius: 14px;
    padding: 10px;
    display: flex;
    justify-content: space-between;
    align-items: center;
  }

  .inventory-card p {
    color: var(--ink-soft);
    font-size: 13px;
  }

  .pill {
    padding: 4px 8px;
    border-radius: 999px;
    font-family: "Open Sans", sans-serif;
    font-size: 9px;
    text-transform: uppercase;
  }

  .pill-ok {
    background: rgba(107, 126, 90, 0.2);
    color: #33482a;
  }

  .pill-low {
    background: rgba(217, 119, 50, 0.2);
    color: #8d4a16;
  }

  .pill-out {
    background: rgba(184, 90, 29, 0.2);
    color: #7a3610;
  }
`;

function FridgePage({ inventory }: FridgePageProps) {
  return (
    <>
      <style>{FRIDGE_PAGE_STYLES}</style>
      <div className="page">
        <section className="hero hero-small">
          <p>Page 02</p>
          <h1>
            My <em>refrigerator</em>
          </h1>
          <p>Track inventory and know what to cook before ingredients run low.</p>
        </section>

        <SectionCard title="Inventory" subtitle="Reusable data-driven cards">
          <SimpleListCard
            items={inventory}
            renderItem={(item) => (
              <article key={item.id} className="inventory-card">
                <div>
                  <h4>{item.name}</h4>
                  <p>{item.qty}</p>
                </div>
                <span className={`pill pill-${item.status}`}>{item.status}</span>
              </article>
            )}
          />
        </SectionCard>
      </div>
    </>
  );
}

export default FridgePage;
