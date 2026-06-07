import React, { useState } from "react";
import { motion, AnimatePresence } from "motion/react";
import { Sparkles, MessageCircle, ArrowRight, Sun, Cloud, Award } from "lucide-react";

interface InteractiveHeroProps {
  onStartClick: () => void;
  onWhatsAppClick: () => void;
  onAddPoints: (points: number) => void;
}

export default function InteractiveHero({ onStartClick, onWhatsAppClick, onAddPoints }: InteractiveHeroProps) {
  const [lunchBoxState, setLunchBoxState] = useState<"closed" | "opened">("closed");
  const [poppedItems, setPoppedItems] = useState<{ id: number; emoji: string; x: number; y: number }[]>([]);
  const [lunchCount, setLunchCount] = useState(0);

  const handleLunchBoxClick = () => {
    setLunchBoxState("opened");
    setLunchCount((prev) => prev + 1);
    onAddPoints(10); // Reward active exploration!

    // Generate random popping foods
    const foodEmojis = ["🍎", "🍊", "🥦", "🥕", "🍓", "🍇", "🥪", "🍘", "🍌", "🌽"];
    const newPops = Array.from({ length: 6 }).map((_, i) => ({
      id: Date.now() + i,
      emoji: foodEmojis[Math.floor(Math.random() * foodEmojis.length)],
      x: (Math.random() - 0.5) * 260, // random offset spread
      y: -80 - Math.random() * 120,    // random vertical jump
    }));

    setPoppedItems(newPops);

    // Automatically close the box after 1.5 seconds to allow repeated fun play!
    setTimeout(() => {
      setLunchBoxState("closed");
      setPoppedItems([]);
    }, 1800);
  };

  return (
    <section id="hero" className="relative w-full min-h-[90vh] bg-gradient-to-b from-sky-400 to-white overflow-hidden py-10 md:py-20 px-4 md:px-8 border-b-8 border-dashed border-sky-200">
      
      {/* 🌞 Smiling Sun with Rotate Animation */}
      <motion.div 
        className="absolute top-8 right-6 md:right-16 text-yellow-400 select-none z-10 cursor-pointer"
        animate={{ rotate: 360 }}
        transition={{ repeat: Infinity, duration: 25, ease: "linear" }}
        whileHover={{ scale: 1.2 }}
        title="Smiling Sun says hello!"
      >
        <div className="relative">
          <Sun className="w-16 h-16 fill-yellow-300 drop-shadow-md" />
          <span className="absolute inset-0 flex items-center justify-center text-[10px] font-bold text-orange-600 mt-1">☺️</span>
        </div>
      </motion.div>

      {/* ☁️ Floating Clouds drifting slowly in the background */}
      <div className="absolute inset-0 pointer-events-none z-0 overflow-hidden">
        <motion.div 
          className="absolute top-12 left-[10%] text-sky-100/70"
          animate={{ x: [-40, 40] }}
          transition={{ repeat: Infinity, repeatType: "mirror", duration: 12, ease: "easeInOut" }}
        >
          <Cloud className="w-24 h-24 fill-white" />
        </motion.div>
        
        <motion.div 
          className="absolute top-36 right-[20%] text-sky-100/50"
          animate={{ x: [30, -30] }}
          transition={{ repeat: Infinity, repeatType: "mirror", duration: 18, ease: "easeInOut" }}
        >
          <Cloud className="w-32 h-32 fill-white" />
        </motion.div>

        <motion.div 
          className="absolute top-1/2 left-[5%] text-sky-100/40"
          animate={{ x: [-20, 20] }}
          transition={{ repeat: Infinity, repeatType: "mirror", duration: 15, ease: "easeInOut" }}
        >
          <Cloud className="w-20 h-20 fill-white" />
        </motion.div>
      </div>

      {/* 🐦 Floating Birds Animated Action */}
      <motion.div 
        className="absolute top-28 left-[15%] md:left-[35%] text-sky-300 pointer-events-none z-10 flex gap-4"
        animate={{ y: [-5, 8, -5], x: [0, 15, 0] }}
        transition={{ repeat: Infinity, duration: 6, ease: "easeInOut" }}
      >
        <span className="text-xl">🐦</span>
        <span className="text-lg rotate-12">🐦</span>
      </motion.div>

      {/* Hero Layout */}
      <div className="max-w-7xl mx-auto grid grid-cols-1 lg:grid-cols-12 gap-12 items-center relative z-10">
        
        {/* Left column: Kid-focused exciting marketing */}
        <div className="lg:col-span-7 text-center lg:text-left flex flex-col items-center lg:items-start space-y-6">
          <motion.div 
            initial={{ opacity: 0, scale: 0.8 }}
            animate={{ opacity: 1, scale: 1 }}
            className="inline-flex items-center gap-2 px-4 py-2 bg-yellow-100 border-2 border-yellow-300 text-yellow-800 rounded-full font-bold text-xs shadow-sm cursor-pointer hover:bg-yellow-200 transition-colors"
          >
            <Sparkles className="w-4 h-4 text-orange-500 fill-orange-500 animate-pulse" />
            <span>INDIA'S #1 COOL SCHOOL MEAL SUBSCRIBER 🍱</span>
          </motion.div>

          <motion.h1 
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.1 }}
            className="text-4xl md:text-6xl font-extrabold tracking-tight text-slate-900 leading-tight"
          >
            Healthy Tiffins <br />
            <span className="text-transparent bg-clip-text bg-gradient-to-r from-orange-400 to-amber-500 underline decoration-sky-300 decoration-wavy decoration-4">
              Delivered Right To School!
            </span>
          </motion.h1>

          <motion.p 
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.2 }}
            className="text-lg md:text-xl text-slate-600 max-w-xl font-medium"
          >
            Say goodbye to morning rush and boring lunches! Fresh • Nutritious • Parent Approved meals designed to taste amazing for kids.
          </motion.p>

          <motion.div 
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.3 }}
            className="flex flex-col sm:flex-row items-center gap-4 w-full sm:w-auto"
          >
            <button
              id="hero_start_trial_btn"
              onClick={onStartClick}
              className="w-full sm:w-auto px-8 py-4 bg-orange-500 hover:bg-orange-600 active:scale-95 text-white font-extrabold text-lg rounded-2xl shadow-lg border-b-4 border-orange-700 transition-all flex items-center justify-center gap-3 group"
            >
              <span>🚀 Start Free Trial</span>
              <ArrowRight className="w-5 h-5 group-hover:translate-x-1 transition-transform" />
            </button>

            <button
              id="hero_whatsapp_btn"
              onClick={onWhatsAppClick}
              className="w-full sm:w-auto px-8 py-4 bg-emerald-500 hover:bg-emerald-600 active:scale-95 text-white font-extrabold text-lg rounded-2xl shadow-lg border-b-4 border-emerald-700 transition-all flex items-center justify-center gap-3"
            >
              <MessageCircle className="w-5 h-5 fill-white" />
              <span>WhatsApp Us</span>
            </button>
          </motion.div>

          {/* Quick Stats badges to build instant trust */}
          <motion.div 
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: 0.4 }}
            className="pt-6 grid grid-cols-3 gap-2 sm:gap-4 md:gap-6 w-full text-center"
          >
            <div className="bg-white/80 backdrop-blur-sm p-2 sm:p-3 rounded-xl sm:rounded-2xl border-2 border-orange-100 flex flex-col items-center justify-center">
              <span className="text-xl sm:text-2xl md:text-3xl font-black text-orange-500">10k+</span>
              <span className="text-[9px] sm:text-[11px] md:text-xs text-slate-500 font-bold uppercase tracking-wider leading-tight">Happy Kids</span>
            </div>
            <div className="bg-white/80 backdrop-blur-sm p-2 sm:p-3 rounded-xl sm:rounded-2xl border-2 border-sky-100 flex flex-col items-center justify-center">
              <span className="text-xl sm:text-2xl md:text-3xl font-black text-sky-500">50+</span>
              <span className="text-[9px] sm:text-[11px] md:text-xs text-slate-500 font-bold uppercase tracking-wider leading-tight">Schools Setup</span>
            </div>
            <div className="bg-white/80 backdrop-blur-sm p-2 sm:p-3 rounded-xl sm:rounded-2xl border-2 border-emerald-100 flex flex-col items-center justify-center">
              <span className="text-xl sm:text-2xl md:text-3xl font-black text-emerald-500">100%</span>
              <span className="text-[9px] sm:text-[11px] md:text-xs text-slate-500 font-bold uppercase tracking-wider leading-tight">Nutri-Certified</span>
            </div>
          </motion.div>
        </div>

        {/* Right column: Disney-Duolingo style tiffin opening toy */}
        <div className="lg:col-span-5 flex flex-col items-center justify-center relative">
          
          {/* Animated floating backdrop stars */}
          <div className="absolute inset-0 pointer-events-none select-none">
            <span className="absolute top-4 left-6 text-2xl animate-bounce text-yellow-300">⭐</span>
            <span className="absolute bottom-16 right-4 text-3xl animate-pulse text-yellow-400">✨</span>
            <span className="absolute top-1/2 right-[8%] text-xl text-sky-300">🌟</span>
          </div>

          {/* Cloud Container card holding the magic lunchbox */}
          <div className="bg-sky-50/90 border-4 border-sky-200 rounded-[2rem] sm:rounded-[2.5rem] p-4 sm:p-8 pb-8 sm:pb-12 w-full max-w-sm flex flex-col items-center relative shadow-inner z-10">
            <span className="absolute -top-5 left-1/2 -translate-x-1/2 px-4 py-1.5 bg-sky-400 text-white text-xs font-black rounded-full uppercase tracking-widest shadow">
              Tiffin Toybox 🕹️
            </span>

            <p className="text-center text-xs font-bold text-sky-700 max-w-[200px] mb-8">
              Hover & Tap me to open delicious surprise foods inside!
            </p>

            {/* Interactive Lunchbox Container */}
            <div className="relative w-48 h-48 flex items-center justify-center">

              {/* Popping Fruits Animating outward */}
              <AnimatePresence>
                {poppedItems.map((item) => (
                  <motion.div
                    key={item.id}
                    className="absolute text-5xl z-30 pointer-events-none select-none drop-shadow-lg"
                    initial={{ scale: 0, opacity: 1, x: 0, y: -20 }}
                    animate={{
                      scale: [1, 1.4, 1],
                      opacity: [1, 1, 0],
                      x: item.x,
                      y: item.y
                    }}
                    exit={{ opacity: 0 }}
                    transition={{ duration: 1.5, ease: "easeOut" }}
                  >
                    {item.emoji}
                  </motion.div>
                ))}
              </AnimatePresence>

              {/* The magical waving/opening lunchbox mascot */}
              <motion.div
                id="interactive_lunchbox_toy"
                onClick={handleLunchBoxClick}
                whileHover={{ scale: 1.1, rotate: [0, -3, 3, -3, 0] }}
                whileTap={{ scale: 0.9, rotate: 10 }}
                className="cursor-pointer z-20 flex flex-col items-center justify-center select-none"
              >
                {lunchBoxState === "closed" ? (
                  <div className="relative flex flex-col items-center">
                    {/* Waving lunchbox closed artwork */}
                    <span className="text-9xl filter drop-shadow-[0_12px_12px_rgba(255,159,28,0.4)]">🍱</span>
                    
                    {/* Cute smiling cartoon eyes & blush overlay */}
                    <div className="absolute top-22 flex flex-col items-center">
                      <div className="flex gap-4">
                        <span className="text-xs font-black text-white bg-slate-900 px-1 rounded-sm">●</span>
                        <span className="text-xs font-black text-white bg-slate-900 px-1 rounded-sm">●</span>
                      </div>
                      <span className="text-sm font-bold text-red-400 mt-0.5">ᴗ</span>
                    </div>

                    {/* Cute waving hand */}
                    <motion.span 
                      className="absolute -right-3 top-16 text-3xl"
                      animate={{ rotate: [0, 20, 0, 20, 0] }}
                      transition={{ repeat: Infinity, duration: 2, ease: "easeInOut" }}
                    >
                      👋
                    </motion.span>
                  </div>
                ) : (
                  <div className="relative flex flex-col items-center">
                    {/* Opened lunchbox */}
                    <span className="text-9xl filter drop-shadow-[0_12px_12px_rgba(255,159,28,0.45)]">🔓</span>
                    <span className="absolute -top-2 text-5xl">🎉✨</span>
                    {/* Excited face */}
                    <div className="absolute top-26 flex flex-col items-center">
                      <div className="flex gap-4">
                        <span className="text-xs font-black text-white bg-slate-900 px-1 rounded-sm">●</span>
                        <span className="text-xs font-black text-white bg-slate-900 px-1 rounded-sm">●</span>
                      </div>
                      <span className="text-sm font-extrabold text-white mt-1">O</span>
                    </div>
                  </div>
                )}
              </motion.div>
            </div>

            <span className="mt-8 px-4 py-2 bg-white text-orange-500 font-extrabold text-sm rounded-full border-2 border-orange-200 shadow-sm">
              Points earned here: <span className="text-emerald-500">+{lunchCount * 10} ✨</span>
            </span>
          </div>
        </div>

      </div>

      {/* 🚍 Rolling Animated School Bus at base of Hero */}
      <div className="absolute bottom-0 left-0 right-0 h-10 w-full overflow-hidden pointer-events-none select-none z-10">
        <motion.div
          className="flex items-center gap-4 text-3xl"
          animate={{ x: ["-10vw", "110vw"] }}
          transition={{ repeat: Infinity, duration: 20, ease: "linear" }}
        >
          <span>🚍</span>
          <span className="text-lg">🏃🎒 Let's go!</span>
          <span className="text-sm select-none">🏫🏫</span>
        </motion.div>
      </div>

    </section>
  );
}
