import React, { useState } from "react";
import { motion, AnimatePresence } from "motion/react";
import { ChildProfile, AvatarConfig } from "../types";
import { ALL_BADGES } from "../constants";
import { ShieldAlert, Award, Star, User2, MessageCircle, Gift, Camera, ChevronRight, HelpCircle } from "lucide-react";
import TiffinBuddyChat from "./TiffinBuddyChat";

interface KidDashboardProps {
  profile: ChildProfile;
  onChangeAvatar: (newAvatar: AvatarConfig) => void;
  unlockedBadges: string[];
  points: number;
  onAddPoints: (pts: number) => void;
}

export default function KidDashboard({ profile, onChangeAvatar, unlockedBadges, points, onAddPoints }: KidDashboardProps) {
  const [activeTab, setActiveTab] = useState<"avatar" | "badges" | "chat" | "stickers">("avatar");
  const [unlockedStickers, setUnlockedStickers] = useState<string[]>([]);
  const [redeemedAccessories, setRedeemedAccessories] = useState<string[]>([]);

  // Avatar Options
  const hairOptions = [
    { id: "spiky", label: "Spiky Cool Hair 👱‍♂️", visual: "👱‍♂️" },
    { id: "curly", label: "Curly Fun Hair 👩‍🦱", visual: "👩‍🦱" },
    { id: "ponytail", label: "Ponytail Swish 👧", visual: "👧" },
    { id: "cap", label: "Explorer Cap 👲", visual: "👲" },
  ];

  const glassesOptions = [
    { id: "none", label: "Classic Bright Eyes ✨", visual: "👀" },
    { id: "round", label: "Smart Round Glasses 🤓", visual: "🤓" },
    { id: "cool", label: "Super Cool Visors 😎", visual: "😎" },
  ];

  const shirtOptions = [
    { id: "orange", label: "Mango Orange Hoodie 🟠", colorCode: "bg-orange-500", labelColor: "Orange" },
    { id: "blue", label: "Sky Blue Tee 🔵", colorCode: "bg-sky-500", labelColor: "Sky Blue" },
    { id: "green", label: "Mint Green Jersey 🟢", colorCode: "bg-emerald-500", labelColor: "Mint Green" },
    { id: "yellow", label: "Banana Yellow T-Shirt 🟡", colorCode: "bg-yellow-400", labelColor: "Yellow" },
  ];

  const bagOptions = [
    { id: "rocket", label: "Space Rocket Pack 🚀", desc: "For exploring lunch cosmic stars" },
    { id: "unicorn", label: "Magic Unicorn Satchel 🦄", desc: "Packed with mythical nutrition energy" },
    { id: "backpack", label: "Super Explorer Backpack 🎒", desc: "Classical tiffin storage box" },
    { id: "dino", label: "Green Dino Pack 🦖", desc: "Dinosaur confetti authorized" },
  ];

  // Digital Stickers Store
  const stickerStore = [
    { id: "unstoppable", emoji: "⚡🏆", name: "Energy Master", cost: 100, desc: "Steady playground energy stamp" },
    { id: "certified_chef", emoji: "👩‍🍳🔥", name: "Tiffin Masterchef", cost: 150, desc: "Mastered building 5-star meals" },
    { id: "badge_genius", emoji: "🦖💎", name: "Dino-mite Eater", cost: 200, desc: "A colossal explorer of vegetables" },
    { id: "space_tiffin", emoji: "🛰️🪐", name: "Galactic Food Explorer", cost: 300, desc: "Tested lunch buddy on outer planets" },
  ];

  const handleUpdateAvatar = (key: keyof AvatarConfig, value: string) => {
    const updated = { ...profile.avatar, [key]: value };
    onChangeAvatar(updated);
    onAddPoints(10); // Reward active modifications
  };

  const buySticker = (id: string, cost: number) => {
    if (points < cost) {
      alert("Oops! You need more adventure food points to unlock this sticker. Try the Build Your Tiffin Game! 🥪🍱");
      return;
    }
    onAddPoints(-cost);
    setUnlockedStickers([...unlockedStickers, id]);
  };

  // Helper avatar artwork generator to represent changes in a super clean vectors style.
  const renderAvatarGraphic = () => {
    const hairEmoji = hairOptions.find((h) => h.id === profile.avatar.hair)?.visual || "👱‍♂️";
    const glassesEmoji = glassesOptions.find((g) => g.id === profile.avatar.glasses)?.visual || "👀";
    const shirtColor = shirtOptions.find((s) => s.id === profile.avatar.shirt)?.colorCode || "bg-orange-500";
    const bagEmoji = bagOptions.find((b) => b.id === profile.avatar.bag)?.label.split(" ").reverse()[0] || "🎒";

    return (
      <div className="relative w-44 h-44 bg-gradient-to-tr from-sky-100 to-sky-300 rounded-[2.5rem] border-4 border-sky-400 p-6 flex flex-col items-center justify-center select-none shadow">
        
        {/* Floating Mini school bag behind avatar */}
        <div className="absolute -bottom-2 -left-2 text-4xl transform -rotate-12 bg-white rounded-2xl p-1.5 shadow-sm border border-slate-100">
          {bagEmoji}
        </div>

        {/* Hair and Face elements visual layering */}
        <div className="relative flex flex-col items-center">
          <span className="text-6xl z-10">{hairEmoji}</span>
          <span className="text-4xl absolute top-6 z-20">{glassesEmoji}</span>
          
          {/* Custom Shirt Color visual segment */}
          <div className="w-20 h-10 mt-2 rounded-t-2xl relative overflow-hidden flex items-center justify-center border-t-2 border-slate-700/30 shadow-inner">
            <div className={`absolute inset-0 ${shirtColor}`}></div>
            <span className="text-xs font-black text-white/50 z-15">Tiffin</span>
          </div>
        </div>

        {/* Tiny custom background sticker bubbles */}
        <span className="absolute top-3 right-4 text-xs">✨</span>
        <span className="absolute bottom-2 right-3 text-xs text-yellow-500">⭐</span>
      </div>
    );
  };

  return (
    <section id="kid-mode" className="py-16 bg-sky-100/40 px-4 md:px-8 border-b-8 border-dashed border-sky-200 scroll-mt-6">
      <div className="max-w-6xl mx-auto bg-white rounded-[3rem] border-8 border-sky-200 overflow-hidden shadow-xl">
        
        {/* Hero-like Title Container */}
        <div className="bg-sky-400 text-white p-6 md:p-8 flex flex-col md:flex-row justify-between items-center gap-4">
          <div className="flex items-center gap-3">
            <span className="text-5xl animate-bounce">🎒</span>
            <div>
              <h2 className="text-2xl md:text-3xl font-black tracking-tight uppercase flex items-center gap-1">
                <span>Kid's Adventure Mode!</span>
              </h2>
              <p className="text-sky-50 font-semibold text-xs md:text-sm">
                Hey {profile.name}! Check out your rewards, customize your virtual avatar & discuss foods with Tiffin Buddy.
              </p>
            </div>
          </div>

          {/* Points Bubble counter */}
          <div className="bg-white/95 backdrop-blur px-5 py-2.5 rounded-2xl border-2 border-yellow-300 shadow flex items-center gap-2 select-none">
            <span className="text-yellow-500 text-xl font-bold">⭐</span>
            <div>
              <span className="text-slate-800 font-extrabold text-lg block leading-none">{points}</span>
              <span className="text-[9px] font-black uppercase text-slate-500 tracking-wider">Adventure points</span>
            </div>
          </div>
        </div>

        {/* Inner Tabs navigation */}
        <div className="grid grid-cols-2 md:grid-cols-4 border-b-4 border-slate-100 bg-slate-50">
          <button
            onClick={() => setActiveTab("avatar")}
            className={`py-3 md:py-4 px-2.5 text-center text-xs md:text-sm font-black transition-all border-r border-b md:border-b-0 border-slate-200/60 flex justify-center items-center gap-1.5 cursor-pointer ${
              activeTab === "avatar" ? "bg-white text-orange-500 border-b-4 border-b-orange-400!" : "text-slate-600 hover:bg-slate-100"
            }`}
          >
            <User2 className="w-4 h-4 text-orange-500 fill-orange-200" />
            <span>1. Creator</span>
          </button>
          <button
            onClick={() => setActiveTab("badges")}
            className={`py-3 md:py-4 px-2.5 text-center text-xs md:text-sm font-black transition-all border-r border-b md:border-b-0 border-slate-200/60 flex justify-center items-center gap-1.5 cursor-pointer ${
              activeTab === "badges" ? "bg-white text-teal-600 border-b-4 border-b-teal-400!" : "text-slate-600 hover:bg-slate-100"
            }`}
          >
            <Award className="w-4 h-4 text-teal-500" />
            <span>2. Badges ({unlockedBadges.length})</span>
          </button>
          <button
            onClick={() => setActiveTab("stickers")}
            className={`py-3 md:py-4 px-2.5 text-center text-xs md:text-sm font-black transition-all border-r border-slate-200/60 flex justify-center items-center gap-1.5 cursor-pointer ${
              activeTab === "stickers" ? "bg-white text-purple-600 border-b-4 border-b-purple-400!" : "text-slate-600 hover:bg-slate-100"
            }`}
          >
            <Gift className="w-4 h-4 text-purple-500" />
            <span>3. Shop</span>
          </button>
          <button
            onClick={() => setActiveTab("chat")}
            className={`py-3 md:py-4 px-2.5 text-center text-xs md:text-sm font-black transition-all flex justify-center items-center gap-1.5 cursor-pointer ${
              activeTab === "chat" ? "bg-white text-sky-600 border-b-4 border-b-sky-400!" : "text-slate-600 hover:bg-slate-100"
            }`}
          >
            <MessageCircle className="w-4 h-4 text-sky-500 fill-sky-200" />
            <span>4. Chat</span>
          </button>
        </div>

        {/* Current Tab Body */}
        <div className="p-6 md:p-8">
          
          {/* TAB 1: Avatar customizer builder */}
          {activeTab === "avatar" && (
            <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-center">
              
              {/* Graphic Display Panel */}
              <div className="lg:col-span-5 flex flex-col items-center">
                <span className="text-xs font-black text-sky-400 uppercase tracking-widest mb-2 flex items-center gap-1">
                  <Camera className="w-4 h-4" /> Live Avatar Snapshot
                </span>
                
                {renderAvatarGraphic()}

                <button
                  onClick={() => {
                    onAddPoints(20);
                    alert("Click snapshot saved! Your school lunch ID tag has been updated! 🤳");
                  }}
                  className="mt-4 px-5 py-1.5 border-2 border-slate-200 bg-white hover:bg-slate-50 rounded-full text-xs font-black text-slate-600 shadow-sm active:scale-95 transition-transform"
                >
                  Save ID Snap (+20⭐)
                </button>
              </div>

              {/* Editing Controls */}
              <div className="lg:col-span-7 space-y-6">
                
                {/* Hair Selectors */}
                <div>
                  <h4 className="text-xs font-black uppercase text-slate-500 tracking-wider mb-2.5">✂️ Hairstyle Options</h4>
                  <div className="grid grid-cols-2 md:grid-cols-4 gap-2">
                    {hairOptions.map((opt) => (
                      <button
                        key={opt.id}
                        onClick={() => handleUpdateAvatar("hair", opt.id)}
                        className={`py-2 px-1 text-xs font-extrabold rounded-xl border text-center cursor-pointer transition-colors ${
                          profile.avatar.hair === opt.id 
                            ? "bg-orange-50 border-orange-400 text-orange-700 ring-2 ring-orange-100" 
                            : "bg-slate-50 border-slate-200 hover:bg-slate-100"
                        }`}
                      >
                        {opt.label}
                      </button>
                    ))}
                  </div>
                </div>

                {/* Glasses Selectors */}
                <div>
                  <h4 className="text-xs font-black uppercase text-slate-500 tracking-wider mb-2.5">🤓 Cool Spectacles & Eyes</h4>
                  <div className="grid grid-cols-3 gap-2">
                    {glassesOptions.map((opt) => (
                      <button
                        key={opt.id}
                        onClick={() => handleUpdateAvatar("glasses", opt.id)}
                        className={`py-2 px-1 text-xs font-extrabold rounded-xl border text-center cursor-pointer transition-colors ${
                          profile.avatar.glasses === opt.id 
                            ? "bg-orange-50 border-orange-400 text-orange-700 ring-2 ring-orange-100" 
                            : "bg-slate-50 border-slate-200 hover:bg-slate-100"
                        }`}
                      >
                        {opt.label}
                      </button>
                    ))}
                  </div>
                </div>

                {/* Shirt Selectors */}
                <div>
                  <h4 className="text-xs font-black uppercase text-slate-500 tracking-wider mb-2.5">👕 School Uniform Color</h4>
                  <div className="grid grid-cols-2 md:grid-cols-4 gap-2">
                    {shirtOptions.map((opt) => (
                      <button
                        key={opt.id}
                        onClick={() => handleUpdateAvatar("shirt", opt.id)}
                        className={`py-2 px-1 text-xs font-extrabold rounded-xl border text-center cursor-pointer transition-colors flex items-center justify-center gap-1.5 ${
                          profile.avatar.shirt === opt.id 
                            ? "bg-orange-50 border-orange-400 text-orange-700 ring-2 ring-orange-100" 
                            : "bg-slate-50 border-slate-200 hover:bg-slate-100"
                        }`}
                      >
                        <span className={`w-3 h-3 rounded-full ${opt.colorCode}`}></span>
                        <span>{opt.labelColor}</span>
                      </button>
                    ))}
                  </div>
                </div>

                {/* Bag Selectors */}
                <div>
                  <h4 className="text-xs font-black uppercase text-slate-500 tracking-wider mb-2.5">🚀 Cool School Bag Sticker</h4>
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-2">
                    {bagOptions.map((opt) => (
                      <button
                        key={opt.id}
                        onClick={() => handleUpdateAvatar("bag", opt.id)}
                        className={`p-3 text-left border rounded-2xl cursor-pointer transition-all flex flex-col justify-center ${
                          profile.avatar.bag === opt.id 
                            ? "bg-sky-50 border-sky-400 text-sky-800 ring-2 ring-sky-100" 
                            : "bg-slate-50 border-slate-200 hover:bg-slate-100"
                        }`}
                      >
                        <span className="text-xs font-black leading-none">{opt.label}</span>
                        <span className="text-[10px] text-slate-500 font-semibold mt-1">{opt.desc}</span>
                      </button>
                    ))}
                  </div>
                </div>

              </div>
            </div>
          )}

          {/* TAB 2: Food Badges system */}
          {activeTab === "badges" && (
            <div>
              <div className="bg-amber-50 border-2 border-amber-200 p-4 rounded-2xl flex items-start gap-3 mb-6">
                <span className="text-3xl select-none">🦖</span>
                <div>
                  <h4 className="font-extrabold text-amber-950 text-sm">How to unlock these badges?</h4>
                  <p className="text-amber-850 text-xs font-semibold leading-relaxed mt-0.5">
                    Build perfectly balanced meals in our **Build Your Tiffin Game**! For example, pack lots of yummy vegetables for "Veggie Hero" or tap all food groups together for "Lunch Champion".
                  </p>
                </div>
              </div>

              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                {ALL_BADGES.map((badge) => {
                  const isUnlocked = unlockedBadges.includes(badge.id);
                  return (
                    <div
                      key={badge.id}
                      className={`p-5 rounded-2xl border-2 flex items-center gap-4 transition-all ${
                        isUnlocked 
                          ? `${badge.color} transform hover:-translate-y-1 shadow-sm` 
                          : "bg-slate-50 border-slate-200 opacity-60"
                      }`}
                    >
                      <span className="text-4xl filter drop-shadow select-none">
                        {isUnlocked ? "🏆" : "🔒"}
                      </span>
                      <div>
                        <h4 className="font-extrabold text-slate-800 text-sm flex items-center gap-2">
                          <span>{badge.name}</span>
                          {isUnlocked && (
                            <span className="px-2 py-0.5 bg-yellow-400 text-slate-900 border border-yellow-500 font-black text-[9px] uppercase rounded">
                              Unlocked!
                            </span>
                          )}
                        </h4>
                        <p className="text-slate-500 text-xs font-semibold mt-1">{badge.desc}</p>
                      </div>
                    </div>
                  );
                })}
              </div>
            </div>
          )}

          {/* TAB 3: sticker point shop */}
          {activeTab === "stickers" && (
            <div>
              <p className="text-slate-500 text-xs font-bold uppercase tracking-wider mb-6">
                ✨ Lock in your hard-earned point stars to purchase digital sticker badges:
              </p>

              <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
                {stickerStore.map((st) => {
                  const alreadyBought = unlockedStickers.includes(st.id);
                  return (
                    <div
                      key={st.id}
                      className={`p-5 rounded-[2rem] border-2 text-center flex flex-col justify-between items-center transition-all ${
                        alreadyBought ? "bg-emerald-50 border-emerald-300" : "bg-slate-50 border-slate-200"
                      }`}
                    >
                      <div className="flex flex-col items-center">
                        <span className="text-5xl mb-3 select-none filter drop-shadow-sm">{st.emoji}</span>
                        <h4 className="font-extrabold text-slate-800 text-sm">{st.name}</h4>
                        <p className="text-slate-500 text-[11px] font-semibold mt-1 leading-tight">{st.desc}</p>
                      </div>

                      <div className="mt-4 w-full">
                        {alreadyBought ? (
                          <div className="py-1 px-4 bg-emerald-100 text-emerald-800 border border-emerald-200 text-xs font-black rounded-full block uppercase">
                            ✓ Redeemed!
                          </div>
                        ) : (
                          <button
                            onClick={() => buySticker(st.id, st.cost)}
                            className="w-full py-1.5 px-4 bg-purple-600 hover:bg-purple-700 text-white font-black text-xs rounded-full border-b-2 border-purple-800 active:scale-95 transition-all text-center flex justify-center items-center gap-1 cursor-pointer"
                          >
                            <span>Buy for {st.cost}</span>
                            <span className="text-yellow-400">⭐</span>
                          </button>
                        )}
                      </div>
                    </div>
                  );
                })}
              </div>
            </div>
          )}

          {/* TAB 4: Gemini integrated bot chat */}
          {activeTab === "chat" && (
            <div>
              <TiffinBuddyChat onAddPoints={onAddPoints} />
            </div>
          )}

        </div>

      </div>
    </section>
  );
}
