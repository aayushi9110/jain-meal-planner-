import { useState, useRef, useEffect } from "react";

interface FridgeItem {
  id: number;
  name: string;
  qty: string;
  emoji: string;
  status: "ok" | "low" | "out";
  shelf: ShelfKey;
}

type ShelfKey = "door" | "top" | "middle" | "bottom" | "crisper";

const SHELF_LABELS: Record<ShelfKey, string> = {
  door: "Door",
  top: "Top Shelf",
  middle: "Middle Shelf",
  bottom: "Bottom Shelf",
  crisper: "Crisper Drawer",
};

const SHELF_ORDER: ShelfKey[] = ["door", "top", "middle", "bottom", "crisper"];

const EMOJI_OPTIONS = [
  "🥛","🧀","🥚","🧈","🫙","🥗","🍋","🥕","🥦","🌽",
  "🍎","🍇","🥒","🫑","🧄","🍅","🌶️","🫒","🍞","🥤",
  "💧","🍶","🫖","🧃","🥬","🫛","🍈","🥝","🍓","🫐",
];

const DEFAULT_ITEMS: FridgeItem[] = [
  { id: 1, name: "Moong dal", qty: "700g", emoji: "🫙", status: "ok", shelf: "middle" },
  { id: 2, name: "Peanuts", qty: "200g", emoji: "🥜", status: "low", shelf: "top" },
  { id: 3, name: "Paneer", qty: "—", emoji: "🧀", status: "out", shelf: "middle" },
  { id: 4, name: "Bottle gourd", qty: "2 pcs", emoji: "🥒", status: "ok", shelf: "crisper" },
  { id: 5, name: "Curd", qty: "500g", emoji: "🥛", status: "ok", shelf: "door" },
  { id: 6, name: "Lemon", qty: "4 pcs", emoji: "🍋", status: "ok", shelf: "door" },
];

const STYLES = `
  .fp-wrap { display: flex; flex-direction: column; gap: 12px; }

  .fp-topbar {
    display: flex; gap: 8px; align-items: center;
  }

  .fp-title-block { flex: 1; }
  .fp-eyebrow {
    font-size: 10px; font-weight: 700; letter-spacing: 0.12em;
    text-transform: uppercase; color: var(--saffron);
  }
  .fp-title {
    font-size: 22px; font-weight: 800; color: var(--ink); line-height: 1.1;
  }
  .fp-title em { color: var(--saffron-deep); font-style: italic; }

  .fp-cam-btn {
    display: flex; flex-direction: column; align-items: center; gap: 2px;
    padding: 9px 13px; border-radius: 14px;
    background: var(--ink); color: white;
    border: none; cursor: pointer; font-size: 18px;
    transition: background 0.15s; flex-shrink: 0;
  }
  .fp-cam-btn span { font-size: 9px; letter-spacing: 0.05em; font-weight: 600; }
  .fp-cam-btn:active { background: #4a3a28; }

  /* Fridge shell */
  .fp-fridge {
    border-radius: 18px;
    border: 2.5px solid #b0bec5;
    background: linear-gradient(180deg, #e8f4f8 0%, #d0e8f0 100%);
    overflow: hidden;
    position: relative;
    box-shadow: inset 0 0 30px rgba(0,0,0,0.07), 0 4px 12px rgba(0,0,0,0.12);
  }

  .fp-fridge-photo {
    position: absolute; inset: 0;
    background-size: cover; background-position: center;
    opacity: 0.28;
    border-radius: 16px;
  }

  .fp-shelves { position: relative; z-index: 1; padding: 8px 10px 10px; display: flex; flex-direction: column; gap: 0; }

  /* Individual shelf */
  .fp-shelf { display: flex; flex-direction: column; }

  .fp-shelf-header {
    display: flex; align-items: center; justify-content: space-between;
    padding: 6px 4px 4px;
  }
  .fp-shelf-label {
    font-size: 9px; font-weight: 700; letter-spacing: 0.1em;
    text-transform: uppercase; color: rgba(30,60,80,0.55);
  }
  .fp-shelf-add {
    width: 20px; height: 20px; border-radius: 50%;
    border: 1.5px solid rgba(30,60,80,0.3);
    background: rgba(255,255,255,0.6);
    color: rgba(30,60,80,0.6);
    font-size: 14px; cursor: pointer;
    display: grid; place-items: center; line-height: 1;
    transition: all 0.15s;
  }
  .fp-shelf-add:active { background: var(--saffron); border-color: var(--saffron); color: white; }

  .fp-shelf-items {
    display: flex; flex-wrap: wrap; gap: 5px;
    min-height: 36px; padding: 2px 4px 6px;
  }

  .fp-shelf-divider {
    height: 6px; border-radius: 3px;
    background: linear-gradient(180deg, rgba(180,210,225,0.9) 0%, rgba(140,180,200,0.6) 100%);
    box-shadow: 0 2px 4px rgba(0,0,0,0.12), inset 0 1px 0 rgba(255,255,255,0.7);
    margin: 0 2px;
  }

  .fp-crisper-divider {
    height: 3px; background: #b0bec5; margin: 4px 2px 0;
    border-radius: 2px;
  }
  .fp-crisper .fp-shelf-items {
    background: rgba(200,230,240,0.4); border-radius: 0 0 10px 10px;
    min-height: 42px;
  }

  /* Item tags */
  .fp-item {
    display: flex; align-items: center; gap: 4px;
    padding: 5px 8px 5px 6px;
    border-radius: 10px;
    background: rgba(255,255,255,0.85);
    border: 1px solid rgba(0,0,0,0.08);
    box-shadow: 0 1px 3px rgba(0,0,0,0.08);
    cursor: pointer;
    transition: all 0.15s;
    user-select: none;
    backdrop-filter: blur(4px);
  }
  .fp-item:active { transform: scale(0.95); }
  .fp-item.status-low { border-color: rgba(217,119,50,0.4); background: rgba(255,245,235,0.9); }
  .fp-item.status-out { border-color: rgba(200,80,50,0.4); background: rgba(255,235,230,0.9); }

  .fp-item-emoji { font-size: 14px; line-height: 1; }
  .fp-item-info {}
  .fp-item-name { font-size: 11px; font-weight: 700; color: var(--ink); line-height: 1.1; white-space: nowrap; }
  .fp-item-qty { font-size: 9px; color: var(--ink-soft); white-space: nowrap; }
  .fp-item-dot {
    width: 6px; height: 6px; border-radius: 50%; flex-shrink: 0;
  }
  .fp-item-dot.ok { background: #4caf50; }
  .fp-item-dot.low { background: var(--saffron); }
  .fp-item-dot.out { background: #e53935; }

  /* Modal backdrop */
  .fp-modal-bg {
    position: absolute; inset: 0; background: rgba(0,0,0,0.45);
    z-index: 50; display: flex; align-items: flex-end;
  }
  .fp-modal {
    width: 100%; background: var(--cream);
    border-radius: 20px 20px 0 0;
    padding: 16px 18px 24px;
    display: flex; flex-direction: column; gap: 12px;
  }
  .fp-modal-handle {
    width: 36px; height: 4px; border-radius: 2px;
    background: var(--line); margin: 0 auto 4px;
  }
  .fp-modal-title {
    font-size: 16px; font-weight: 800; color: var(--ink);
  }
  .fp-modal-label {
    font-size: 10px; font-weight: 700; letter-spacing: 0.08em;
    text-transform: uppercase; color: var(--ink-soft); margin-bottom: 4px;
  }
  .fp-modal-input {
    width: 100%; padding: 11px 13px;
    border: 1.5px solid var(--line); border-radius: 11px;
    background: var(--ivory); font-size: 14px; color: var(--ink);
    outline: none;
  }
  .fp-modal-input:focus { border-color: var(--saffron); }
  .fp-modal-row { display: grid; grid-template-columns: 1fr 1fr; gap: 8px; }

  .fp-emoji-grid {
    display: flex; flex-wrap: wrap; gap: 6px;
    max-height: 80px; overflow-y: auto;
  }
  .fp-emoji-btn {
    width: 34px; height: 34px; border-radius: 8px;
    border: 1.5px solid var(--line); background: var(--ivory);
    font-size: 18px; cursor: pointer; display: grid; place-items: center;
    transition: all 0.12s;
  }
  .fp-emoji-btn.selected {
    border-color: var(--saffron); background: #fff3e8;
  }

  .fp-status-row { display: flex; gap: 6px; }
  .fp-status-chip {
    flex: 1; padding: 8px 4px; border-radius: 10px;
    border: 1.5px solid var(--line); background: var(--ivory);
    font-size: 11px; font-weight: 600; cursor: pointer;
    text-align: center; transition: all 0.15s;
  }
  .fp-status-chip.ok.selected { border-color: #4caf50; background: #f0fff0; color: #2e7d32; }
  .fp-status-chip.low.selected { border-color: var(--saffron); background: #fff8f0; color: var(--saffron-deep); }
  .fp-status-chip.out.selected { border-color: #e53935; background: #fff0f0; color: #c62828; }

  .fp-shelf-select {
    display: flex; flex-direction: column; gap: 6px;
  }
  .fp-shelf-chip {
    padding: 10px 13px; border-radius: 11px;
    border: 1.5px solid var(--line); background: var(--ivory);
    font-size: 13px; font-weight: 600; cursor: pointer;
    text-align: left; transition: all 0.15s; color: var(--ink);
  }
  .fp-shelf-chip.selected { border-color: var(--saffron); background: #fff8f0; }
  .fp-shelf-chip:active { transform: scale(0.98); }

  .fp-modal-actions { display: flex; gap: 8px; margin-top: 4px; }
  .fp-modal-cancel {
    flex: 1; padding: 12px; border-radius: 14px;
    border: 1.5px solid var(--line); background: transparent;
    font-size: 14px; font-weight: 600; color: var(--ink-soft); cursor: pointer;
  }
  .fp-modal-save {
    flex: 2; padding: 12px; border-radius: 14px;
    border: none; background: var(--saffron);
    font-size: 14px; font-weight: 700; color: white; cursor: pointer;
    transition: background 0.15s;
  }
  .fp-modal-save:disabled { opacity: 0.4; cursor: not-allowed; }
  .fp-modal-save:not(:disabled):active { background: var(--saffron-deep); }
  .fp-modal-delete {
    padding: 12px 14px; border-radius: 14px;
    border: 1.5px solid #ffcdd2; background: #fff5f5;
    font-size: 14px; cursor: pointer; color: #c62828;
  }

  /* item action sheet */
  .fp-action-item-preview {
    display: flex; align-items: center; gap: 10px;
    padding: 10px 13px; background: var(--ivory);
    border-radius: 12px; border: 1px solid var(--line);
  }
  .fp-action-item-emoji { font-size: 28px; }
  .fp-action-item-name { font-size: 15px; font-weight: 700; color: var(--ink); }
  .fp-action-item-qty { font-size: 12px; color: var(--ink-soft); }
  .fp-action-btns { display: flex; flex-direction: column; gap: 6px; }
  .fp-action-btn {
    padding: 12px 14px; border-radius: 12px;
    border: 1.5px solid var(--line); background: var(--ivory);
    font-size: 13px; font-weight: 600; color: var(--ink); cursor: pointer;
    text-align: left; transition: all 0.15s;
    display: flex; align-items: center; gap: 8px;
  }
  .fp-action-btn:active { background: #ede3d0; }
  .fp-action-btn.danger { border-color: #ffcdd2; color: #c62828; background: #fff5f5; }

  /* summary bar */
  .fp-summary {
    display: flex; gap: 8px;
  }
  .fp-summary-card {
    flex: 1; padding: 10px 12px; border-radius: 13px;
    border: 1px solid var(--line); background: var(--ivory);
    text-align: center;
  }
  .fp-summary-val { font-size: 20px; font-weight: 800; color: var(--ink); }
  .fp-summary-lbl { font-size: 9px; font-weight: 700; text-transform: uppercase; letter-spacing: 0.08em; color: var(--ink-soft); }
  .fp-summary-card.warn .fp-summary-val { color: var(--saffron-deep); }
  .fp-summary-card.danger .fp-summary-val { color: #c62828; }
`;

function loadItems(): FridgeItem[] {
  try {
    const s = localStorage.getItem("fridgeItems");
    return s ? JSON.parse(s) : DEFAULT_ITEMS;
  } catch {
    return DEFAULT_ITEMS;
  }
}

function saveItems(items: FridgeItem[]) {
  localStorage.setItem("fridgeItems", JSON.stringify(items));
}

function loadPhoto(): string {
  return localStorage.getItem("fridgePhoto") || "";
}

type ModalMode = "add" | "item-action" | "move-shelf" | "edit";

interface ModalState {
  mode: ModalMode;
  targetShelf?: ShelfKey;
  item?: FridgeItem;
}

export default function FridgePage() {
  const [items, setItems] = useState<FridgeItem[]>(loadItems);
  const [photo, setPhoto] = useState<string>(loadPhoto);
  const [modal, setModal] = useState<ModalState | null>(null);
  const [form, setForm] = useState({ name: "", qty: "", emoji: "🫙", status: "ok" as "ok" | "low" | "out", shelf: "middle" as ShelfKey });
  const fileRef = useRef<HTMLInputElement>(null);
  const nextId = useRef(Date.now());

  useEffect(() => { saveItems(items); }, [items]);
  useEffect(() => { if (photo) localStorage.setItem("fridgePhoto", photo); }, [photo]);

  const handlePhoto = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (!file) return;
    const reader = new FileReader();
    reader.onload = (ev) => setPhoto(ev.target?.result as string);
    reader.readAsDataURL(file);
    e.target.value = "";
  };

  const openAdd = (shelf: ShelfKey) => {
    setForm({ name: "", qty: "", emoji: "🫙", status: "ok", shelf });
    setModal({ mode: "add", targetShelf: shelf });
  };

  const openItemAction = (item: FridgeItem) => {
    setModal({ mode: "item-action", item });
  };

  const saveAdd = () => {
    if (!form.name.trim()) return;
    const newItem: FridgeItem = { id: nextId.current++, name: form.name.trim(), qty: form.qty.trim() || "—", emoji: form.emoji, status: form.status, shelf: form.shelf };
    const updated = [...items, newItem];
    setItems(updated);
    setModal(null);
  };

  const deleteItem = (id: number) => {
    setItems((prev) => prev.filter((i) => i.id !== id));
    setModal(null);
  };

  const moveItem = (id: number, shelf: ShelfKey) => {
    setItems((prev) => prev.map((i) => i.id === id ? { ...i, shelf } : i));
    setModal(null);
  };

  const openEdit = (item: FridgeItem) => {
    setForm({ name: item.name, qty: item.qty === "—" ? "" : item.qty, emoji: item.emoji, status: item.status, shelf: item.shelf });
    setModal({ mode: "edit", item });
  };

  const saveEdit = () => {
    if (!modal?.item || !form.name.trim()) return;
    setItems((prev) => prev.map((i) => i.id === modal.item!.id ? { ...i, name: form.name.trim(), qty: form.qty.trim() || "—", emoji: form.emoji, status: form.status, shelf: form.shelf } : i));
    setModal(null);
  };

  const okCount = items.filter((i) => i.status === "ok").length;
  const lowCount = items.filter((i) => i.status === "low").length;
  const outCount = items.filter((i) => i.status === "out").length;

  return (
    <>
      <style>{STYLES}</style>
      <input ref={fileRef} type="file" accept="image/*" capture="environment" style={{ display: "none" }} onChange={handlePhoto} />

      <div className="fp-wrap">
        {/* Header */}
        <div className="fp-topbar">
          <div className="fp-title-block">
            <div className="fp-eyebrow">My Kitchen</div>
            <div className="fp-title">My <em>fridge</em></div>
          </div>
          <button className="fp-cam-btn" onClick={() => fileRef.current?.click()}>
            📷<span>{photo ? "retake" : "snap"}</span>
          </button>
        </div>

        {/* Summary */}
        <div className="fp-summary">
          <div className="fp-summary-card">
            <div className="fp-summary-val">{items.length}</div>
            <div className="fp-summary-lbl">Items</div>
          </div>
          <div className={`fp-summary-card${lowCount > 0 ? " warn" : ""}`}>
            <div className="fp-summary-val">{lowCount}</div>
            <div className="fp-summary-lbl">Running low</div>
          </div>
          <div className={`fp-summary-card${outCount > 0 ? " danger" : ""}`}>
            <div className="fp-summary-val">{outCount}</div>
            <div className="fp-summary-lbl">Out of stock</div>
          </div>
        </div>

        {/* Fridge visual */}
        <div className="fp-fridge">
          {photo && <div className="fp-fridge-photo" style={{ backgroundImage: `url(${photo})` }} />}
          <div className="fp-shelves">
            {SHELF_ORDER.map((shelfKey, idx) => {
              const shelfItems = items.filter((i) => i.shelf === shelfKey);
              return (
                <div key={shelfKey} className={`fp-shelf${shelfKey === "crisper" ? " fp-crisper" : ""}`}>
                  {idx > 0 && shelfKey !== "crisper" && <div className="fp-shelf-divider" />}
                  {shelfKey === "crisper" && <div className="fp-crisper-divider" />}
                  <div className="fp-shelf-header">
                    <span className="fp-shelf-label">{SHELF_LABELS[shelfKey]}</span>
                    <button className="fp-shelf-add" onClick={() => openAdd(shelfKey)}>+</button>
                  </div>
                  <div className="fp-shelf-items">
                    {shelfItems.map((item) => (
                      <button key={item.id} className={`fp-item status-${item.status}`} onClick={() => openItemAction(item)}>
                        <span className="fp-item-emoji">{item.emoji}</span>
                        <span className="fp-item-info">
                          <span className="fp-item-name">{item.name}</span>
                          <span className="fp-item-qty">{item.qty}</span>
                        </span>
                        <span className={`fp-item-dot ${item.status}`} />
                      </button>
                    ))}
                    {shelfItems.length === 0 && (
                      <span style={{ fontSize: 10, color: "rgba(30,60,80,0.3)", fontStyle: "italic", alignSelf: "center", paddingLeft: 4 }}>empty</span>
                    )}
                  </div>
                </div>
              );
            })}
          </div>
        </div>

        {/* Modals */}
        {modal && (
          <div className="fp-modal-bg" onClick={(e) => { if (e.target === e.currentTarget) setModal(null); }}>
            <div className="fp-modal">
              <div className="fp-modal-handle" />

              {(modal.mode === "add" || modal.mode === "edit") && (
                <>
                  <div className="fp-modal-title">{modal.mode === "add" ? `Add to ${SHELF_LABELS[modal.targetShelf!]}` : "Edit item"}</div>

                  <div>
                    <div className="fp-modal-label">Item name</div>
                    <input className="fp-modal-input" placeholder="e.g. Curd, Moong dal…" value={form.name} onChange={(e) => setForm((f) => ({ ...f, name: e.target.value }))} autoFocus />
                  </div>

                  <div>
                    <div className="fp-modal-label">Quantity</div>
                    <input className="fp-modal-input" placeholder="e.g. 500g, 2 pcs, 1L" value={form.qty} onChange={(e) => setForm((f) => ({ ...f, qty: e.target.value }))} />
                  </div>

                  <div>
                    <div className="fp-modal-label">Icon</div>
                    <div className="fp-emoji-grid">
                      {EMOJI_OPTIONS.map((em) => (
                        <button key={em} className={`fp-emoji-btn${form.emoji === em ? " selected" : ""}`} onClick={() => setForm((f) => ({ ...f, emoji: em }))}>{em}</button>
                      ))}
                    </div>
                  </div>

                  <div>
                    <div className="fp-modal-label">Status</div>
                    <div className="fp-status-row">
                      {(["ok", "low", "out"] as const).map((s) => (
                        <button key={s} className={`fp-status-chip ${s}${form.status === s ? " selected" : ""}`} onClick={() => setForm((f) => ({ ...f, status: s }))}>
                          {s === "ok" ? "✓ OK" : s === "low" ? "⚠ Low" : "✕ Out"}
                        </button>
                      ))}
                    </div>
                  </div>

                  {modal.mode === "edit" && (
                    <div>
                      <div className="fp-modal-label">Move to shelf</div>
                      <div className="fp-shelf-select">
                        {SHELF_ORDER.map((sk) => (
                          <button key={sk} className={`fp-shelf-chip${form.shelf === sk ? " selected" : ""}`} onClick={() => setForm((f) => ({ ...f, shelf: sk }))}>
                            {SHELF_LABELS[sk]}
                          </button>
                        ))}
                      </div>
                    </div>
                  )}

                  <div className="fp-modal-actions">
                    <button className="fp-modal-cancel" onClick={() => setModal(null)}>Cancel</button>
                    {modal.mode === "edit" && modal.item && (
                      <button className="fp-modal-delete" onClick={() => deleteItem(modal.item!.id)}>🗑</button>
                    )}
                    <button className="fp-modal-save" disabled={!form.name.trim()} onClick={modal.mode === "add" ? saveAdd : saveEdit}>
                      {modal.mode === "add" ? "Add to fridge" : "Save changes"}
                    </button>
                  </div>
                </>
              )}

              {modal.mode === "item-action" && modal.item && (
                <>
                  <div className="fp-modal-title">Item options</div>
                  <div className="fp-action-item-preview">
                    <span className="fp-action-item-emoji">{modal.item.emoji}</span>
                    <div>
                      <div className="fp-action-item-name">{modal.item.name}</div>
                      <div className="fp-action-item-qty">{modal.item.qty} · {SHELF_LABELS[modal.item.shelf]}</div>
                    </div>
                  </div>
                  <div className="fp-action-btns">
                    <button className="fp-action-btn" onClick={() => openEdit(modal.item!)}>✏️ Edit name, quantity or status</button>
                    <button className="fp-action-btn" onClick={() => setModal({ mode: "move-shelf", item: modal.item })}>📦 Move to a different shelf</button>
                    <button className="fp-action-btn danger" onClick={() => deleteItem(modal.item!.id)}>🗑 Remove from fridge</button>
                  </div>
                  <button className="fp-modal-cancel" style={{ marginTop: 0 }} onClick={() => setModal(null)}>Close</button>
                </>
              )}

              {modal.mode === "move-shelf" && modal.item && (
                <>
                  <div className="fp-modal-title">Move to shelf</div>
                  <div className="fp-shelf-select">
                    {SHELF_ORDER.map((sk) => (
                      <button key={sk} className={`fp-shelf-chip${modal.item!.shelf === sk ? " selected" : ""}`} onClick={() => moveItem(modal.item!.id, sk)}>
                        {sk === modal.item!.shelf ? "📍 " : ""}{SHELF_LABELS[sk]}
                      </button>
                    ))}
                  </div>
                  <button className="fp-modal-cancel" onClick={() => setModal(null)}>Cancel</button>
                </>
              )}
            </div>
          </div>
        )}
      </div>
    </>
  );
}
