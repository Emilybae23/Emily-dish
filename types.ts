
export type FoodCategory = 'All' | 'Rice' | 'Swallow' | 'Grill' | 'Snack' | 'Soup' | 'Drink';

export interface FoodItem {
  id: string;
  name: string;
  category: FoodCategory;
  emoji: string;
  description: string;
  funFact: string;
  color: string;
  imageUrl: string;
}

export interface ThemeContextType {
  darkMode: boolean;
  toggleDarkMode: () => void;
}
