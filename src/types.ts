export interface NavItem {
  key: string;
  label: string;
  icon: string;
}

export interface MenuItem {
  key: string;
  text: string;
  number: string;
}

export interface HomeStat {
  title: string;
  value: string;
  unit: string;
}

export interface Meal {
  slot: string;
  name: string;
  detail: string;
  kcal: number | null;
  protein: string;
}

export interface WeekDay {
  id: number;
  day: string;
  date: number;
  title: string;
  summary: string;
  meals: string[];
}

export interface Recipe {
  id: number;
  name: string;
  meta: string;
  icon: string;
}

export interface InventoryItem {
  id: number;
  name: string;
  qty: string;
  status: "ok" | "low" | "out";
}

export interface GroceryItem {
  id: number;
  text: string;
  qty: string;
  done: boolean;
}

export interface UserProfile {
  name: string;
  age: string;
  gender: string;
  diet: string;
  conditions: string[];
  activityLevel: string;
  goals: string[];
  fastingPractice: string;
  allergies: string[];
  sleepHours: string;
  waterLitres: string;
  mealsPerDay: string;
}
