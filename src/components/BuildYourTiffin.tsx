import React, { useState } from "react";
import { motion, AnimatePresence } from "motion/react";
import { FOOD_ITEMS } from "../constants";
import { FoodItem } from "../types";
import { Sparkles, Star, RefreshCw, Layers, Award, CheckCircle2, Volume2, HelpCircle } from "lucide-react";

interface BuildYourTiffinProps {
  onAddPoints: (pts: number) => void;
  onUnlockBadge: (badgeId: string) => void;
}

export default function BuildYourTiffin({ onAddPoints, onUnlockBadge }: BuildYourTiffinProps) {
  const [selectedCategory, setSelectedCategory] = useState<"fruit" | "vegetable" | "protein" | "grain">("grain");
  const [lunchBox, setLunchBox] = useState<FoodItem[]>([]);
  const [factPopup, setFactPopup] = useState<FoodItem | null>(null);

  // Sound-like text simulation to increase child engagement
  const [crunchSound, setCrunchSound] = useState<string | null>(null);

  const categories: { id: "fruit" | "vegetable" | "protein" | "grain"; label: string; emoji: string; color: string }[] = [
    { id: "grain", label: "Grains & Breads", emoji: "🥪", color: "bg-amber-100 border-amber-300 text-amber-800" },
    { id: "protein", label: "Super Proteins", emoji: "🧀", color: "bg-teal-100 border-teal-300 text-teal-800" },
    { id: "vegetable", label: "Veggie Trees", emoji: "🥦", color: "bg-emerald-100 border-emerald-300 text-emerald-800" },
    { id: "fruit", label: "Sweet Fruits", emoji: "🍎", color: "bg-red-100 border-red-300 text-red-800" },
  ];

  const filteredItems = FOOD_ITEMS.filter((item) => item.category === selectedCategory);

  const handleAddItem = (item: FoodItem) => {
    // Check if item already exists in box
    if (lunchBox.some((boxItem) => boxItem.id === item.id)) {
      setCrunchSound(`You already packed ${item.emoji} ${item.name}!`);
      setTimeout(() => setCrunchSound(null), 1500);
      return;
    }

    // Limit maximum items to 6 for bento grid simplicity
    if (lunchBox.length >= 6) {
      setCrunchSound("Your Bento Lunch Box is fully packed! 🍱 Try taking something out!");
      setTimeout(() => setCrunchSound(null), 2500);
      return;
    }

    const nextBox = [...lunchBox, item];
    setLunchBox(nextBox);
    onAddPoints(15); // Reward child for active creation

    // Visual sound indicator
    const sfxs = ["CRUNCH! 🥕", "YUM! 🥪", "POP! 🍓", "CHEESY! 🧀", "BOING! 🌀"];
    setCrunchSound(sfxs[Math.floor(Math.random() * sfxs.length)]);
    setTimeout(() => setCrunchSound(null), 1000);

    // Dynamic badge progression evaluations
    const counts = nextBox.reduce((acc, curr) => {
      acc[curr.category] = (acc[curr.category] || 0) + 1;
      return acc;
    }, {} as Record<string, number>);

    if (counts.vegetable >= 3) {
      onUnlockBadge("veggie_hero");
    }
    if (counts.fruit >= 2) {
      onUnlockBadge("fruit_master");
    }
    if (Object.keys(counts).length === 4) {
      // Balanced meal with 4 food groups!
      onUnlockBadge("lunch_champion");
    }
  };

  const handleRemoveItem = (itemId: string) => {
    setLunchBox(lunchBox.filter((item) => item.id !== itemId));
    setCrunchSound("Removed! 💨");
    setTimeout(() => setCrunchSound(null), 1100);
  };

  const clearLunchBox = () => {
    setLunchBox([]);
    setCrunchSound("Empty bento box! 🌪️ Let's build again!");
    setTimeout(() => setCrunchSound(null), 2000);
  };

  // Evaluate meal score (out of 5 stars)
  const calculateScore = () => {
    if (lunchBox.length === 0) return 0;
    
    // Get unique categories packed
    const uniqueCategories = new Set(lunchBox.map((item) => item.category));
    const categoryCount = uniqueCategories.size;

    // Minimum requirement: Grains + Protein + either Fruit or Veggie
    if (categoryCount === 4) return 5;
    if (categoryCount === 3) return 4;
    if (categoryCount === 2) return 3;
    return 2;
  };

  const currentScore = calculateScore();

  const getScoreMessage = (score: number) => {
    if (score === 5) return { text: "🌈 PERFECT! Healthy Hero! ⭐⭐⭐⭐⭐", style: "text-emerald-600 bg-emerald-50 border-emerald-300" };
    if (score === 4) return { text: "🚀 Almost Perfect! Super Balanced! ⭐⭐⭐⭐", style: "text-sky-600 bg-sky-50 border-sky-300" };
    if (score === 3) return { text: "✨ Looking Good! Add more food groups! ⭐⭐⭐", style: "text-amber-600 bg-amber-50 border-amber-300" };
    if (score === 2) return { text: "😋 Light Snack! Let's pack more healthy items! ⭐⭐", style: "text-orange-600 bg-orange-50 border-orange-300" };
    return { text: "🍱 Empty Lunchbox! Pack your yummy school lunch!", style: "text-slate-500 bg-slate-50 border-slate-300" };
  };

  const info = getScoreMessage(currentScore);

  return (
    <section id="game" className="py-16 bg-white px-4 md:px-8 border-b-8 border-dashed border-sky-100">
      <div className="max-w-6xl mx-auto">
        
        {/* Section Heading */}
        <div className="text-center max-w-2xl mx-auto mb-10">
          <motion.div 
            initial={{ opacity: 0, scale: 0.9 }}
            whileInView={{ opacity: 1, scale: 1 }}
            viewport={{ once: true }}
            className="inline-flex items-center gap-1.5 px-3 py-1 bg-sky-100 border-2 border-sky-300 text-sky-800 rounded-full font-bold text-xs uppercase mb-3"
          >
            <Layers className="w-3.5 h-3.5 text-sky-600 fill-sky-200" />
            <span>Interactive Food Game 🎮</span>
          </motion.div>
          <h2 className="text-3xl md:text-5xl font-black text-slate-800 tracking-tight">
            Build Your Own Tiffin!
          </h2>
          <p className="text-slate-500 mt-2 font-semibold">
            Tap categories & add food items to pack a super-balanced lunch. Try to get all 5 Stars to become a <span className="text-orange-500 font-extrabold text-transparent bg-clip-text bg-gradient-to-r from-orange-400 to-amber-500">Healthy Hero!</span>
          </p>
        </div>

        {/* Master Game Layout */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 mt-6">
          
          {/* Left Block: Food Selector Panel */}
          <div className="lg:col-span-7 bg-slate-50 rounded-[2rem] border-4 border-slate-200 p-6 md:p-8 flex flex-col justify-between">
            <div>
              {/* Category selector bubbles */}
              <div className="grid grid-cols-2 md:grid-cols-4 gap-2.5">
                {categories.map((cat) => {
                  const isSelected = selectedCategory === cat.id;
                  return (
                    <button
                      key={cat.id}
                      onClick={() => setSelectedCategory(cat.id)}
                      className={`py-3 px-2 rounded-2xl border-2 text-xs md:text-sm font-extrabold flex flex-col md:flex-row items-center justify-center gap-2 cursor-pointer transition-all ${
                        isSelected 
                          ? `${cat.color} transform -translate-y-1 shadow-md ring-2 ring-yellow-400` 
                          : "bg-white border-slate-200 hover:bg-slate-100 text-slate-600"
                      }`}
                    >
                      <span className="text-xl md:text-2xl">{cat.emoji}</span>
                      <span className="truncate">{cat.label}</span>
                    </button>
                  );
                })}
              </div>

              {/* Food Items grid layout */}
              <div className="grid grid-cols-1 md:grid-cols-2 gap-3 mt-8">
                {filteredItems.map((item) => {
                  const isAlreadyPacked = lunchBox.some((bi) => bi.id === item.id);
                  return (
                    <motion.div
                      key={item.id}
                      className={`p-4 rounded-2xl border-2 bg-white flex items-center justify-between shadow-sm hover:shadow-md transition-all relative ${
                        isAlreadyPacked ? "border-sky-300 ring-2 ring-sky-50 opacity-75" : "border-slate-200"
                      }`}
                    >
                      <div className="flex items-center gap-3">
                        <span className="text-4xl select-none filter drop-shadow-sm">{item.emoji}</span>
                        <div>
                          <h4 className="font-extrabold text-slate-800 text-sm leading-tight flex items-center gap-1">
                            {item.name}
                            {isAlreadyPacked && <CheckCircle2 className="w-3.5 h-3.5 text-emerald-500 fill-emerald-100" />}
                          </h4>
                          <span className="text-[10px] font-bold text-slate-500 uppercase tracking-wide">
                            {item.calories} Calories • {item.protein}g Protein
                          </span>
                        </div>
                      </div>

                      <div className="flex gap-1">
                        {/* Info Question Mark button */}
                        <button
                          onClick={() => setFactPopup(item)}
                          className="p-1 px-2 text-xs font-bold text-slate-400 hover:text-slate-600 bg-slate-100 rounded-lg hover:bg-slate-200 transition-colors"
                          title="Fun Food Fact!"
                        >
                          <HelpCircle className="w-4 h-4" />
                        </button>

                        <button
                          onClick={() => handleAddItem(item)}
                          disabled={isAlreadyPacked}
                          className={`px-3 py-1 text-xs font-black rounded-lg transition-transform active:scale-95 border-b-2 cursor-pointer ${
                            isAlreadyPacked 
                              ? "bg-slate-100 text-slate-400 border-slate-300 cursor-not-allowed" 
                              : "bg-orange-500 text-white border-orange-700 hover:bg-orange-600"
                          }`}
                        >
                          + Pack
                        </button>
                      </div>
                    </motion.div>
                  );
                })}
              </div>
            </div>

            {/* Fact Box Overlay or bottom info card */}
            <AnimatePresence>
              {factPopup && (
                <motion.div 
                  initial={{ opacity: 0, y: 10 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, y: 10 }}
                  className="mt-6 bg-yellow-50 border-2 border-yellow-200 rounded-2xl p-4 flex items-start gap-3 text-slate-700"
                >
                  <span className="text-3xl mt-1 select-none">{factPopup.emoji}</span>
                  <div>
                    <h5 className="font-black text-yellow-800 text-xs uppercase tracking-wide">
                      Fun Fact: {factPopup.name}! ✨
                    </h5>
                    <p className="text-xs md:text-sm text-yellow-950 font-semibold mt-1">
                      {factPopup.funFact}
                    </p>
                    <button 
                      onClick={() => setFactPopup(null)} 
                      className="mt-2 text-[10px] font-black text-rose-500 hover:underline uppercase tracking-widest"
                    >
                      Close Fact 🧸
                    </button>
                  </div>
                </motion.div>
              )}
            </AnimatePresence>
          </div>

          {/* Right Block: Bento Lunch Box Preview */}
          <div className="lg:col-span-5 flex flex-col">
            
            {/* The Bento Canvas Card */}
            <div className="bg-sky-50 rounded-[2rem] border-4 border-sky-200 p-6 flex-1 flex flex-col justify-between relative overflow-hidden shadow-inner min-h-[400px]">
              
              {/* Cute lunch sticker layout */}
              <div className="flex items-center justify-between">
                <span className="font-black text-xs text-sky-800 tracking-wider flex items-center gap-1 uppercase">
                  <span>🍱 MY BENTO LUNCH</span>
                </span>
                {lunchBox.length > 0 && (
                  <button
                    onClick={clearLunchBox}
                    className="p-1 px-3 bg-white text-rose-500 hover:bg-rose-100 transition-colors border border-rose-200 text-xs font-black rounded-full flex items-center gap-1"
                  >
                    <RefreshCw className="w-3 h-3" />
                    <span>Clear Box</span>
                  </button>
                )}
              </div>

              {/* Giant Bento Box visual grid */}
              <div className="my-6 flex-1 grid grid-cols-3 gap-2 sm:gap-3 items-center justify-center relative min-h-[160px] border-4 border-orange-200 bg-orange-100 rounded-[2rem] p-2.5 sm:p-4">
                
                {lunchBox.length === 0 ? (
                  <div className="absolute inset-0 flex flex-col items-center justify-center p-4 text-center select-none">
                    <span className="text-5xl sm:text-6xl animate-bounce">🍱</span>
                    <p className="text-amber-800 font-extrabold text-[10px] sm:text-xs max-w-[200px] mt-2 uppercase tracking-wide">
                      Your lunch box is empty! Tap items from the left to start cooking!
                    </p>
                  </div>
                ) : (
                  <AnimatePresence>
                    {lunchBox.map((item, idx) => (
                      <motion.div
                        key={item.id}
                        initial={{ scale: 0, rotate: -20 }}
                        animate={{ scale: 1, rotate: [0, 8, -8, 0] }}
                        exit={{ scale: 0, opacity: 0 }}
                        whileHover={{ scale: 1.1, y: -4 }}
                        className="bg-white rounded-xl sm:rounded-2xl p-1.5 sm:p-2.5 border-2 border-orange-300 relative group flex flex-col items-center shadow-sm select-none"
                      >
                        {/* Remove item micro badge */}
                        <button
                          onClick={() => handleRemoveItem(item.id)}
                          className="absolute -top-1.5 -right-1.5 w-5 h-5 bg-red-100 text-red-600 border border-red-300 rounded-full text-[10px] font-black flex items-center justify-center shadow hover:bg-red-200"
                        >
                          ✕
                        </button>

                        <span className="text-3xl sm:text-4xl filter drop-shadow hover:rotate-12 transition-transform">
                          {item.emoji}
                        </span>
                        
                        <p className="text-[9px] sm:text-[10px] font-bold text-slate-700 truncate w-full text-center mt-1">
                          {item.name}
                        </p>
                      </motion.div>
                    ))}
                  </AnimatePresence>
                )}

                {/* Floating Micro interaction sound wave text */}
                <AnimatePresence>
                  {crunchSound && (
                    <motion.div
                      initial={{ scale: 0.5, y: 15, opacity: 0 }}
                      animate={{ scale: 1.1, y: -10, opacity: 1 }}
                      exit={{ opacity: 0 }}
                      className="absolute bottom-2 left-1/2 -translate-x-1/2 bg-yellow-400 text-slate-800 font-black text-xs px-3 py-1 rounded-full border-2 border-slate-800 shadow z-20 flex items-center gap-1 text-center"
                    >
                      <Volume2 className="w-3.5 h-3.5 fill-slate-800" />
                      <span>{crunchSound}</span>
                    </motion.div>
                  )}
                </AnimatePresence>
              </div>

              {/* Dynamic Tiffin Health Rating Score */}
              <div className={`p-4 rounded-2xl border-2 transition-all ${info.style} text-center flex flex-col items-center shadow`}>
                <h4 className="font-extrabold text-sm md:text-md uppercase flex items-center gap-1.5">
                  <Star className="w-4 h-4 fill-amber-400 text-amber-500 animate-pulse" />
                  <span>{info.text}</span>
                </h4>
                
                {/* Visual stars rating */}
                {lunchBox.length > 0 && (
                  <div className="flex gap-1.5 mt-2">
                    {Array.from({ length: 5 }).map((_, i) => (
                      <Star 
                        key={i} 
                        className={`w-5 h-5 ${i < currentScore ? "fill-yellow-400 text-yellow-500" : "text-slate-300"}`} 
                      />
                    ))}
                  </div>
                )}
                
                <p className="text-[10px] font-bold text-slate-500 mt-1.5 max-w-[280px]">
                  Nutrition summary: {lunchBox.reduce((sum, item) => sum + item.calories, 0)} Total Cal • {lunchBox.reduce((sum, item) => sum + item.protein, 0).toFixed(1)}g Protein
                </p>
              </div>

            </div>
          </div>

        </div>

      </div>
    </section>
  );
}
