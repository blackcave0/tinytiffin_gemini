import React, { useState, useEffect } from "react";
import { motion, AnimatePresence } from "motion/react";
import { 
  Sparkles, 
  MessageCircle, 
  ShieldCheck, 
  User2, 
  Calendar, 
  Layers, 
  Heart, 
  Gift, 
  CheckCircle2, 
  ChevronRight, 
  Activity, 
  Award,
  Sun
} from "lucide-react";

import { ChildProfile, ParentSettings, AvatarConfig } from "./types";
import InteractiveHero from "./components/InteractiveHero";
import BuildYourTiffin from "./components/BuildYourTiffin";
import MascotShowcase from "./components/MascotShowcase";
import WeeklyMenu from "./components/WeeklyMenu";
import KidDashboard from "./components/KidDashboard";
import ParentDashboard from "./components/ParentDashboard";
import TrustBuilder from "./components/TrustBuilder";

export default function App() {
  const [activeMode, setActiveMode] = useState<"parent" | "kid">("kid");
  const [totalPoints, setTotalPoints] = useState<number>(350);

  // Default Child Profiles State
  const [profiles, setProfiles] = useState<ChildProfile[]>([
    {
      id: "child-1",
      name: "Aryan",
      age: 7,
      school: "Little Stars Academy",
      grade: "Class 2",
      allergies: ["Gluten"],
      preferences: ["Extra Apple Slices 🍎", "No Spicy Parathas 🫓"],
      avatar: {
        hair: "spiky",
        glasses: "none",
        shirt: "orange",
        bag: "backpack"
      },
      badges: ["lunch_champion"],
      points: 250
    },
    {
      id: "child-2",
      name: "Tanya",
      age: 5,
      school: "Little Stars Academy",
      grade: "Class LKG",
      allergies: [],
      preferences: ["Less salt 🧂"],
      avatar: {
        hair: "ponytail",
        glasses: "round",
        shirt: "green",
        bag: "unicorn"
      },
      badges: ["fruit_master"],
      points: 100
    }
  ]);

  // Default Parent settings State
  const [parentSettings, setParentSettings] = useState<ParentSettings>({
    subscriptionPaused: false,
    deliveryStatus: "Out for Delivery",
    lastPaymentDate: "June 05, 2026",
    lastPaymentAmount: "₹2,400",
    referralCode: "TTMID9924",
    referredFriendsCount: 2
  });

  // Track unlocking of digital badges dynamically inside client session
  const [unlockedBadges, setUnlockedBadges] = useState<string[]>(["lunch_champion", "fruit_master"]);

  // Floating notifications
  const [notification, setNotification] = useState<string | null>(null);

  const triggerNotification = (text: string) => {
    setNotification(text);
    setTimeout(() => {
      setNotification(null);
    }, 4000);
  };

  const handleAddPoints = (amount: number) => {
    setTotalPoints((prev) => {
      const next = prev + amount;
      return next >= 0 ? next : 0;
    });

    if (amount > 0) {
      triggerNotification(`🎉 Awesome! You earned +${amount} adventure reward stars!`);
    }
  };

  const handleUnlockBadge = (badgeId: string) => {
    if (!unlockedBadges.includes(badgeId)) {
      setUnlockedBadges((prev) => [...prev, badgeId]);
      handleAddPoints(100); // Massive breakthrough point!
      
      const badgeNames: Record<string, string> = {
        veggie_hero: "🥕 Veggie Hero Badge",
        fruit_master: "🍎 Fruit Master Badge",
        lunch_champion: "🥪 Lunch Champion Badge",
        nutritionist: "🧠 Tiny Chef Badge"
      };

      triggerNotification(`🏆 UNLOCKED ACHIEVEMENT: ${badgeNames[badgeId] || badgeId}! (+100⭐)`);
    }
  };

  const handleToggleSubscription = () => {
    setParentSettings((prev) => ({
      ...prev,
      subscriptionPaused: !prev.subscriptionPaused
    }));
    triggerNotification(
      parentSettings.subscriptionPaused 
        ? "🚀 Subscription hold REMOVED! School delivery resumed!" 
        : "⏸️ Subscription on HOLD. Today's delivery suspended safely."
    );
  };

  const shareReferralCode = () => {
    navigator.clipboard.writeText(parentSettings.referralCode);
    triggerNotification("✓ Promo code copied! Invite schools friends for ₹450 credits!");
  };

  // Switch Active Active Avatar selection
  const handleUpdateAvatar = (newAvatar: AvatarConfig) => {
    setProfiles((prev) => {
      const next = [...prev];
      next[0].avatar = newAvatar; // main sandbox updates
      return next;
    });
    triggerNotification("⭐ Avatar modified cleanly! Saved on ID tag.");
  };

  return (
    <div className="min-h-screen bg-white font-sans text-slate-800 antialiased flex flex-col justify-between selection:bg-orange-200">
      
      {/* Dynamic Pop notification banner */}
      <AnimatePresence>
        {notification && (
          <motion.div
            initial={{ opacity: 0, y: -50, x: "-50%" }}
            animate={{ opacity: 1, y: 16, x: "-50%" }}
            exit={{ opacity: 0, y: -50, x: "-50%" }}
            className="fixed top-0 left-1/2 -translate-x-1/2 z-[999] bg-slate-900 border-2 border-slate-700 text-white font-black text-xs md:text-sm px-6 py-3 rounded-full flex items-center gap-2.5 shadow-2xl tracking-normal text-center"
          >
            <Sparkles className="w-5 h-5 text-yellow-400 fill-yellow-400 shrink-0" />
            <span>{notification}</span>
          </motion.div>
        )}
      </AnimatePresence>

      {/* Global Rounded Navigation Header */}
      <header className="sticky top-0 bg-white/95 backdrop-blur-md z-[100] border-b-4 border-dashed border-sky-100 py-2.5 sm:py-3 px-4 md:px-8">
        <div className="max-w-7xl mx-auto flex flex-col md:flex-row items-center justify-between gap-2.5 md:gap-4">
          
          {/* Logo element with Disney-Duolingo style */}
          <a href="#hero" className="flex items-center gap-2 select-none group">
            <span className="text-3xl sm:text-4xl transform group-hover:rotate-12 transition-transform">🥪</span>
            <div className="text-center md:text-left">
              <span className="font-sans font-black text-xl sm:text-2xl md:text-3xl text-orange-500 tracking-tight flex items-center justify-center md:justify-start">
                TinyTiffin<span className="text-sky-400">Club</span>
              </span>
              <span className="text-[8px] sm:text-[9px] font-black tracking-widest text-emerald-500 uppercase block leading-none">
                Healthy School Lunches
              </span>
            </div>
          </a>

          {/* Quick interactive mode swap and point counter buttons */}
          <div className="flex flex-wrap items-center justify-center gap-2 sm:gap-4">
            
            {/* Total Star Points HUD display */}
            <div className="bg-yellow-50 border-2 border-yellow-300 rounded-full px-2.5 py-1 flex items-center gap-1.5 shadow-sm text-xs select-none">
              <span className="text-yellow-500 text-sm sm:text-base">⭐</span>
              <span className="font-black text-slate-800">{totalPoints} stars</span>
            </div>

            {/* Main Mode Swapper slider */}
            <div className="bg-slate-100 border-2 border-slate-200 rounded-full p-0.5 sm:p-1 flex items-center gap-0.5 sm:gap-1">
              <button
                id="header_mode_kid"
                onClick={() => {
                  setActiveMode("kid");
                  triggerNotification("🎒 Switched to Kid Mode! Welcome to the Playground!");
                }}
                className={`py-1 sm:py-1.5 px-2.5 sm:px-3.5 rounded-full text-[10px] sm:text-xs font-black uppercase tracking-wider flex items-center gap-1 transition-all cursor-pointer ${
                  activeMode === "kid" 
                    ? "bg-sky-400 text-white shadow-sm font-black" 
                    : "text-slate-600 hover:text-slate-900"
                }`}
              >
                <span>🎒 Kids<span className="hidden sm:inline"> Mode</span></span>
              </button>

              <button
                id="header_mode_parent"
                onClick={() => {
                  setActiveMode("parent");
                  triggerNotification("🛡️ Switched to Parent security dashboard!");
                }}
                className={`py-1 sm:py-1.5 px-2.5 sm:px-3.5 rounded-full text-[10px] sm:text-xs font-black uppercase tracking-wider flex items-center gap-1 transition-all cursor-pointer ${
                  activeMode === "parent" 
                    ? "bg-orange-500 text-white shadow-sm font-black" 
                    : "text-slate-600 hover:text-slate-900"
                }`}
              >
                <span>🛡️ Parents<span className="hidden sm:inline"> Mode</span></span>
              </button>
            </div>

          </div>

        </div>
      </header>

      {/* Main page content layout */}
      <main className="flex-1">
        
        {/* HERO SCENE ELEMENT (Waving lunchbox, floating clouds) */}
        <InteractiveHero 
          onStartClick={() => {
            // Smooth scroll to the game generator
            document.getElementById("game")?.scrollIntoView({ behavior: "smooth" });
            triggerNotification("🎮 Welcome to our Bento creator! Pack your first lunch box");
          }}
          onWhatsAppClick={() => {
            window.open("https://wa.me/917897035833", "_blank");
          }}
          onAddPoints={handleAddPoints}
        />

        {/* DRAG AND DROP BUILDER GAME (5 star rating generator) */}
        <BuildYourTiffin 
          onAddPoints={handleAddPoints} 
          onUnlockBadge={handleUnlockBadge} 
        />

        {/* MASCOTS DIALOGUE BOX SHOWCASE (Adventure quotes) */}
        <MascotShowcase onAddPoints={handleAddPoints} />

        {/* MASONRY WEEKLY KITCHEN LUNCH SCHEDULER */}
        <WeeklyMenu onAddPoints={handleAddPoints} />

        {/* DYNAMIC PORTAL SECTION WRAPPER: Matches active mode swap */}
        <div className="relative">
          <AnimatePresence mode="wait">
            {activeMode === "kid" ? (
              <motion.div
                key="kid-dashboard"
                initial={{ opacity: 0, scale: 0.98 }}
                animate={{ opacity: 1, scale: 1 }}
                exit={{ opacity: 0, scale: 0.98 }}
                transition={{ duration: 0.3 }}
              >
                <KidDashboard 
                  profile={profiles[0]} 
                  onChangeAvatar={handleUpdateAvatar}
                  unlockedBadges={unlockedBadges}
                  points={totalPoints}
                  onAddPoints={handleAddPoints}
                />
              </motion.div>
            ) : (
              <motion.div
                key="parent-dashboard"
                initial={{ opacity: 0, scale: 0.98 }}
                animate={{ opacity: 1, scale: 1 }}
                exit={{ opacity: 0, scale: 0.98 }}
                transition={{ duration: 0.3 }}
              >
                <ParentDashboard 
                  settings={parentSettings}
                  profiles={profiles}
                  onToggleSubscription={handleToggleSubscription}
                  onUpdateProfiles={setProfiles}
                  onAddPoints={handleAddPoints}
                />
              </motion.div>
            )}
          </AnimatePresence>
        </div>

        {/* TRUST ACCREDITATION & HYGIENE SPECS */}
        <TrustBuilder />

      </main>

      {/* STICKY BOTTOM RIGHT WHATSAPP FLOATING BUTTON */}
      <motion.a
        id="whatsapp_floating_bubble"
        href="https://wa.me/917897035833"
        target="_blank"
        rel="noopener noreferrer"
        whileHover={{ scale: 1.15, rotate: -6 }}
        whileTap={{ scale: 0.9 }}
        className="fixed bottom-6 right-6 z-50 bg-emerald-500 text-white font-extrabold text-[11px] md:text-xs py-3 px-4 md:px-5 rounded-full shadow-2xl border-b-4 border-emerald-700 flex items-center justify-center gap-2 select-none"
        animate={{ y: [0, -10, 0] }}
        transition={{
          repeat: Infinity,
          duration: 3,
          ease: "easeInOut",
          repeatType: "mirror"
        }}
      >
        <MessageCircle className="w-5 h-5 fill-white text-emerald-500 shrink-0" />
        <span className="uppercase tracking-widest font-black text-white">Talk to Tiffin Buddy</span>
      </motion.a>

      {/* Global Cartoon Landscape Footer */}
      <footer className="relative bg-gradient-to-b from-sky-50 to-emerald-50 pt-20 border-t-8 border-dashed border-emerald-100 overflow-hidden">
        
        {/* Parallax elements at back: Sun & rainbow layout */}
        <div className="absolute top-4 left-1/2 -translate-x-1/2 pointer-events-none select-none z-0 text-center opacity-40">
          <span className="text-8xl block leading-none saturate-150">🌈</span>
          <span className="text-xs font-black text-slate-400 uppercase tracking-widest block mt-2">Where Healthy Food meets Fun Adventures</span>
        </div>

        <div className="max-w-6xl mx-auto px-6 relative z-10 grid grid-cols-1 md:grid-cols-12 gap-8 text-center md:text-left">
          
          <div className="md:col-span-4 space-y-4">
            <h4 className="font-extrabold text-2xl text-orange-500 tracking-tight flex items-center gap-1 justify-center md:justify-start">
              <span>🥪 TinyTiffin</span>
            </h4>
            <p className="text-xs font-semibold text-slate-550 leading-relaxed">
              India's premier school subscription lunch partner. Fresh, child-friendly recipes managed by pediatric dietary certified experts.
            </p>
            <div className="flex gap-3 justify-center md:justify-start pt-1 font-extrabold">
              <span className="text-xl">🎒</span>
              <span className="text-xl">🏆</span>
              <span className="text-xl">🍱</span>
              <span className="text-xl">🍎</span>
            </div>
          </div>

          <div className="md:col-span-3 space-y-3">
            <h5 className="font-black text-xs uppercase text-slate-400 tracking-wider">Quick Swappable Modes</h5>
            <ul className="text-xs font-bold text-slate-500 space-y-2">
              <li>
                <button onClick={() => { setActiveMode("kid"); document.getElementById("kid-mode")?.scrollIntoView({ behavior: "smooth" }); }} className="hover:text-orange-500 transition-colors cursor-pointer">
                  Kids mode playground
                </button>
              </li>
              <li>
                <button onClick={() => { setActiveMode("parent"); document.getElementById("parent-mode")?.scrollIntoView({ behavior: "smooth" }); }} className="hover:text-orange-500 transition-colors cursor-pointer">
                  Allergen holds & holds
                </button>
              </li>
              <li>
                <a href="#why-parents-love-us" className="hover:text-orange-500 transition-colors">
                  Hygiene Credentials
                </a>
              </li>
              <li>
                <a href="#game" className="hover:text-orange-500 transition-colors">
                  Play Bento Constructor
                </a>
              </li>
            </ul>
          </div>

          <div className="md:col-span-3 space-y-3">
            <h5 className="font-black text-xs uppercase text-slate-400 tracking-wider">Our Core Mascots</h5>
            <ul className="text-xs font-bold text-slate-500 space-y-2">
              <li><a href="#mascots" className="hover:text-orange-500 transition-colors">Captain Carrot 🥕 (Vision Sight)</a></li>
              <li><a href="#mascots" className="hover:text-orange-500 transition-colors">Super Sandwich 🥪 (Playground Power)</a></li>
              <li><a href="#mascots" className="hover:text-orange-500 transition-colors">Princess Apple 🍎 (Teeth Shield)</a></li>
              <li><a href="#mascots" className="hover:text-orange-500 transition-colors">Ninja Idli 🍘 (Happy Tummy)</a></li>
            </ul>
          </div>

          <div className="md:col-span-2 space-y-3">
            <h5 className="font-black text-xs uppercase text-slate-400 tracking-wider">Contact Buddy</h5>
            <p className="text-xs font-bold text-slate-500">
              📞 +91 7897035833 <br />
              📫 hello@tinytiffin.fun <br />
              📍 New Delhi, India 🇮🇳
            </p>
          </div>

        </div>

        {/* Green Grass Landscape bottom line layout */}
        <div className="h-10 mt-12 bg-emerald-400 w-full relative z-10 flex items-center justify-between px-6 select-none shadow-inner">
          <span className="text-xs font-black text-white uppercase tracking-widest block">
            © 2026 TinyTiffin Healthy Adventures. Made with 🤍 for Indian Schools.
          </span>
          <div className="flex gap-4 text-xl">
            <span>🌳</span>
            <span>🌳</span>
            <span>🦖</span>
          </div>
        </div>

      </footer>

    </div>
  );
}
