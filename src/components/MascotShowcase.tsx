import React, { useState } from "react";
import { motion, AnimatePresence } from "motion/react";
import { MASCOTS } from "../constants";
import { Mascot } from "../types";
import { Heart, Sparkles, Smile } from "lucide-react";

interface MascotShowcaseProps {
  onAddPoints: (pts: number) => void;
}

export default function MascotShowcase({ onAddPoints }: MascotShowcaseProps) {
  const [selectedMascot, setSelectedMascot] = useState<Mascot>(MASCOTS[0]);
  const [clickedMascots, setClickedMascots] = useState<string[]>([MASCOTS[0].id]);
  const [characterJump, setCharacterJump] = useState<string | null>(null);

  const handleMascotSelect = (mascot: Mascot) => {
    setSelectedMascot(mascot);
    setCharacterJump(mascot.id);

    // Give exploratory points if first time clicking this mascot
    if (!clickedMascots.includes(mascot.id)) {
      setClickedMascots((prev) => [...prev, mascot.id]);
      onAddPoints(25); // Award reward points!
    }

    // Reset jump animation after delay
    setTimeout(() => {
      setCharacterJump(null);
    }, 600);
  };

  return (
    <section id="mascots" className="py-16 bg-white overflow-hidden px-4 md:px-8 border-b-8 border-dashed border-orange-100">
      <div className="max-w-6xl mx-auto">
        
        {/* Section Title */}
        <div className="text-center max-w-2xl mx-auto mb-12">
          <motion.div 
            initial={{ opacity: 0, scale: 0.9 }}
            whileInView={{ opacity: 1, scale: 1 }}
            viewport={{ once: true }}
            className="inline-flex items-center gap-1.5 px-3.5 py-1 bg-yellow-100 border-2 border-yellow-300 text-yellow-800 rounded-full font-bold text-xs uppercase mb-3"
          >
            <Sparkles className="w-3.5 h-3.5 fill-yellow-400 text-yellow-500 animate-spin" />
            <span>Meet Our Food Buddies 🧸</span>
          </motion.div>
          <h2 className="text-3xl md:text-5xl font-black text-slate-800 tracking-tight">
            Why Kids Love Us!
          </h2>
          <p className="text-slate-500 mt-3 font-semibold">
            Tap on any yummy Tiffin Friend below to hear their healthy food superpower speech! 🗯️⚡
          </p>
        </div>

        {/* Mascot Grid + Talking Panel */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-center mt-8">
          
          {/* Mascot Selector List */}
          <div className="lg:col-span-5 grid grid-cols-2 gap-4">
            {MASCOTS.map((mascot) => {
              const isSelected = selectedMascot.id === mascot.id;
              const isBouncing = characterJump === mascot.id;
              return (
                <motion.button
                  key={mascot.id}
                  onClick={() => handleMascotSelect(mascot)}
                  whileHover={{ scale: 1.05, y: -4 }}
                  whileTap={{ scale: 0.95 }}
                  className={`p-6 rounded-3xl border-4 text-center cursor-pointer transition-all duration-300 flex flex-col items-center justify-center relative ${
                    isSelected 
                      ? `${mascot.bgColor} ring-4 ring-yellow-300 shadow-md` 
                      : "bg-slate-50 border-slate-200 hover:bg-slate-100"
                  }`}
                >
                  {/* Floating click indicator badge */}
                  {!clickedMascots.includes(mascot.id) && (
                    <span className="absolute -top-2.5 -right-1 px-2.5 py-0.5 bg-red-400 text-white text-[9px] font-black uppercase rounded-full animate-pulse shadow">
                      Tap Me!
                    </span>
                  )}

                  {/* Character Icon Emoji with Dynamic Jump Animation */}
                  <motion.div
                    className="text-6xl mb-3 filter drop-shadow-sm select-none"
                    animate={isBouncing ? { y: [-24, 0], scale: [1.2, 1] } : { y: 0 }}
                    transition={{ duration: 0.5, ease: "easeOut" }}
                  >
                    {mascot.emoji}
                  </motion.div>

                  <h3 className="font-extrabold text-slate-800 text-md">{mascot.name}</h3>
                  <span className={`text-[11px] font-bold uppercase tracking-wider ${mascot.color}`}>
                    {mascot.specialty}
                  </span>
                </motion.button>
              );
            })}
          </div>

          {/* Interactive Talking Comic Panel */}
          <div className="lg:col-span-7 flex flex-col items-center">
            
            <div className="w-full max-w-xl bg-gradient-to-br from-amber-50 to-orange-50 border-4 border-amber-200 rounded-[2.5rem] p-8 md:p-10 relative shadow-inner">
              
              {/* Curved Cloud Section Dividers decoration */}
              <div className="absolute top-4 right-6 text-3xl select-none opacity-40">✨</div>
              <div className="absolute bottom-4 left-6 text-2xl select-none opacity-40">🌟</div>

              <div className="relative flex flex-col items-center text-center">
                
                {/* Comic speech bubble containing quote */}
                <div className="relative bg-white border-4 border-amber-300 p-6 rounded-[2.2rem] shadow-md w-full mb-8">
                  {/* Speech bubble pointer */}
                  <div className="absolute top-full left-1/2 -translate-x-1/2 w-0 h-0 border-t-[16px] border-t-amber-300 border-x-[12px] border-x-transparent"></div>
                  <div className="absolute top-full left-1/2 -translate-x-1/2 w-0 h-0 border-t-[12px] border-t-white border-x-[10px] border-x-transparent -mt-1.5"></div>
                  
                  <span className="absolute right-4 top-3 text-2xl">⚡</span>
                  
                  <p className="text-slate-700 font-extrabold text-md md:text-lg italic leading-relaxed">
                    "{selectedMascot.quote}"
                  </p>
                </div>

                {/* Big detailed buddy showcase */}
                <div className="flex flex-col md:flex-row items-center gap-6 justify-center">
                  
                  <motion.div
                    key={selectedMascot.id}
                    initial={{ scale: 0.3, rotate: -20, opacity: 0 }}
                    animate={{ scale: 1, rotate: 0, opacity: 1 }}
                    transition={{ type: "spring", stiffness: 200, damping: 15 }}
                    className="text-8xl select-none filter drop-shadow-[0_8px_8px_rgba(0,0,0,0.15)]"
                  >
                    {selectedMascot.emoji}
                  </motion.div>

                  <div className="text-center md:text-left">
                    <h4 className="text-2xl font-black text-slate-800 flex items-center justify-center md:justify-start gap-2">
                      <span>{selectedMascot.name}</span>
                      <Smile className="w-5 h-5 text-yellow-500 fill-yellow-200" />
                    </h4>
                    
                    <p className="text-slate-500 text-xs font-bold uppercase tracking-widest mt-1">
                      TinyTiffin High Nutrition Ambassador
                    </p>

                    <div className="mt-4 flex flex-wrap gap-2 justify-center md:justify-start">
                      <span className="px-3 py-1 bg-white border border-slate-200 rounded-full text-xs font-bold text-slate-600 flex items-center gap-1">
                        <Heart className="w-3.5 h-3.5 text-red-400 fill-red-400" />
                        Type: {selectedMascot.foodType}
                      </span>
                      <span className="px-3 py-1 bg-orange-100 text-orange-700 rounded-full text-xs font-bold">
                        Superpower: {selectedMascot.specialty}
                      </span>
                    </div>

                  </div>
                </div>

              </div>
            </div>

            {/* Micro Interaction Score indicator */}
            <p className="text-xs text-slate-400 font-bold mt-4">
              Explore buddies to gain nutrition badge achievements! Unlocked: {clickedMascots.length}/4 🎒
            </p>
          </div>

        </div>

      </div>
    </section>
  );
}
