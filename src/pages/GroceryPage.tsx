import { useMemo, useState } from "react";
import type React from "react";
import SectionCard from "../components/SectionCard/SectionCard";
import type { GroceryItem } from "../types";

interface GroceryPageProps {
  items: GroceryItem[];
}

const GROCERY_PAGE_STYLES = `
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

  .add-row {
    display: flex;
    gap: 8px;
    margin-bottom: 10px;
  }

  .add-row input {
    flex: 1;
    border: 1px solid var(--line);
    border-radius: 12px;
    padding: 8px 10px;
    background: var(--cream);
  }

  .add-row button {
    border: 0;
    border-radius: 10px;
    padding: 8px 14px;
    background: var(--ink);
    color: var(--ivory);
  }

  .grocery-list {
    display: grid;
    gap: 6px;
  }

  .grocery-item {
    display: grid;
    grid-template-columns: auto 1fr auto;
    align-items: center;
    gap: 8px;
    border: 1px dashed var(--line);
    border-radius: 10px;
    padding: 8px;
  }

  .grocery-item span {
    font-family: "Open Sans", sans-serif;
  }

  .grocery-item small {
    font-family: "Open Sans", sans-serif;
    font-size: 9px;
    color: var(--ink-soft);
  }

  .grocery-item.done span {
    text-decoration: line-through;
    opacity: 0.55;
  }
`;

function GroceryPage({ items: seedItems }: GroceryPageProps) {
  const [items, setItems] = useState<GroceryItem[]>(seedItems);
  const [draft, setDraft] = useState("");

  const remaining = useMemo(() => items.filter((item) => !item.done).length, [items]);

  const toggleDone = (id: number) => {
    setItems((prev) => prev.map((item) => (item.id === id ? { ...item, done: !item.done } : item)));
  };

  const addItem = (event: React.FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    const text = draft.trim();
    if (!text) return;
    setItems((prev) => [...prev, { id: Date.now(), text, qty: "", done: false }]);
    setDraft("");
  };

  return (
    <>
      <style>{GROCERY_PAGE_STYLES}</style>
      <div className="page">
        <section className="hero hero-small">
          <p>Page 06</p>
          <h1>
            Grocery <em>list</em>
          </h1>
          <p>Handwritten style list with reusable toggle and add-item behavior.</p>
        </section>

        <SectionCard title="Shopping list" subtitle={`${remaining} left`}>
          <form onSubmit={addItem} className="add-row">
            <input value={draft} onChange={(event) => setDraft(event.target.value)} placeholder="Add ingredient" />
            <button type="submit">Add</button>
          </form>

          <div className="grocery-list">
            {items.map((item) => (
              <label key={item.id} className={`grocery-item ${item.done ? "done" : ""}`}>
                <input type="checkbox" checked={item.done} onChange={() => toggleDone(item.id)} />
                <span>{item.text}</span>
                <small>{item.qty}</small>
              </label>
            ))}
          </div>
        </SectionCard>
      </div>
    </>
  );
}

export default GroceryPage;
