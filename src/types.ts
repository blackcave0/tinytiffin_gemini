export interface AvatarConfig {
  hair: string;     // 'spiky' | 'curly' | 'ponytail' | 'cap'
  glasses: string;  // 'none' | 'round' | 'cool'
  shirt: string;    // 'orange' | 'blue' | 'green' | 'yellow'
  bag: string;      // 'rocket' | 'unicorn' | 'backpack' | 'dino'
}

export interface ChildProfile {
  id: string;
  name: string;
  age: number;
  school: string;
  grade: string;
  allergies: string[];
  preferences: string[];
  avatar: AvatarConfig;
  badges: string[]; // unlocked badge IDs
  points: number;
}

export interface Mascot {
  id: string;
  name: string;
  icon: string;
  emoji: string;
  color: string;
  bgColor: string;
  quote: string;
  foodType: string;
  specialty: string;
}

export interface FoodItem {
  id: string;
  name: string;
  emoji: string;
  category: "fruit" | "vegetable" | "protein" | "grain";
  carbs: number; // grams
  protein: number; // grams
  vitamins: string[];
  calories: number;
  funFact: string;
}

export interface MenuItem {
  day: string;
  main: string;
  sub: string;
  nutrition: {
    calories: number;
    protein: number; // in grams
    vitamins: string[];
  };
  funTip: string;
}

export interface ParentSettings {
  subscriptionPaused: boolean;
  pauseStartDate?: string;
  pauseEndDate?: string;
  deliveryStatus: "Dispatched" | "Out for Delivery" | "Delivered" | "Pending" | "Paused";
  lastPaymentDate: string;
  lastPaymentAmount: string;
  referralCode: string;
  referredFriendsCount: number;
}
