import React, { useState } from "react";
import { motion, AnimatePresence } from "motion/react";
import { ChildProfile, ParentSettings } from "../types";
import { ShieldCheck, Pause, Play, Download, CreditCard, UserPlus, Gift, MapPin, Plus, Trash2, Heart, RefreshCw } from "lucide-react";

interface ParentDashboardProps {
  settings: ParentSettings;
  profiles: ChildProfile[];
  onToggleSubscription: () => void;
  onUpdateProfiles: (nextProfiles: ChildProfile[]) => void;
  onAddPoints: (pts: number) => void;
}

export default function ParentDashboard({ settings, profiles, onToggleSubscription, onUpdateProfiles, onAddPoints }: ParentDashboardProps) {
  const [activeTab, setActiveTab] = useState<"subscriptions" | "profiles" | "payments" | "referral">("profiles");
  
  // Local states for child editing form modal
  const [showAddForm, setShowAddForm] = useState(false);
  const [newChildName, setNewChildName] = useState("");
  const [newChildAge, setNewChildAge] = useState<number>(6);
  const [newChildAllergy, setNewChildAllergy] = useState("");
  const [newChildPreference, setNewChildPreference] = useState("");

  const [lastReferralMsg, setLastReferralMsg] = useState<string | null>(null);

  // Profile forms triggers
  const handleAddProfile = (e: React.FormEvent) => {
    e.preventDefault();
    if (!newChildName.trim()) return;

    const allergies = newChildAllergy.split(",").map(a => a.trim()).filter(Boolean);
    const preferences = newChildPreference.split(",").map(p => p.trim()).filter(Boolean);

    const nextChild: ChildProfile = {
      id: `child-${Date.now()}`,
      name: setNewChildNameText(newChildName),
      age: newChildAge,
      school: "Little Stars Academy",
      grade: `Class ${newChildAge - 5 >= 1 ? newChildAge - 5 : "UKG"}`,
      allergies,
      preferences,
      avatar: {
        hair: "spiky",
        glasses: "none",
        shirt: "orange",
        bag: "backpack"
      },
      badges: [],
      points: 200
    };

    onUpdateProfiles([...profiles, nextChild]);
    
    // Reset form states
    setNewChildName("");
    setNewChildAge(6);
    setNewChildAllergy("");
    setNewChildPreference("");
    setShowAddForm(false);
    onAddPoints(100); // Reward active addition
  };

  // Naming formatting
  const setNewChildNameText = (input: string) => {
    return input.trim().charAt(0).toUpperCase() + input.trim().slice(1);
  };

  const handleRemoveProfile = (id: string) => {
    if (profiles.length <= 1) {
      alert("At least one child profile must be configured for subscriptions. 🥪");
      return;
    }
    if (confirm("Are you sure you want to remove this child profile?")) {
      onUpdateProfiles(profiles.filter((p) => p.id !== id));
    }
  };

  const shareReferral = () => {
    navigator.clipboard.writeText(`Hey join TinyTiffin! Healthy school lunches made fun! Use my code: ${settings.referralCode} to get 1 week FREE! 🎉`);
    setLastReferralMsg("Referral promo code copied to your clipboard! Share it on WhatsApp for rewards! 📱🎉");
    onAddPoints(50);
    setTimeout(() => setLastReferralMsg(null), 4000);
  };

  // Delivery tracker visual pipeline
  const renderDeliveryProgressBar = () => {
    const steps = [
      { key: "Pending", label: "Preparation", icon: "🍳" },
      { key: "Dispatched", label: "Dispatched", icon: "📦" },
      { key: "Out for Delivery", label: "With Tiffin Rider", icon: "🚴" },
      { key: "Delivered", label: "At school bench", icon: "🎒" }
    ];

    const curStatus = settings.subscriptionPaused ? "Paused" : settings.deliveryStatus;

    return (
      <div className="bg-slate-50 border-2 border-slate-200 rounded-2xl p-6 mt-6">
        <div className="flex items-center justify-between mb-4">
          <h4 className="font-extrabold text-sm text-slate-700 tracking-wide uppercase flex items-center gap-2">
            <MapPin className="w-4 h-4 text-orange-500" />
            <span>Today's Lunchbox tracker pipeline</span>
          </h4>
          <span className={`px-3 py-1 rounded-full text-xs font-black uppercase ${
            curStatus === "Delivered" ? "bg-emerald-100 text-emerald-800" :
            curStatus === "Paused" ? "bg-red-100 text-red-800" : "bg-sky-100 text-sky-800 animate-pulse"
          }`}>
            Status: {curStatus}
          </span>
        </div>

        {curStatus === "Paused" ? (
          <p className="text-xs text-rose-500 font-semibold text-center py-4 bg-rose-50 border border-rose-200 rounded-xl">
            ⏸️ Delivery paused due to subscription timeout. Resume subscription below to restart daily delivery tracking.
          </p>
        ) : (
          <div className="grid grid-cols-4 gap-2 relative mt-4">
            
            {/* Horizontal connection line layout decoration */}
            <div className="absolute top-5 left-[12.5%] right-[12.5%] h-1 bg-slate-200 -z-5"></div>

            {steps.map((st, idx) => {
              // Simple checker to see progress depth
              const statusWeights: Record<string, number> = { "Pending": 0, "Dispatched": 1, "Out for Delivery": 2, "Delivered": 3 };
              const isCurrent = curStatus === st.key;
              const isCompleted = statusWeights[curStatus] >= statusWeights[st.key];

              return (
                <div key={st.key} className="text-center relative">
                  <div className={`w-10 h-10 mx-auto rounded-full border-2 flex items-center justify-center transition-all ${
                    isCurrent ? "bg-sky-400 border-sky-600 ring-4 ring-sky-100" :
                    isCompleted ? "bg-emerald-400 border-emerald-600 text-white" : "bg-white border-slate-200 text-slate-400"
                  }`}>
                    <span className="text-lg leading-none">{st.icon}</span>
                  </div>
                  <span className="block text-[10px] font-bold text-slate-550 uppercase tracking-tight mt-2">
                    {st.label}
                  </span>
                </div>
              );
            })}
          </div>
        )}
      </div>
    );
  };

  return (
    <section id="parent-mode" className="py-16 bg-orange-100/40 px-4 md:px-8 border-b-8 border-dashed border-orange-200 scroll-mt-6">
      <div className="max-w-6xl mx-auto bg-white rounded-[3rem] border-8 border-orange-200 overflow-hidden shadow-xl">
        
        {/* Parent Portal Header banner */}
        <div className="bg-orange-400 text-white p-6 md:p-8 flex flex-col md:flex-row justify-between items-center gap-4">
          <div className="flex items-center gap-3">
            <span className="text-5xl">🛡️</span>
            <div>
              <h2 className="text-2xl md:text-3xl font-black tracking-tight uppercase">Parent Security Hub</h2>
              <p className="text-orange-50 font-semibold text-xs md:text-sm">
                Plan allergens, configure subscription holds, generate invoice receipts & claim referral credits securely.
              </p>
            </div>
          </div>
          <div className="px-4 py-1.5 bg-white text-orange-600 font-extrabold text-xs rounded-full border border-orange-300 shadow">
            Certified ISO 22000 Hygiene Standard
          </div>
        </div>

        {/* Tab Selector */}
        <div className="grid grid-cols-2 lg:grid-cols-4 border-b-4 border-slate-100 bg-slate-50">
          <button
            onClick={() => setActiveTab("profiles")}
            className={`py-3 md:py-4 px-2.5 text-center text-xs md:text-sm font-black transition-all border-r border-b md:border-b-0 border-slate-200/60 flex justify-center items-center gap-1.5 cursor-pointer ${
              activeTab === "profiles" ? "bg-white text-orange-500 border-b-4 border-b-orange-400!" : "text-slate-600 hover:bg-slate-100"
            }`}
          >
            <UserPlus className="w-4 h-4 text-orange-500" />
            <span>1. Profiles ({profiles.length})</span>
          </button>
          
          <button
            onClick={() => setActiveTab("subscriptions")}
            className={`py-3 md:py-4 px-2.5 text-center text-xs md:text-sm font-black transition-all border-r border-b md:border-b-0 border-slate-200/60 flex justify-center items-center gap-1.5 cursor-pointer ${
              activeTab === "subscriptions" ? "bg-white text-orange-500 border-b-4 border-b-orange-400!" : "text-slate-600 hover:bg-slate-100"
            }`}
          >
            {settings.subscriptionPaused ? (
              <Play className="w-4 h-4 text-emerald-500 fill-emerald-100" />
            ) : (
              <Pause className="w-4 h-4 text-red-500 fill-red-100" />
            )}
            <span>2. Status: {settings.subscriptionPaused ? "Paused" : "Active"}</span>
          </button>

          <button
            onClick={() => setActiveTab("payments")}
            className={`py-3 md:py-4 px-2.5 text-center text-xs md:text-sm font-black transition-all border-r border-slate-200/60 flex justify-center items-center gap-1.5 cursor-pointer ${
              activeTab === "payments" ? "bg-white text-orange-400 border-b-4 border-b-orange-400!" : "text-slate-600 hover:bg-slate-100"
            }`}
          >
            <CreditCard className="w-4 h-4 text-slate-500" />
            <span>3. Billing</span>
          </button>

          <button
            onClick={() => setActiveTab("referral")}
            className={`py-3 md:py-4 px-2.5 text-center text-xs md:text-sm font-black transition-all flex justify-center items-center gap-1.5 cursor-pointer ${
              activeTab === "referral" ? "bg-white text-orange-400 border-b-4 border-b-orange-400!" : "text-slate-600 hover:bg-slate-100"
            }`}
          >
            <Gift className="w-4 h-4 text-red-500" />
            <span>4. Referrals</span>
          </button>
        </div>

        {/* Tab Body */}
        <div className="p-6 md:p-8">
          
          {/* TAB 1: CHILD PROFILES & ALLERGENS */}
          {activeTab === "profiles" && (
            <div>
              <div className="flex flex-col sm:flex-row items-center justify-between gap-4 mb-6">
                <div>
                  <h3 className="text-lg font-black text-slate-800 uppercase">Enrolled Children</h3>
                  <p className="text-slate-550 text-xs font-semibold">Toggles safety alerts and allergen profiles for your kids instantly.</p>
                </div>
                <button
                  onClick={() => setShowAddForm(!showAddForm)}
                  className="px-4 py-2 bg-orange-500 hover:bg-orange-600 text-white font-black text-xs rounded-full border-b-2 border-orange-700 active:scale-95 transition-all text-center flex items-center justify-center gap-1.5 cursor-pointer"
                >
                  <Plus className="w-4 h-4" />
                  <span>{showAddForm ? "Close Form" : "Add New Profile"}</span>
                </button>
              </div>

              {/* Add New Child Form Block */}
              <AnimatePresence>
                {showAddForm && (
                  <motion.form
                    initial={{ opacity: 0, height: 0 }}
                    animate={{ opacity: 1, height: "auto" }}
                    exit={{ opacity: 0, height: 0 }}
                    onSubmit={handleAddProfile}
                    className="bg-slate-50 rounded-2xl border-2 border-orange-100 p-5 mb-8 flex flex-col gap-4 text-slate-700"
                  >
                    <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                      <div>
                        <label className="block text-xs font-black uppercase text-slate-500 tracking-wider mb-1">Child's Name</label>
                        <input
                          type="text"
                          required
                          value={newChildName}
                          onChange={(e) => setNewChildName(e.target.value)}
                          placeholder="e.g. Aryan"
                          className="w-full bg-white border border-slate-250 focus:border-orange-400 rounded-xl px-3 py-1.5 text-xs text-slate-800 font-semibold focus:outline-none"
                        />
                      </div>
                      <div>
                        <label className="block text-xs font-black uppercase text-slate-500 tracking-wider mb-1">Age (Years)</label>
                        <select
                          value={newChildAge}
                          onChange={(e) => setNewChildAge(Number(e.target.value))}
                          className="w-full bg-white border border-slate-250 focus:border-orange-400 rounded-xl px-3 py-1.5 text-xs text-slate-800 font-semibold focus:outline-none"
                        >
                          {[3, 4, 5, 6, 7, 8, 9, 10, 11].map((a) => (
                            <option key={a} value={a}>{a} Years Old</option>
                          ))}
                        </select>
                      </div>
                    </div>

                    <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                      <div>
                        <label className="block text-xs font-black uppercase text-slate-500 tracking-wider mb-1">Allergies (comma separated)</label>
                        <input
                          type="text"
                          value={newChildAllergy}
                          onChange={(e) => setNewChildAllergy(e.target.value)}
                          placeholder="e.g. Peanuts, Gluten"
                          className="w-full bg-white border border-slate-250 focus:border-orange-400 rounded-xl px-3 py-1.5 text-xs text-slate-800 font-semibold focus:outline-none"
                        />
                      </div>
                      <div>
                        <label className="block text-xs font-black uppercase text-slate-500 tracking-wider mb-1">Preferences (comma separated)</label>
                        <input
                          type="text"
                          value={newChildPreference}
                          onChange={(e) => setNewChildPreference(e.target.value)}
                          placeholder="e.g. Extra Fruit, Less Sours"
                          className="w-full bg-white border border-slate-250 focus:border-orange-400 rounded-xl px-3 py-1.5 text-xs text-slate-800 font-semibold focus:outline-none"
                        />
                      </div>
                    </div>

                    <div className="flex justify-end gap-2.5 mt-2">
                      <button
                        type="button"
                        onClick={() => setShowAddForm(false)}
                        className="p-1 px-4 text-xs font-bold text-slate-400 hover:text-slate-600 bg-slate-200/50 rounded-xl hover:bg-slate-200"
                      >
                        Cancel
                      </button>
                      <button
                        type="submit"
                        className="px-5 py-1.5 bg-orange-500 hover:bg-orange-600 text-white font-black text-xs rounded-xl"
                      >
                        Save Profile (+100⭐)
                      </button>
                    </div>
                  </motion.form>
                )}
              </AnimatePresence>

              {/* Profiles details list */}
              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                {profiles.map((child) => (
                  <div key={child.id} className="p-5 border-2 border-slate-200 bg-white rounded-3xl relative flex flex-col justify-between shadow-sm">
                    
                    {/* Delete button option */}
                    <button
                      onClick={() => handleRemoveProfile(child.id)}
                      className="absolute top-4 right-4 text-slate-400 hover:text-tomato-red transition-colors cursor-pointer"
                      title="Delete this child profile"
                    >
                      <Trash2 className="w-4 h-4" />
                    </button>

                    <div>
                      {/* Avatar face snapshot representation */}
                      <div className="flex items-center gap-4.5 mb-4">
                        <span className="text-4xl p-2 bg-sky-50 rounded-2xl border border-sky-100 select-none">
                          {child.avatar.hair === "curly" ? "👩‍🦱" : child.avatar.hair === "ponytail" ? "👧" : child.avatar.hair === "cap" ? "👲" : "👱‍♂️"}
                        </span>
                        <div>
                          <h4 className="font-extrabold text-slate-800 text-md">{child.name}</h4>
                          <span className="text-xs text-slate-500 font-bold block">{child.school}</span>
                        </div>
                      </div>

                      {/* Nutrient Allergies items */}
                      <div className="space-y-2 text-xs">
                        <div className="flex items-start gap-1 justify-between py-1.5 border-b border-slate-100">
                          <span className="font-bold text-slate-500 uppercase tracking-widest">Age / Grade:</span>
                          <span className="font-extrabold text-slate-750">{child.age} Yrs old • {child.grade}</span>
                        </div>

                        <div className="flex items-start gap-1 justify-between py-1.5 border-b border-slate-100">
                          <span className="font-bold text-slate-500 uppercase tracking-widest flex items-center gap-1">
                            <span className="text-tomato-red">⚠️</span> Allergens:
                          </span>
                          <div className="flex flex-wrap gap-1 justify-end max-w-[180px]">
                            {child.allergies.length === 0 ? (
                              <span className="text-emerald-600 font-extrabold uppercase text-[10px]">✓ None Reported</span>
                            ) : (
                              child.allergies.map((alg) => (
                                <span key={alg} className="px-1.5 py-0.5 bg-red-100 text-red-800 text-[9.5px] font-black uppercase rounded border border-red-200">
                                  {alg}
                                </span>
                              ))
                            )}
                          </div>
                        </div>

                        <div className="flex items-start gap-1 justify-between py-1.5">
                          <span className="font-bold text-slate-500 uppercase tracking-widest flex items-center gap-1">
                            <Heart className="w-3.5 h-3.5 text-emerald-500 fill-emerald-100" /> Preferences:
                          </span>
                          <div className="flex flex-wrap gap-1 justify-end max-w-[180px]">
                            {child.preferences.length === 0 ? (
                              <span className="text-slate-400 font-semibold italic">No custom preference</span>
                            ) : (
                              child.preferences.map((pref) => (
                                <span key={pref} className="px-1.5 py-0.5 bg-sky-100 text-sky-850 text-[9.5px] font-black uppercase rounded border border-sky-200">
                                  {pref}
                                </span>
                              ))
                            )}
                          </div>
                        </div>

                      </div>
                    </div>

                    <div className="mt-4 pt-3 border-t border-dashed border-slate-200 text-[10px] text-slate-400 font-black tracking-wide uppercase">
                      Child-mode points earned: <span className="text-emerald-500 font-extrabold">{child.points} ⭐</span>
                    </div>

                  </div>
                ))}
              </div>

              {/* Delivery Tracker rendering for profiles */}
              {renderDeliveryProgressBar()}

            </div>
          )}

          {/* TAB 2: SUBSCRIPTION HOLD */}
          {activeTab === "subscriptions" && (
            <div className="max-w-xl mx-auto text-center space-y-6 py-6">
              
              <div className="w-20 h-20 bg-orange-100/70 text-orange-500 rounded-full flex items-center justify-center mx-auto text-4xl border-2 border-orange-200">
                {settings.subscriptionPaused ? "⏸️" : "🚀"}
              </div>

              <div>
                <h3 className="text-xl font-black text-slate-800 uppercase">Subscription holds & scheduling</h3>
                <p className="text-slate-500 text-sm font-semibold mt-1">
                  We understand calendar surprises occur! Pause your subscription anytime without paying cancellation charges. We'll carry forward unused balance credits automatically.
                </p>
              </div>

              <div className="p-4 bg-slate-50 rounded-2xl border-2 border-slate-200 flex flex-col gap-2.5 text-left text-xs text-slate-700">
                <div className="flex justify-between font-bold">
                  <span>Current Subscription Status:</span>
                  <span className={`font-black uppercase ${
                    settings.subscriptionPaused ? "text-rose-500 bg-rose-50 px-2 rounded" : "text-emerald-500 bg-emerald-50 px-2 rounded"
                  }`}>
                    {settings.subscriptionPaused ? "⏸️ Suspended on Hold" : "🚀 Active Daily Hand-delivered"}
                  </span>
                </div>
                <div className="flex justify-between font-bold">
                  <span>Delivery destination bench:</span>
                  <span className="font-extrabold text-slate-900">Delhi Public School & Little Stars Classroom</span>
                </div>
              </div>

              {/* Toggle Pause subscription button */}
              <button
                onClick={onToggleSubscription}
                className={`py-3.5 px-8 text-white font-black text-sm rounded-2xl border-b-4 transition-all uppercase flex items-center justify-center gap-2 mx-auto cursor-pointer ${
                  settings.subscriptionPaused 
                    ? "bg-emerald-500 hover:bg-emerald-600 border-emerald-700" 
                    : "bg-rose-500 hover:bg-rose-600 border-rose-700"
                }`}
              >
                {settings.subscriptionPaused ? (
                  <>
                    <Play className="w-5 h-5 fill-white" />
                    <span>Resume Daily School delivery</span>
                  </>
                ) : (
                  <>
                    <Pause className="w-5 h-5 fill-white" />
                    <span>Pause subscription hold</span>
                  </>
                )}
              </button>

              <p className="text-[11px] font-bold text-slate-400">
                Resuming or pausing synchronizes in our delivery rider's database instantly.
              </p>
            </div>
          )}

          {/* TAB 3: RECEIPT INVOICES LISTING */}
          {activeTab === "payments" && (
            <div className="space-y-4">
              <div className="flex items-center justify-between">
                <h3 className="text-lg font-black text-slate-800 uppercase">Payment & Billing statements</h3>
                <span className="text-xs font-black text-emerald-500">✓ All Bills Cleared</span>
              </div>

              <div className="bg-slate-50 border-2 border-slate-200 rounded-[2rem] p-6 max-w-2xl mx-auto flex flex-col md:flex-row items-center gap-6 justify-between transform hover:scale-[1.01] transition-transform">
                <div className="flex items-center gap-4">
                  <span className="text-4xl bg-orange-100 p-3 rounded-2xl select-none text-orange-500 font-extrabold">🧾</span>
                  <div>
                    <h4 className="font-extrabold text-slate-800 text-sm">Monthly Subscription Recharge Invoice</h4>
                    <span className="text-xs text-slate-500 font-bold block mt-0.5">Billing day: {settings.lastPaymentDate} via UPI/Razorpay</span>
                  </div>
                </div>

                <div className="text-center md:text-right w-full md:w-auto">
                  <span className="text-emerald-600 font-black text-xl block">{settings.lastPaymentAmount}</span>
                  <button
                    onClick={() => {
                      onAddPoints(20);
                      alert("Downloaded receipt successfully as PDF! invoice.pdf saved.");
                    }}
                    className="mt-2 py-1 px-4 border border-slate-300 bg-white hover:bg-slate-50 rounded-full text-[11px] font-black text-slate-600 flex items-center justify-center gap-1 mx-auto md:mr-0 cursor-pointer"
                  >
                    <Download className="w-3.5 h-3.5" />
                    <span>Receipt PDF</span>
                  </button>
                </div>
              </div>

              <p className="text-xs text-slate-400 text-center font-bold mt-4">
                Payments secured with 256-bit AES industry standard gateway.
              </p>
            </div>
          )}

          {/* TAB 4: FRIEND REFERRAL SYSTEM */}
          {activeTab === "referral" && (
            <div className="max-w-xl mx-auto text-center space-y-6 py-4">
              
              <div className="w-20 h-20 bg-red-50 text-red-500 rounded-full flex items-center justify-center mx-auto text-4xl border-2 border-red-100">
                🎁
              </div>

              <div>
                <h3 className="text-xl font-black text-slate-800 uppercase">Saves Money with Tiffin Friends!</h3>
                <p className="text-slate-500 text-sm font-semibold mt-1">
                  Share your exclusive parent promotional code below. When your school friend joins our subscriber list, **both** parents receive 1 free week subscription (Worth ₹450) credited instantly!
                </p>
              </div>

              <div className="bg-sky-50 border-2 border-sky-200 p-4 rounded-2xl flex items-center gap-4 justify-between max-w-sm mx-auto">
                <div>
                  <span className="text-[10px] uppercase font-black tracking-normal text-sky-500 block">Your promo Code</span>
                  <span className="font-black text-lg text-slate-800 select-all block mt-0.5">{settings.referralCode}</span>
                </div>
                <button
                  onClick={shareReferral}
                  className="py-2 px-5 bg-sky-400 hover:bg-sky-500 text-white font-extrabold text-xs rounded-full cursor-pointer"
                >
                  Share Code
                </button>
              </div>

              {/* Friends referrals count indicator */}
              <div className="text-xs font-bold text-slate-500">
                Successfully Joined Friends: <span className="text-emerald-500 font-extrabold text-sm">{settings.referredFriendsCount} Friends</span> • Credits earned: ₹{settings.referredFriendsCount * 450}
              </div>

              {lastReferralMsg && (
                <p className="text-xs text-emerald-600 font-bold bg-emerald-50 border border-emerald-200 p-2.5 rounded-xl">
                  ✓ {lastReferralMsg}
                </p>
              )}

            </div>
          )}

        </div>

      </div>
    </section>
  );
}
