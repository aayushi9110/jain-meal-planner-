import type { NavItem, MenuItem, HomeStat, Meal, WeekDay, Recipe, InventoryItem, GroceryItem } from "../types";

export const navItems: NavItem[] = [
  { key: "home", label: "Home", icon: "H" },
  { key: "calendar", label: "Calendar", icon: "C" },
  { key: "recipes", label: "Recipes", icon: "R" },
  { key: "fridge", label: "Fridge", icon: "F" },
  { key: "grocery", label: "Grocery", icon: "G" },
  { key: "profile", label: "Profile", icon: "P" },
];

export const menuItems: MenuItem[] = [
  { key: "home", text: "Home", number: "01" },
  { key: "fridge", text: "In My Refrigerator", number: "02" },
  { key: "calendar", text: "Weekly Calendar", number: "03" },
  { key: "recipes", text: "Jain Recipes", number: "04" },
  { key: "profile", text: "My Profile", number: "05" },
  { key: "grocery", text: "Grocery List", number: "06" },
];

export const homeStats: HomeStat[] = [
  { title: "Satvic streak", value: "12", unit: "days" },
  { title: "Recipes tried", value: "23", unit: "month" },
  { title: "Protein today", value: "38", unit: "g" },
  { title: "Calories", value: "1420", unit: "kcal" },
];

export const meals: Meal[] = [
  { slot: "Morning", name: "Poha with peanuts", detail: "8:30 am", kcal: 280, protein: "9g" },
  { slot: "Lunch", name: "Khichdi and ghee", detail: "1:15 pm", kcal: 540, protein: "16g" },
  { slot: "Evening", name: "Moong dal soup", detail: "5:00 pm", kcal: 180, protein: "13g" },
  { slot: "Dinner", name: "Dinner pending", detail: "Before sunset", kcal: null, protein: "add 22g" },
];

export const weekPlan: WeekDay[] = [
  {
    id: 1,
    day: "Mon",
    date: 20,
    title: "Monday, April 20",
    summary: "3 meals planned",
    meals: ["Thepla and curd", "Dal-bhaat", "Makhana", "Tap to plan dinner"],
  },
  {
    id: 2,
    day: "Tue",
    date: 21,
    title: "Tuesday, April 21",
    summary: "3 meals planned",
    meals: ["Upma", "Kadhi-rice", "Moong chaat", "Tap to plan dinner"],
  },
  {
    id: 3,
    day: "Wed",
    date: 22,
    title: "Wednesday, April 22",
    summary: "Today",
    meals: ["Poha with peanuts", "Khichdi", "Moong dal soup", "Tap to plan dinner"],
  },
];

export const recipes: Recipe[] = [
  { id: 1, name: "Cooling Lauki Soup", meta: "25 min | Pitta balancing", icon: "LS" },
  { id: 2, name: "Satvic Khichdi Bowl", meta: "30 min | High protein", icon: "KB" },
  { id: 3, name: "Coconut Moong Curry", meta: "35 min | Summer friendly", icon: "MC" },
];

export const inventory: InventoryItem[] = [
  { id: 1, name: "Moong dal", qty: "700g", status: "ok" },
  { id: 2, name: "Peanuts", qty: "200g", status: "low" },
  { id: 3, name: "Paneer", qty: "0", status: "out" },
  { id: 4, name: "Bottle gourd", qty: "2 pcs", status: "ok" },
];

export const groceryItems: GroceryItem[] = [
  { id: 1, text: "Moong dal", qty: "1 kg", done: false },
  { id: 2, text: "Peanuts", qty: "500 g", done: true },
  { id: 3, text: "Cow ghee", qty: "1 jar", done: false },
  { id: 4, text: "Lauki", qty: "3 pcs", done: false },
];
