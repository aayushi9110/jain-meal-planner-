import { useState, useRef, useEffect, useMemo } from "react";

interface RecipeIngredient {
  name: string;
  qty: string;
  optional?: boolean;
}

interface FridgeRecipe {
  id: number;
  name: string;
  emoji: string;
  time: string;
  diet: string;
  difficulty: "Easy" | "Medium" | "Hard";
  servings: number;
  description: string;
  ingredients: RecipeIngredient[];
  steps: string[];
  tags: string[];
}

const RECIPE_DB: FridgeRecipe[] = [
  {
    id: 101, name: "Moong Dal Khichdi", emoji: "🍲", time: "30 min", diet: "Jain · Satvic",
    difficulty: "Easy", servings: 2,
    description: "A comforting one-pot meal of rice and moong dal, lightly spiced and finished with ghee. A staple in Jain homes.",
    ingredients: [
      { name: "Moong dal", qty: "½ cup" }, { name: "Rice", qty: "½ cup" },
      { name: "Ghee", qty: "1 tbsp" }, { name: "Cumin seeds", qty: "½ tsp" },
      { name: "Turmeric", qty: "¼ tsp" }, { name: "Salt", qty: "to taste" },
      { name: "Lemon", qty: "½", optional: true },
    ],
    steps: ["Rinse moong dal and rice separately, soak for 20 min.", "Heat ghee in pressure cooker, add cumin seeds.", "Add dal, rice, turmeric and 3 cups water.", "Pressure cook for 3 whistles. Rest 10 min.", "Adjust consistency, season with salt and a squeeze of lemon."],
    tags: ["one-pot", "high-protein", "comfort"],
  },
  {
    id: 102, name: "Bottle Gourd Sabzi", emoji: "🥒", time: "20 min", diet: "Jain · Satvic",
    difficulty: "Easy", servings: 2,
    description: "A light, cooling sabzi made with lauki (bottle gourd), perfect for summer and Jain dietary practices.",
    ingredients: [
      { name: "Bottle gourd", qty: "1 medium" }, { name: "Ghee", qty: "1 tsp" },
      { name: "Cumin seeds", qty: "½ tsp" }, { name: "Turmeric", qty: "¼ tsp" },
      { name: "Curd", qty: "2 tbsp", optional: true }, { name: "Lemon", qty: "¼", optional: true },
    ],
    steps: ["Peel and cube the bottle gourd.", "Heat ghee, add cumin seeds until they splutter.", "Add bottle gourd and turmeric, mix well.", "Cover and cook on low heat 12–15 min until soft.", "Finish with curd or a squeeze of lemon."],
    tags: ["pitta-cooling", "light", "summer"],
  },
  {
    id: 103, name: "Peanut Poha", emoji: "🍛", time: "15 min", diet: "Satvic · Vegan",
    difficulty: "Easy", servings: 2,
    description: "Flattened rice stir-fried with roasted peanuts and a light tempering — a classic Maharashtrian breakfast.",
    ingredients: [
      { name: "Poha", qty: "1 cup" }, { name: "Peanuts", qty: "3 tbsp" },
      { name: "Lemon", qty: "½" }, { name: "Turmeric", qty: "¼ tsp" },
      { name: "Cumin seeds", qty: "½ tsp" }, { name: "Oil", qty: "1 tsp" },
    ],
    steps: ["Rinse poha in water, drain and set aside for 5 min.", "Dry roast peanuts until golden, set aside.", "Heat oil, add cumin seeds.", "Add turmeric, then poha and mix gently.", "Top with peanuts and lemon juice before serving."],
    tags: ["breakfast", "quick", "high-protein"],
  },
  {
    id: 104, name: "Curd Rice", emoji: "🍚", time: "10 min", diet: "Satvic · Vegetarian",
    difficulty: "Easy", servings: 2,
    description: "Cooked rice mixed with fresh curd and a simple mustard tempering. Cooling, probiotic-rich and deeply soothing.",
    ingredients: [
      { name: "Curd", qty: "1 cup" }, { name: "Rice", qty: "1 cup cooked" },
      { name: "Lemon", qty: "¼", optional: true }, { name: "Cumin seeds", qty: "¼ tsp" },
      { name: "Ghee", qty: "½ tsp" }, { name: "Salt", qty: "to taste" },
    ],
    steps: ["Beat curd until smooth. Mix with slightly warm cooked rice.", "Heat ghee, add cumin seeds until they splutter.", "Pour tempering over curd-rice, mix gently.", "Season with salt and optionally a squeeze of lemon.", "Serve immediately or chilled."],
    tags: ["probiotic", "cooling", "quick"],
  },
  {
    id: 105, name: "Moong Dal Soup", emoji: "🥣", time: "25 min", diet: "Jain · Satvic",
    difficulty: "Easy", servings: 2,
    description: "A light, protein-rich golden soup made from yellow moong dal, turmeric and cumin. Ideal for evenings.",
    ingredients: [
      { name: "Moong dal", qty: "½ cup" }, { name: "Turmeric", qty: "¼ tsp" },
      { name: "Cumin seeds", qty: "½ tsp" }, { name: "Ghee", qty: "1 tsp" },
      { name: "Lemon", qty: "½" }, { name: "Salt", qty: "to taste" },
    ],
    steps: ["Boil moong dal with turmeric and 3 cups water until very soft.", "Blend or mash to a smooth soup consistency.", "Heat ghee in a small pan, add cumin seeds until golden.", "Pour tempering into soup. Simmer 2 min.", "Squeeze lemon, season with salt and serve hot."],
    tags: ["high-protein", "evening", "light"],
  },
  {
    id: 106, name: "Lauki Raita", emoji: "🥗", time: "15 min", diet: "Satvic · Vegetarian",
    difficulty: "Easy", servings: 2,
    description: "Grated bottle gourd folded into thick whisked curd with a light cumin tempering. Cooling and digestive.",
    ingredients: [
      { name: "Bottle gourd", qty: "½ small" }, { name: "Curd", qty: "1 cup" },
      { name: "Cumin seeds", qty: "¼ tsp" }, { name: "Salt", qty: "to taste" },
      { name: "Lemon", qty: "¼", optional: true },
    ],
    steps: ["Grate bottle gourd and squeeze out excess moisture.", "Whisk curd until smooth.", "Dry roast cumin seeds and crush lightly.", "Mix gourd into curd, add cumin and salt.", "Chill for 10 min before serving."],
    tags: ["probiotic", "cooling", "side"],
  },
  {
    id: 107, name: "Peanut Lemon Salad", emoji: "🥜", time: "10 min", diet: "Jain · Vegan",
    difficulty: "Easy", servings: 1,
    description: "A quick no-cook salad of roasted peanuts, lemon juice and fresh herbs. High protein and refreshing.",
    ingredients: [
      { name: "Peanuts", qty: "½ cup roasted" }, { name: "Lemon", qty: "1" },
      { name: "Coriander", qty: "handful", optional: true }, { name: "Salt", qty: "to taste" },
    ],
    steps: ["Dry roast peanuts if not already roasted.", "Squeeze lemon juice over peanuts.", "Toss with chopped coriander if available.", "Season with salt and serve immediately."],
    tags: ["no-cook", "quick", "high-protein"],
  },
  {
    id: 108, name: "Dal Tadka", emoji: "🫕", time: "35 min", diet: "Jain · Satvic",
    difficulty: "Medium", servings: 3,
    description: "Classic yellow dal tempered with ghee, cumin, and dried red chilli. Hearty and nourishing.",
    ingredients: [
      { name: "Moong dal", qty: "¾ cup" }, { name: "Ghee", qty: "2 tbsp" },
      { name: "Cumin seeds", qty: "1 tsp" }, { name: "Turmeric", qty: "½ tsp" },
      { name: "Lemon", qty: "½" }, { name: "Coriander", qty: "handful", optional: true },
    ],
    steps: ["Cook moong dal with turmeric and water until very soft.", "Mash dal to desired consistency.", "Heat ghee in a pan, add cumin seeds.", "Pour sizzling tadka over dal.", "Stir in lemon juice, garnish with coriander."],
    tags: ["comfort", "high-protein", "dinner"],
  },
  {
    id: 109, name: "Bottle Gourd Kadhi", emoji: "🍜", time: "30 min", diet: "Satvic · Vegetarian",
    difficulty: "Medium", servings: 3,
    description: "Bottle gourd pieces simmered in a tangy curd-besan kadhi. A comforting Rajasthani-inspired dish.",
    ingredients: [
      { name: "Curd", qty: "1 cup" }, { name: "Bottle gourd", qty: "½ medium" },
      { name: "Besan", qty: "2 tbsp" }, { name: "Cumin seeds", qty: "½ tsp" },
      { name: "Turmeric", qty: "¼ tsp" }, { name: "Ghee", qty: "1 tsp" },
    ],
    steps: ["Whisk curd, besan, turmeric with 2 cups water.", "Cube bottle gourd into small pieces.", "Heat ghee, add cumin, then pour in curd mixture.", "Add bottle gourd and simmer 20 min stirring often.", "Cook until kadhi thickens and gourd is tender."],
    tags: ["probiotic", "comfort", "lunch"],
  },
  {
    id: 110, name: "Satvic Green Smoothie", emoji: "🥤", time: "5 min", diet: "Satvic · Vegan",
    difficulty: "Easy", servings: 1,
    description: "A revitalising morning blend of greens, lemon and a touch of fruit — pure satvic energy.",
    ingredients: [
      { name: "Lemon", qty: "½" }, { name: "Spinach", qty: "handful", optional: true },
      { name: "Apple", qty: "½", optional: true }, { name: "Ginger", qty: "small piece", optional: true },
      { name: "Water", qty: "1 cup" },
    ],
    steps: ["Add all ingredients to a blender.", "Blend on high for 60 seconds until smooth.", "Strain if preferred, or drink as is.", "Consume immediately for maximum nutrition."],
    tags: ["morning", "detox", "quick"],
  },
  {
    id: 111, name: "Moong Sprout Chaat", emoji: "🫘", time: "15 min", diet: "Jain · Satvic",
    difficulty: "Easy", servings: 2,
    description: "Sprouted moong tossed with lemon, spices and crunchy peanuts — a nutritious Jain snack.",
    ingredients: [
      { name: "Moong dal", qty: "½ cup sprouted" }, { name: "Peanuts", qty: "2 tbsp" },
      { name: "Lemon", qty: "1" }, { name: "Cumin seeds", qty: "¼ tsp" },
      { name: "Coriander", qty: "handful", optional: true },
    ],
    steps: ["Sprout moong dal overnight by soaking and draining.", "Dry roast peanuts, crush lightly.", "Mix sprouted moong with peanuts.", "Squeeze lemon, add cumin and salt.", "Toss well and garnish with coriander."],
    tags: ["snack", "high-protein", "no-cook"],
  },
  {
    id: 112, name: "Curd Kadhi", emoji: "🍲", time: "25 min", diet: "Satvic · Vegetarian",
    difficulty: "Medium", servings: 3,
    description: "A classic tangy Gujarati kadhi made from curd and besan — silky, warming and packed with probiotics.",
    ingredients: [
      { name: "Curd", qty: "1½ cups" }, { name: "Besan", qty: "2 tbsp" },
      { name: "Ghee", qty: "1 tsp" }, { name: "Cumin seeds", qty: "½ tsp" },
      { name: "Turmeric", qty: "¼ tsp" }, { name: "Sugar", qty: "1 tsp", optional: true },
    ],
    steps: ["Whisk curd, besan, turmeric with 2 cups water until smooth.", "Heat ghee, add cumin seeds.", "Pour curd mixture in, bring to a gentle boil.", "Simmer on low heat 15 min, stirring constantly.", "Adjust salt and sweetness, serve hot with rice."],
    tags: ["probiotic", "comfort", "gujarati"],
  },
  {
    id: 113, name: "Lauki Halwa", emoji: "🍮", time: "40 min", diet: "Satvic · Vegetarian",
    difficulty: "Medium", servings: 4,
    description: "A naturally sweet dessert made from grated bottle gourd slow-cooked in milk with ghee and cardamom.",
    ingredients: [
      { name: "Bottle gourd", qty: "1 medium grated" }, { name: "Milk", qty: "1 cup" },
      { name: "Ghee", qty: "2 tbsp" }, { name: "Sugar", qty: "4 tbsp" },
      { name: "Cardamom", qty: "2 pods" },
    ],
    steps: ["Grate bottle gourd and squeeze out water.", "Heat ghee in a heavy pan, sauté gourd 10 min.", "Add milk and cook on medium until absorbed.", "Add sugar and cardamom, cook 10 more min.", "Serve warm garnished with nuts if available."],
    tags: ["dessert", "festive", "sweet"],
  },
  {
    id: 114, name: "Peanut Curd Dip", emoji: "🫙", time: "5 min", diet: "Satvic · Vegetarian",
    difficulty: "Easy", servings: 2,
    description: "Roasted peanuts blended into thick curd with lemon and cumin — a creamy dip or spread.",
    ingredients: [
      { name: "Peanuts", qty: "¼ cup roasted" }, { name: "Curd", qty: "½ cup" },
      { name: "Lemon", qty: "¼" }, { name: "Cumin seeds", qty: "¼ tsp" },
      { name: "Salt", qty: "to taste" },
    ],
    steps: ["Grind peanuts to a coarse powder.", "Whisk curd until smooth.", "Mix ground peanuts into curd.", "Add lemon juice, roasted cumin and salt.", "Serve as dip with roti or as a side."],
    tags: ["dip", "quick", "high-protein"],
  },
  {
    id: 115, name: "Moong Dal Chilla", emoji: "🥞", time: "20 min", diet: "Jain · Satvic",
    difficulty: "Easy", servings: 2,
    description: "Savoury protein-packed crepes made from soaked moong dal batter — crispy outside, soft inside.",
    ingredients: [
      { name: "Moong dal", qty: "1 cup soaked" }, { name: "Turmeric", qty: "¼ tsp" },
      { name: "Cumin seeds", qty: "½ tsp" }, { name: "Salt", qty: "to taste" },
      { name: "Oil", qty: "1 tsp" }, { name: "Curd", qty: "to serve", optional: true },
    ],
    steps: ["Soak moong dal 4 hours, grind to smooth batter.", "Add turmeric, cumin, salt. Batter should be pourable.", "Heat a pan, grease lightly with oil.", "Pour ladleful of batter, spread into thin circle.", "Cook 2 min each side until golden. Serve with curd."],
    tags: ["breakfast", "high-protein", "gluten-free"],
  },
];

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
  .fp-wrap { display: flex; flex-direction: column; gap: 12px; padding-bottom: 32px; }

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

  /* ── Recipe suggestions ── */
  .fp-recipes-header {
    display: flex; align-items: center; justify-content: space-between;
  }
  .fp-recipes-title {
    font-size: 15px; font-weight: 800; color: var(--ink);
  }
  .fp-recipes-count {
    font-size: 11px; font-weight: 600; color: var(--ink-soft);
  }

  .fp-filter-row {
    display: flex; gap: 6px; overflow-x: auto; padding-bottom: 2px;
  }
  .fp-filter-row::-webkit-scrollbar { display: none; }
  .fp-filter-chip {
    padding: 5px 12px; border-radius: 20px; white-space: nowrap;
    border: 1.5px solid var(--line); background: var(--ivory);
    font-size: 11px; font-weight: 600; color: var(--ink-soft); cursor: pointer;
    transition: all 0.15s; flex-shrink: 0;
  }
  .fp-filter-chip.active {
    background: var(--ink); border-color: var(--ink); color: white;
  }

  .fp-recipe-list { display: flex; flex-direction: column; gap: 8px; }

  .fp-recipe-card {
    background: var(--ivory); border-radius: 14px;
    border: 1.5px solid var(--line);
    padding: 12px 13px; cursor: pointer;
    transition: all 0.18s; text-align: left; width: 100%;
  }
  .fp-recipe-card:active { transform: scale(0.98); }
  .fp-recipe-card.can-make { border-color: #a5d6a7; background: #f6fff6; }
  .fp-recipe-card.almost { border-color: #ffe082; background: #fffdf0; }

  .fp-recipe-card-top {
    display: flex; align-items: flex-start; gap: 10px;
  }
  .fp-recipe-emoji { font-size: 26px; flex-shrink: 0; }
  .fp-recipe-info { flex: 1; min-width: 0; }
  .fp-recipe-name {
    font-size: 14px; font-weight: 800; color: var(--ink); line-height: 1.2;
  }
  .fp-recipe-meta {
    font-size: 11px; color: var(--ink-soft); margin-top: 2px;
  }
  .fp-recipe-badge {
    flex-shrink: 0; padding: 3px 8px; border-radius: 10px;
    font-size: 9px; font-weight: 800; letter-spacing: 0.04em;
    text-transform: uppercase;
  }
  .fp-recipe-badge.can-make { background: #c8e6c9; color: #1b5e20; }
  .fp-recipe-badge.almost { background: #fff9c4; color: #795548; }
  .fp-recipe-badge.partial { background: #ffe0b2; color: #bf360c; }

  .fp-recipe-bar-row {
    display: flex; align-items: center; gap: 8px; margin-top: 8px;
  }
  .fp-recipe-bar-bg {
    flex: 1; height: 5px; border-radius: 3px; background: rgba(0,0,0,0.08);
    overflow: hidden;
  }
  .fp-recipe-bar-fill {
    height: 100%; border-radius: 3px; transition: width 0.3s;
  }
  .fp-recipe-bar-fill.can-make { background: #4caf50; }
  .fp-recipe-bar-fill.almost { background: #ffc107; }
  .fp-recipe-bar-fill.partial { background: var(--saffron); }
  .fp-recipe-bar-label {
    font-size: 10px; font-weight: 700; color: var(--ink-soft); white-space: nowrap;
  }

  .fp-recipe-tags {
    display: flex; gap: 5px; flex-wrap: wrap; margin-top: 7px;
  }
  .fp-tag {
    padding: 2px 7px; border-radius: 8px;
    background: rgba(45,36,24,0.07); font-size: 10px;
    color: var(--ink-soft); font-weight: 600;
  }

  /* Recipe detail modal */
  .fp-recipe-detail { max-height: 80vh; overflow-y: auto; }
  .fp-rd-hero {
    display: flex; gap: 12px; align-items: flex-start;
    padding: 12px 14px; background: var(--ivory);
    border-radius: 13px; border: 1px solid var(--line);
  }
  .fp-rd-emoji { font-size: 38px; flex-shrink: 0; }
  .fp-rd-name { font-size: 17px; font-weight: 800; color: var(--ink); line-height: 1.2; }
  .fp-rd-meta { font-size: 11.5px; color: var(--ink-soft); margin-top: 3px; line-height: 1.5; }
  .fp-rd-desc { font-size: 13px; color: var(--ink-soft); line-height: 1.6; }
  .fp-rd-section-title {
    font-size: 11px; font-weight: 800; letter-spacing: 0.1em;
    text-transform: uppercase; color: var(--saffron); margin-bottom: 6px;
  }
  .fp-rd-ing-list { display: flex; flex-direction: column; gap: 5px; }
  .fp-rd-ing {
    display: flex; align-items: center; justify-content: space-between;
    padding: 8px 11px; border-radius: 10px;
    border: 1px solid var(--line); background: var(--ivory);
    font-size: 13px;
  }
  .fp-rd-ing.have { border-color: #a5d6a7; background: #f6fff6; }
  .fp-rd-ing.missing { border-color: #ffcdd2; background: #fff5f5; }
  .fp-rd-ing.optional { opacity: 0.65; }
  .fp-rd-ing-name { font-weight: 600; color: var(--ink); }
  .fp-rd-ing-right { display: flex; align-items: center; gap: 6px; }
  .fp-rd-ing-qty { font-size: 11px; color: var(--ink-soft); }
  .fp-rd-ing-status { font-size: 12px; }
  .fp-rd-steps { display: flex; flex-direction: column; gap: 8px; }
  .fp-rd-step {
    display: flex; gap: 10px; align-items: flex-start;
  }
  .fp-rd-step-num {
    width: 22px; height: 22px; border-radius: 50%;
    background: var(--saffron); color: white;
    font-size: 11px; font-weight: 800;
    display: grid; place-items: center; flex-shrink: 0; margin-top: 1px;
  }
  .fp-rd-step-text { font-size: 13px; color: var(--ink); line-height: 1.5; padding-top: 2px; }
  .fp-rd-missing-note {
    padding: 10px 13px; border-radius: 11px;
    background: #fff8f0; border: 1px solid #ffe0b2;
    font-size: 12px; color: var(--saffron-deep); line-height: 1.5;
  }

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

type ModalMode = "add" | "item-action" | "move-shelf" | "edit" | "recipe-detail";

interface ModalState {
  mode: ModalMode;
  targetShelf?: ShelfKey;
  item?: FridgeItem;
  recipe?: SuggestedRecipe;
}

interface SuggestedRecipe {
  recipe: FridgeRecipe;
  matchCount: number;
  requiredCount: number;
  matchClass: "can-make" | "almost" | "partial";
  matchPct: number;
  haveIngredients: string[];
  missingIngredients: string[];
}

const FILTER_OPTIONS = ["All", "Can make", "Almost", "Easy", "Quick"] as const;
type FilterOption = (typeof FILTER_OPTIONS)[number];

const PANTRY_STAPLES = [
  "water", "ghee", "oil", "masala", "peanut", "peanuts", "seeds",
  "cumin seeds", "cumin", "mustard seeds", "mustard", "turmeric",
  "salt", "sugar", "cardamom", "cinnamon", "clove", "cloves",
  "black pepper", "pepper", "hing", "asafoetida", "bay leaf",
  "besan", "rice flour", "wheat flour", "atta", "maida",
];

function matchRecipes(fridgeItems: FridgeItem[]): SuggestedRecipe[] {
  const fromFridge = fridgeItems
    .filter((i) => i.status !== "out")
    .map((i) => i.name.toLowerCase().trim());

  const available = [...fromFridge, ...PANTRY_STAPLES];

  const normalize = (s: string) => s.toLowerCase().replace(/[^a-z\s]/g, "").trim();

  const hasItem = (ingName: string): boolean => {
    const ing = normalize(ingName);
    return available.some((a) => {
      const av = normalize(a);
      return av.includes(ing) || ing.includes(av);
    });
  };

  return RECIPE_DB.map((recipe): SuggestedRecipe => {
    const required = recipe.ingredients.filter((i) => !i.optional);
    const have = recipe.ingredients.filter((i) => hasItem(i.name));
    const missing = recipe.ingredients.filter((i) => !i.optional && !hasItem(i.name));
    const matchCount = have.length;
    const requiredCount = required.length;
    const matchPct = Math.round((matchCount / recipe.ingredients.length) * 100);

    let matchClass: "can-make" | "almost" | "partial";
    if (missing.length === 0) matchClass = "can-make";
    else if (missing.length <= 1) matchClass = "almost";
    else matchClass = "partial";

    return {
      recipe,
      matchCount,
      requiredCount,
      matchClass,
      matchPct,
      haveIngredients: have.map((i) => i.name),
      missingIngredients: missing.map((i) => i.name),
    };
  }).sort((a, b) => b.matchPct - a.matchPct || a.missingIngredients.length - b.missingIngredients.length);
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

  const [recipeFilter, setRecipeFilter] = useState<FilterOption>("All");

  const suggestedRecipes = useMemo(() => matchRecipes(items), [items]);

  const filteredRecipes = useMemo(() => {
    return suggestedRecipes.filter((sr) => {
      if (recipeFilter === "Can make") return sr.matchClass === "can-make";
      if (recipeFilter === "Almost") return sr.matchClass === "almost";
      if (recipeFilter === "Easy") return sr.recipe.difficulty === "Easy";
      if (recipeFilter === "Quick") return parseInt(sr.recipe.time) <= 20;
      return true;
    });
  }, [suggestedRecipes, recipeFilter]);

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

        {/* Recipe suggestions */}
        <div className="fp-recipes-header">
          <div className="fp-recipes-title">🍳 Cook from my fridge</div>
          <div className="fp-recipes-count">{suggestedRecipes.filter(s => s.matchClass === "can-make").length} ready to make</div>
        </div>

        <div className="fp-filter-row">
          {FILTER_OPTIONS.map((f) => (
            <button key={f} className={`fp-filter-chip${recipeFilter === f ? " active" : ""}`} onClick={() => setRecipeFilter(f)}>{f}</button>
          ))}
        </div>

        <div className="fp-recipe-list">
          {filteredRecipes.map((sr) => (
            <button key={sr.recipe.id} className={`fp-recipe-card${sr.matchClass !== "partial" ? ` ${sr.matchClass}` : ""}`} onClick={() => setModal({ mode: "recipe-detail", recipe: sr })}>
              <div className="fp-recipe-card-top">
                <span className="fp-recipe-emoji">{sr.recipe.emoji}</span>
                <span className="fp-recipe-info">
                  <span className="fp-recipe-name">{sr.recipe.name}</span>
                  <span className="fp-recipe-meta">{sr.recipe.time} · {sr.recipe.diet} · {sr.recipe.difficulty}</span>
                </span>
                <span className={`fp-recipe-badge ${sr.matchClass}`}>
                  {sr.matchClass === "can-make" ? "Ready" : sr.matchClass === "almost" ? "Almost" : "Partial"}
                </span>
              </div>
              <div className="fp-recipe-bar-row">
                <div className="fp-recipe-bar-bg">
                  <div className={`fp-recipe-bar-fill ${sr.matchClass}`} style={{ width: `${sr.matchPct}%` }} />
                </div>
                <span className="fp-recipe-bar-label">{sr.matchCount}/{sr.recipe.ingredients.length} ingredients</span>
              </div>
              <div className="fp-recipe-tags">
                {sr.recipe.tags.map((t) => <span key={t} className="fp-tag">{t}</span>)}
              </div>
            </button>
          ))}
          {filteredRecipes.length === 0 && (
            <div style={{ textAlign: "center", padding: "20px 0", fontSize: 13, color: "var(--ink-soft)", fontStyle: "italic" }}>
              No recipes match this filter. Try adding more items to your fridge.
            </div>
          )}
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

              {modal.mode === "recipe-detail" && modal.recipe && (() => {
                const { recipe, haveIngredients, missingIngredients, matchClass } = modal.recipe;
                return (
                  <div className="fp-recipe-detail">
                    <div className="fp-modal-title">{recipe.name}</div>

                    <div className="fp-rd-hero">
                      <span className="fp-rd-emoji">{recipe.emoji}</span>
                      <div>
                        <div className="fp-rd-name">{recipe.name}</div>
                        <div className="fp-rd-meta">
                          ⏱ {recipe.time} &nbsp;·&nbsp; 👤 {recipe.servings} servings<br />
                          🥗 {recipe.diet} &nbsp;·&nbsp; {recipe.difficulty}
                        </div>
                      </div>
                    </div>

                    <div className="fp-rd-desc">{recipe.description}</div>

                    {missingIngredients.length > 0 && (
                      <div className="fp-rd-missing-note">
                        🛒 You're missing: <strong>{missingIngredients.join(", ")}</strong>. Add them to your grocery list before cooking.
                      </div>
                    )}

                    <div>
                      <div className="fp-rd-section-title">Ingredients</div>
                      <div className="fp-rd-ing-list">
                        {recipe.ingredients.map((ing) => {
                          const have = haveIngredients.includes(ing.name);
                          const missing = !have && !ing.optional;
                          return (
                            <div key={ing.name} className={`fp-rd-ing${have ? " have" : missing ? " missing" : ""}${ing.optional ? " optional" : ""}`}>
                              <span className="fp-rd-ing-name">{ing.name}{ing.optional ? " (optional)" : ""}</span>
                              <span className="fp-rd-ing-right">
                                <span className="fp-rd-ing-qty">{ing.qty}</span>
                                <span className="fp-rd-ing-status">{have ? "✅" : missing ? "❌" : "—"}</span>
                              </span>
                            </div>
                          );
                        })}
                      </div>
                    </div>

                    <div>
                      <div className="fp-rd-section-title">Steps</div>
                      <div className="fp-rd-steps">
                        {recipe.steps.map((step, i) => (
                          <div key={i} className="fp-rd-step">
                            <span className="fp-rd-step-num">{i + 1}</span>
                            <span className="fp-rd-step-text">{step}</span>
                          </div>
                        ))}
                      </div>
                    </div>

                    <button className="fp-modal-cancel" onClick={() => setModal(null)}>Close</button>
                  </div>
                );
              })()}
            </div>
          </div>
        )}
      </div>
    </>
  );
}
