import React, { useState } from "react";
import { motion, AnimatePresence } from "motion/react";
import { WEEKLY_MENU } from "../constants";
import { MenuItem } from "../types";
import { Calendar, HelpCircle, Heart, Star, Sparkles, CheckCircle } from "lucide-react";

interface WeeklyMenuProps {
  onAddPoints: (pts: number) => void;
}

export default function WeeklyMenu({ onAddPoints }: WeeklyMenuProps) {
  const [activeDay, setActiveDay] = useState<string | null>(null);
  const [nutritionDetail, setNutritionDetail] = useState<MenuItem | null>(null);

  const colorsByDay: Record<string, { bg: string; border: string; accent: string; emoji: string }> = {
    Monday: { bg: "bg-red-50 hover:bg-red-100/70", border: "border-red-200", accent: "text-red-500", emoji: "🍚" },
    Tuesday: { bg: "bg-orange-50 hover:bg-orange-100/70", border: "border-orange-200", accent: "text-orange-500", emoji: "🫓" },
    Wednesday: { bg: "bg-sky-50 hover:bg-sky-100/70", border: "border-sky-200", accent: "text-sky-500", emoji: "🍘" },
    Thursday: { bg: "bg-teal-50 hover:bg-teal-100/70", border: "border-teal-200", accent: "text-teal-500", emoji: "🍛" },
    Friday: { bg: "bg-emerald-50 hover:bg-emerald-100/70", border: "border-emerald-200", accent: "text-emerald-500", emoji: "🥪" },
    Saturday: { bg: "bg-purple-50 hover:bg-purple-100/70", border: "border-purple-200", accent: "text-purple-500", emoji: "🎁" },
  };

  const handleDayClick = (item: MenuItem) => {
    setActiveDay(item.day === activeDay ? null : item.day);
    setNutritionDetail(item);
    onAddPoints(5); // Reward exploration
  };

  return (
    <section id="menu" className="py-16 bg-slate-50 overflow-hidden px-4 md:px-8 border-b-8 border-dashed border-orange-100">
      <div className="max-w-6xl mx-auto">
        
        {/* Title Container */}
        <div className="text-center max-w-2xl mx-auto mb-12">
          <motion.div 
            initial={{ opacity: 0, scale: 0.9 }}
            whileInView={{ opacity: 1, scale: 1 }}
            viewport={{ once: true }}
            className="inline-flex items-center gap-1.5 px-3.5 py-1 bg-orange-100 border-2 border-orange-300 text-orange-800 rounded-full font-bold text-xs uppercase mb-3"
          >
            <Calendar className="w-3.5 h-3.5 text-orange-600" />
            <span>Delicious School Food Planner 📊</span>
          </motion.div>
          <h2 className="text-3xl md:text-5xl font-black text-slate-800 tracking-tight">
            Menu of the Week!
          </h2>
          <p className="text-slate-500 mt-2 font-semibold">
            Pinterest-style masonry layout planned with clean ingredients, customized hygiene, and low spices. Tap any day's card to lock in nutrition scores!
          </p>
        </div>

        {/* Pinterest Style Masonry Grid */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
          {WEEKLY_MENU.map((item, idx) => {
            const config = colorsByDay[item.day] || { bg: "bg-white", border: "border-slate-200", accent: "text-orange-500", emoji: "🍱" };
            const isOpen = activeDay === item.day;

            return (
              <motion.div
                key={item.day}
                layout
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.4, delay: idx * 0.05 }}
                whileHover={{ y: -6, transition: { duration: 0.2 } }}
                onClick={() => handleDayClick(item)}
                className={`p-6 rounded-[2rem] border-4 cursor-pointer transition-all ${config.bg} ${config.border} flex flex-col justify-between relative shadow-sm hover:shadow-md`}
              >
                
                {/* Visual Header */}
                <div>
                  <div className="flex items-center justify-between mb-4">
                    <span className="px-3.5 py-1 bg-white border border-slate-200 text-slate-700 font-extrabold text-xs uppercase rounded-full shadow-sm">
                      {item.day}
                    </span>
                    <span className="text-3xl select-none">{config.emoji}</span>
                  </div>

                  {/* Recipe Name */}
                  <h3 className="text-2xl font-black text-slate-800 leading-tight">
                    {item.main}
                  </h3>
                  <p className="text-slate-500 text-sm font-semibold mt-1">
                    Side combo: <span className="text-slate-700 font-extrabold">{item.sub}</span>
                  </p>
                </div>

                {/* Parent tip bullet */}
                <div className="mt-4 pt-4 border-t border-dashed border-slate-200/60">
                  <p className="text-xs text-slate-600 italic font-semibold flex items-start gap-1.5 leading-relaxed">
                    <span>💡 Pin:</span>
                    <span>{item.funTip}</span>
                  </p>
                </div>

                {/* Tap to expand banner */}
                <div className="mt-4 flex justify-between items-center text-xs font-black text-slate-400">
                  <span className="flex items-center gap-1">
                    <Heart className="w-3.5 h-3.5 text-rose-400 fill-rose-100" />
                    Nutrition Fact
                  </span>
                  <span className={`uppercase tracking-wider ${config.accent} underline decoration-dotted`}>
                    {isOpen ? "Close info ✕" : "Tap for Stats →"}
                  </span>
                </div>

                {/* Explanatory Nutrition Drawer */}
                <AnimatePresence>
                  {isOpen && (
                    <motion.div
                      initial={{ opacity: 0, height: 0 }}
                      animate={{ opacity: 1, height: "auto" }}
                      exit={{ opacity: 0, height: 0 }}
                      className="mt-4 pt-4 border-t border-dashed border-slate-300 overflow-hidden text-slate-700"
                      onClick={(e) => e.stopPropagation()} // retain panel
                    >
                      <div className="bg-white/80 p-4 rounded-2xl border-2 border-slate-200 flex flex-col gap-2.5">
                        <div className="flex justify-between text-xs font-bold text-slate-600">
                          <span>Calories:</span>
                          <span className="font-extrabold text-slate-800">{item.nutrition.calories} kcal</span>
                        </div>
                        <div className="flex justify-between text-xs font-bold text-slate-600">
                          <span>Protein:</span>
                          <span className="font-extrabold text-slate-850 text-emerald-600">{item.nutrition.protein}g</span>
                        </div>
                        <div className="flex flex-wrap gap-1 mt-1 justify-between items-center">
                          <span className="text-[10px] font-black text-slate-400 uppercase">Vitamins & Minerals:</span>
                          <div className="flex flex-wrap gap-1">
                            {item.nutrition.vitamins.map((vit) => (
                              <span key={vit} className="px-2 py-0.5 bg-yellow-100 text-yellow-800 text-[9px] font-black uppercase rounded-md border border-yellow-200">
                                {vit}
                              </span>
                            ))}
                          </div>
                        </div>

                        {/* Nutrition quote banner */}
                        <div className="text-[11px] font-semibold text-slate-500 mt-1 flex items-center gap-1 italic">
                          <CheckCircle className="w-3.5 h-3.5 text-emerald-500" />
                          <span>100% hygienically cooked</span>
                        </div>
                      </div>
                    </motion.div>
                  )}
                </AnimatePresence>

              </motion.div>
            );
          })}
        </div>

        {/* Nutritional guidelines section */}
        <div id="nutrition_info" className="mt-12 bg-white rounded-3xl border-4 border-orange-200 p-6 md:p-8 grid grid-cols-1 md:grid-cols-12 gap-6 items-center">
          <div className="md:col-span-8">
            <h4 className="text-xl md:text-2xl font-black text-slate-800 flex items-center gap-2">
              <span>Smart Nutrition Assurance</span>
              <Sparkles className="w-5 h-5 text-yellow-500 fill-yellow-200" />
            </h4>
            <p className="text-slate-500 text-sm font-semibold mt-1">
              Every meal has been customized by Pediatric Nutritionists to supply exact percentages of school-level mental focus and muscle development with zero preservatives or cheap refined oils.
            </p>
          </div>
          <div className="md:col-span-4 flex flex-wrap justify-center md:justify-end gap-2 sm:gap-3">
            <div className="p-2 sm:p-3 bg-red-50 text-center rounded-2xl border border-red-200 flex-1 min-w-[75px] max-w-[100px]">
              <span className="block text-xl sm:text-2xl select-none">🥜</span>
              <span className="text-[8px] sm:text-[10px] font-bold text-slate-550 block uppercase leading-tight mt-1">Allergen Safe</span>
            </div>
            <div className="p-2 sm:p-3 bg-teal-50 text-center rounded-2xl border border-teal-200 flex-1 min-w-[75px] max-w-[100px]">
              <span className="block text-xl sm:text-2xl select-none">🧂</span>
              <span className="text-[8px] sm:text-[10px] font-bold text-slate-550 block uppercase leading-tight mt-1">Balanced Salt</span>
            </div>
            <div className="p-2 sm:p-3 bg-amber-50 text-center rounded-2xl border border-amber-200 flex-1 min-w-[75px] max-w-[100px]">
              <span className="block text-xl sm:text-2xl select-none">🍯</span>
              <span className="text-[8px] sm:text-[10px] font-bold text-slate-550 block uppercase leading-tight mt-1">No Sugar</span>
            </div>
          </div>
        </div>

      </div>
    </section>
  );
}
