import { FoodItem, Mascot, MenuItem } from "./types";

export const FOOD_ITEMS: FoodItem[] = [
  // Fruits
  {
    id: "f_apple",
    name: "Apple Slices",
    emoji: "🍎",
    category: "fruit",
    carbs: 14,
    protein: 0.3,
    vitamins: ["Vitamin C", "Dietary Fiber"],
    calories: 52,
    funFact: "Apples float in water because 25% of their volume is actually air! 🍎🎈"
  },
  {
    id: "f_banana",
    name: "Banana Smiles",
    emoji: "🍌",
    category: "fruit",
    carbs: 23,
    protein: 1.1,
    vitamins: ["Potassium", "Vitamin B6"],
    calories: 89,
    funFact: "Bananas are curved because they grow towards the sun! This is called negative geotropism! 🍌🌞"
  },
  {
    id: "f_strawberry",
    name: "Strawberries",
    emoji: "🍓",
    category: "fruit",
    carbs: 8,
    protein: 0.7,
    vitamins: ["Vitamin C", "Folate"],
    calories: 32,
    funFact: "Strawberries are the only fruit that wear their seeds on the outside—about 200 of them! 🍓✨"
  },
  {
    id: "f_mango",
    name: "Mango Cubes",
    emoji: "🥭",
    category: "fruit",
    carbs: 15,
    protein: 0.8,
    vitamins: ["Vitamin A", "Vitamin C"],
    calories: 60,
    funFact: "Mango is known as the King of Fruits! More fresh mangoes are eaten every day than any other fruit! 🥭👑"
  },

  // Vegetables
  {
    id: "v_carrots",
    name: "Carrot Sticks",
    emoji: "🥕",
    category: "vegetable",
    carbs: 10,
    protein: 0.9,
    vitamins: ["Beta-Carotene", "Vitamin A"],
    calories: 41,
    funFact: "Super power! Eating beta-carotene in carrots actually helps you see in the dark better! 🥕🕵️‍♂️"
  },
  {
    id: "v_broccoli",
    name: "Broccoli Trees",
    emoji: "🥦",
    category: "vegetable",
    carbs: 7,
    protein: 2.8,
    vitamins: ["Vitamin K", "Vitamin C"],
    calories: 34,
    funFact: "Broccoli is shaped like tiny magical trees. It contains as much calcium as a whole glass of milk! 🥦🥛"
  },
  {
    id: "v_cucumber",
    name: "Cucumber Wheels",
    emoji: "🥒",
    category: "vegetable",
    carbs: 3.6,
    protein: 0.7,
    vitamins: ["Vitamin K", "Potassium"],
    calories: 15,
    funFact: "Super cool! Cucumbers are 95% water! Eating them is like taking a delicious crunchy drink! 🥒💧"
  },
  {
    id: "v_corn",
    name: "Sweet Corn",
    emoji: "🌽",
    category: "vegetable",
    carbs: 19,
    protein: 3.2,
    vitamins: ["Lutein", "B Vitamins"],
    calories: 86,
    funFact: "Every single row of corn on an ear always has an even number of rows—usually 16! 🌽🎯"
  },

  // Proteins
  {
    id: "p_paneer",
    name: "Paneer Cubes",
    emoji: "🧀",
    category: "protein",
    carbs: 1.2,
    protein: 18,
    vitamins: ["Calcium", "Vitamin B12"],
    calories: 265,
    funFact: "Calcium in soft paneer cubes builds super strong teeth and bones so you can jump higher! 🧀🏃"
  },
  {
    id: "p_sprouts",
    name: "Sprouts Salad",
    emoji: "🌱",
    category: "protein",
    carbs: 6,
    protein: 3.1,
    vitamins: ["Vitamin C", "Folate", "Fiber"],
    calories: 30,
    funFact: "Sprouts are tiny baby plants emerging from seeds! They are full of magical growing energy! 🌱💪"
  },
  {
    id: "p_chana",
    name: "Roasted Chana",
    emoji: "🥙",
    category: "protein",
    carbs: 27,
    protein: 9,
    vitamins: ["Iron", "Magnesium"],
    calories: 164,
    funFact: "Astronaut snack! Chickpeas are so rich in iron they help oxygen carry energy to your brain! 🥙🚀"
  },

  // Grains
  {
    id: "g_idli",
    name: "Ninja Idli",
    emoji: "🍘",
    category: "grain",
    carbs: 16,
    protein: 2.1,
    vitamins: ["Vitamin B", "Iron"],
    calories: 78,
    funFact: "Steamed, never fried! Idli is fermented, which makes it super friendly and light in your tummy! 🍘💨"
  },
  {
    id: "g_sandwich",
    name: "Whole Wheat Sandwich",
    emoji: "🥪",
    category: "grain",
    carbs: 21,
    protein: 4.5,
    vitamins: ["Zinc", "Fiber"],
    calories: 140,
    funFact: "The sandwich was invented by an English Earl who didn't want to get his hands greasy while playing cards! 🥪🃏"
  },
  {
    id: "g_paratha",
    name: "Methi Paratha",
    emoji: "🫓",
    category: "grain",
    carbs: 24,
    protein: 4.8,
    vitamins: ["Vitamin K", "Iron"],
    calories: 180,
    funFact: "Methi leaves mixed in the dough look like green specks of dinosaur confetti! 🫓🦖"
  },
  {
    id: "g_poha",
    name: "Veggie Poha",
    emoji: "🍚",
    category: "grain",
    carbs: 29,
    protein: 3.5,
    vitamins: ["Iron", "Vitamin B1"],
    calories: 154,
    funFact: "Poha is beaten rice that absorbs spices quickly, making it a cloud of yellow morning magic! 🍚✨"
  }
];

export const MASCOTS: Mascot[] = [
  {
    id: "captain_carrot",
    name: "Captain Carrot",
    emoji: "🥕",
    icon: "🥕",
    color: "text-orange-500",
    bgColor: "bg-orange-100 border-orange-300",
    quote: "My orange visor helps you see in the dark! I lead the vegetable brigade to build up your super eye-sight!",
    foodType: "Crunchy Carrots",
    specialty: "Night Vision Coach"
  },
  {
    id: "super_sandwich",
    name: "Super Sandwich",
    emoji: "🥪",
    icon: "🥪",
    color: "text-amber-600",
    bgColor: "bg-amber-100 border-amber-300",
    quote: "Packed with fiber and grain shields, I give you steady, long-lasting energy to win any playground race!",
    foodType: "Whole Wheat Toasties",
    specialty: "Steady Stamina Star"
  },
  {
    id: "princess_apple",
    name: "Princess Apple",
    emoji: "🍎",
    icon: "🍎",
    color: "text-red-500",
    bgColor: "bg-red-100 border-red-300",
    quote: "Sweet, crunchy and royal! I keep your heart happy and your teeth clean with every royal bite!",
    foodType: "Fresh Red Apples",
    specialty: "Dentistry Advisor"
  },
  {
    id: "ninja_idli",
    name: "Ninja Idli",
    emoji: "🍘",
    icon: "🍘",
    color: "text-teal-600",
    bgColor: "bg-teal-50 border-teal-200",
    quote: "Stealthy as a cloud, light as air! Cooked with gentle steam to keep your tummy happy and quiet in class!",
    foodType: "Soft Steamed Rava Idli",
    specialty: "Tummy Peace Master"
  }
];

export const WEEKLY_MENU: MenuItem[] = [
  {
    day: "Monday",
    main: "Veggie Yellow Poha",
    sub: "Pomegranate Slices",
    nutrition: { calories: 210, protein: 4.5, vitamins: ["Iron", "Vitamin C", "Folate"] },
    funTip: "Pomegranate seeds look like tiny edible rubies! 💎"
  },
  {
    day: "Tuesday",
    main: "Paneer Stuffed Paratha",
    sub: "Creamy Sweet Curd",
    nutrition: { calories: 340, protein: 11.2, vitamins: ["Calcium", "Vitamin B12", "Protein"] },
    funTip: "Paneer gives you strong muscles to climb on the jungle gym! 🧗‍♂️"
  },
  {
    day: "Wednesday",
    main: "Mini Button Idlis",
    sub: "Mild Coconut Chutney",
    nutrition: { calories: 190, protein: 5.1, vitamins: ["Zinc", "Vitamin B", "Probiotics"] },
    funTip: "Did you know that button idlis look like edible coins? 🪙"
  },
  {
    day: "Thursday",
    main: "Vegetable Pulao Pearls",
    sub: "Crispy Roasted Papadum",
    nutrition: { calories: 250, protein: 5.6, vitamins: ["Beta Carotene", "Fiber"] },
    funTip: "Full of peas, carrots and beans acting as playground friends! 🫛"
  },
  {
    day: "Friday",
    main: "Tricolor Cheese Sandwich",
    sub: "Crunchy Cucumber Ribbons",
    nutrition: { calories: 280, protein: 8.4, vitamins: ["Vitamin K", "Vitamins C & E"] },
    funTip: "The sandwich contains fresh greens that keep you fully hydrated! 🥪"
  },
  {
    day: "Saturday",
    main: "Healthy Surprise Roll",
    sub: "Sweet Banana Smileys",
    nutrition: { calories: 260, protein: 7.2, vitamins: ["Potassium", "Energy Spark"] },
    funTip: "Saturday's treat has a secret cute shape. Shhh... 🧸"
  }
];

export const ALL_BADGES = [
  { id: "veggie_hero", name: "🥕 Veggie Hero", desc: "Added 5 veggies to your tiffin lunch box!", color: "bg-emerald-100 text-emerald-800 border-emerald-300" },
  { id: "fruit_master", name: "🍎 Fruit Master", desc: "Perfect daily fruit intake chosen!", color: "bg-red-100 text-red-800 border-red-300" },
  { id: "lunch_champion", name: "🥪 Lunch Champion", desc: "Created a perfectly balanced 5-star meal!", color: "bg-amber-100 text-amber-800 border-amber-300" },
  { id: "nutritionist", name: "🧠 Tiny Chef", desc: "Asked Tiffin Buddy 3 questions about healthy foods!", color: "bg-blue-100 text-blue-800 border-blue-300" }
];
