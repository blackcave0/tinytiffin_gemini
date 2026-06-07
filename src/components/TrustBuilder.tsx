import React, { useState } from "react";
import { motion } from "motion/react";
import { ShieldCheck, Clock, Award, CheckCircle, Star, Sparkles, Building2 } from "lucide-react";

export default function TrustBuilder() {
  const [activeTestimonial, setActiveTestimonial] = useState(0);

  const benefits = [
    {
      icon: "🕒",
      title: "Saves Morning Time",
      desc: "Stop rushing at 6:00 AM! Sleep in a little longer while our premium chefs hand-prepare nutritious, packing assembly warm meals.",
      color: "border-amber-200 bg-amber-50"
    },
    {
      icon: "🥗",
      title: "Balanced Nutrition",
      desc: "Vitamins, fiber & proteins correctly formulated! No cheap refined oils or excessive salts. Full of energetic playground goodness.",
      color: "border-sky-205 bg-sky-50"
    },
    {
      icon: "🚚",
      title: "School-desk Delivery",
      desc: "Delivered strictly before the morning recess bell is sounded. Our background-verified tiffin riders place boxes right in child classrooms.",
      color: "border-emerald-200 bg-emerald-50"
    }
  ];

  const hygieneCredentials = [
    { title: "Fresh Ingredients Daily", desc: "No cold-room storage. All veggies sourced clean at 4:30 AM daily.", emoji: "🥕" },
    { title: "Surgical Kitchen Sanitizing", desc: "Our chefs operate under dual air-showers with medical-grade caps & gloves.", emoji: "🧼" },
    { title: "Food Grade BPA-Free Packets", desc: "Insulated surgical-leak-proof boxes keep foods hot & chemical-free.", emoji: "🍱" },
    { title: "On-Time recurrent delivery", desc: "Recess bells can be strict! We arrive 20 mins early to guarantee safety desk setups.", emoji: "⏰" }
  ];

  const testimonials = [
    {
      quote: "My son Aryan used to bring back full untouched parathas from school. Ever since subscribing to TinyTiffin, he shows off his empty bento container with pride! Highly recommend to busy parents.",
      author: "Pooja Sharma",
      role: "Mother of Aryan (Class 2, DPS)",
      stars: 5,
      avatar: "👩‍🍼"
    },
    {
      quote: "Recess delivery is extremely reliable. Food is brought under strict sanitization passes before kids stream onto benches. Our students actually discuss vitamins now!",
      author: "Dr. Sunita Mehta",
      role: "Principal, Little Stars Academy",
      stars: 5,
      avatar: "👩‍🏫"
    },
    {
      quote: "Button Idlies with chutney are my absolute favorite! Also Captain Carrot is super cool and taught me why I can jump so high in sports class!",
      author: "Kabir Sri",
      role: "Age 8, Happy TinyTiffin Subscriber",
      stars: 5,
      avatar: "👦"
    }
  ];

  const nextTestimonial = () => {
    setActiveTestimonial((prev) => (prev + 1) % testimonials.length);
  };

  return (
    <div className="space-y-16 py-12">
      
      {/* SECTION 1: Why Parents Love Us */}
      <section id="why-parents-love-us" className="px-4 md:px-8 max-w-6xl mx-auto scroll-mt-6">
        <div className="text-center max-w-2xl mx-auto mb-12">
          <motion.div 
            initial={{ opacity: 0, scale: 0.9 }}
            whileInView={{ opacity: 1, scale: 1 }}
            viewport={{ once: true }}
            className="inline-flex items-center gap-1.5 px-3 py-1 bg-amber-100 border-2 border-amber-300 text-yellow-805 rounded-full font-bold text-xs uppercase mb-3"
          >
            <ShieldCheck className="w-3.5 h-3.5 text-yellow-600" />
            <span>Parent approved reliability 🛡️</span>
          </motion.div>
          <h2 className="text-3xl md:text-5xl font-black text-slate-800 tracking-tight">
            Why Parents Love Us!
          </h2>
          <p className="text-slate-500 mt-2 font-semibold text-sm">
            Designed for convenience, health, and absolute safety so busy moms can experience morning tranquility.
          </p>
        </div>

        {/* Benefits cards grid */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          {benefits.map((b, idx) => (
            <motion.div
              key={b.title}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: idx * 0.1 }}
              whileHover={{ scale: 1.03 }}
              className={`p-6 rounded-[2rem] border-4 ${b.color} flex flex-col justify-between shadow-sm`}
            >
              <div>
                <span className="text-5xl block select-none mb-4">{b.icon}</span>
                <h3 className="font-black text-lg text-slate-800 uppercase tracking-wide">{b.title}</h3>
                <p className="text-slate-600 text-xs md:text-sm mt-2 font-semibold leading-relaxed">
                  {b.desc}
                </p>
              </div>
              <div className="mt-4 text-[10px] uppercase font-black text-slate-400 tracking-wider">
                ✓ Premium Quality Gurantee
              </div>
            </motion.div>
          ))}
        </div>
      </section>

      {/* SECTION 2: Safety & Hygiene */}
      <section id="safety-kitchen" className="py-16 bg-gradient-to-tr from-sky-50 to-white overflow-hidden px-4 md:px-8 border-y-8 border-dashed border-sky-100">
        <div className="max-w-6xl mx-auto grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">
          
          {/* Chef kitchen text description */}
          <div className="lg:col-span-6 space-y-6">
            <motion.div 
              initial={{ opacity: 0 }}
              whileInView={{ opacity: 1 }}
              className="inline-flex items-center gap-1.5 px-3 py-1 bg-sky-100 border-2 border-sky-300 text-sky-800 rounded-full font-bold text-xs uppercase"
            >
              <Award className="w-4 h-4 text-sky-500" />
              <span>Zero-compromise safety standards Certified</span>
            </motion.div>

            <h2 className="text-3xl md:text-4xl font-black text-slate-800 leading-tight">
              Safety & Hygiene First! 🧑‍🍳🍽️
            </h2>
            
            <p className="text-slate-600 font-semibold text-xs md:text-sm leading-relaxed max-w-xl">
              We operate under dual air-showers with medical-grade caps & gloves to ensure clean packaging. No third-party cooks. All meals prepared in our state-of-the-art kitchen facility under the supervision of pediatrician dietary doctors.
            </p>

            <div className="grid grid-cols-2 gap-4 pt-2">
              <div className="p-4 bg-white rounded-2xl border border-slate-205">
                <span className="font-extrabold text-2xl text-emerald-500 block">5⭐</span>
                <span className="text-[10px] font-black text-slate-400 block uppercase mt-0.5">FSSAI Gold Rating</span>
              </div>
              <div className="p-4 bg-white rounded-2xl border border-slate-250">
                <span className="font-extrabold text-2xl text-sky-500 block">BPA-Free</span>
                <span className="text-[10px] font-black text-slate-400 block uppercase mt-0.5">Non-toxic insulation boxes</span>
              </div>
            </div>
          </div>

          {/* Core hygiene checkpoints timeline */}
          <div className="lg:col-span-6 bg-white border-4 border-slate-200 rounded-[2.5rem] p-6 md:p-8 shadow-sm">
            <h3 className="font-black text-sm text-slate-700 uppercase tracking-widest mb-6 flex items-center gap-1">
              <span>🛡️ Kitchen Credentials Checkpoints</span>
            </h3>

            <div className="space-y-4">
              {hygieneCredentials.map((hc, idx) => (
                <div key={idx} className="flex gap-4 items-start pb-4 border-b border-slate-100 last:border-0 last:pb-0">
                  <span className="text-3xl p-1 bg-slate-50 border border-slate-150 rounded-xl select-none shrink-0">
                    {hc.emoji}
                  </span>
                  <div>
                    <h4 className="font-extrabold text-slate-800 text-sm">{hc.title}</h4>
                    <p className="text-slate-500 text-xs font-semibold mt-0.5 leading-relaxed">{hc.desc}</p>
                  </div>
                </div>
              ))}
            </div>

          </div>

        </div>
      </section>

      {/* SECTION 3: Testimonials Slider */}
      <section id="testimonials" className="px-4 md:px-8 max-w-5xl mx-auto scroll-mt-6">
        <div className="bg-gradient-to-br from-amber-50 to-orange-50 border-4 border-amber-200 rounded-[2.5rem] p-6 md:p-10 text-center relative overflow-hidden shadow-inner">
          <span className="absolute top-4 right-6 text-2xl select-none animate-pulse">⭐</span>
          
          <div className="flex flex-col items-center max-w-2xl mx-auto">
            
            {/* Visual Stars */}
            <div className="flex gap-1 mb-4">
              {Array.from({ length: testimonials[activeTestimonial].stars }).map((_, i) => (
                <Star key={i} className="w-5 h-5 fill-yellow-400 text-yellow-500" />
              ))}
            </div>

            {/* Quote block */}
            <p className="text-slate-700 font-extrabold text-md md:text-lg italic leading-relaxed">
              "{testimonials[activeTestimonial].quote}"
            </p>

            {/* Author info */}
            <div className="mt-6 flex items-center gap-3">
              <span className="text-4xl select-none">{testimonials[activeTestimonial].avatar}</span>
              <div className="text-left">
                <span className="block font-black text-slate-800 text-sm leading-none">{testimonials[activeTestimonial].author}</span>
                <span className="text-[10px] font-bold text-slate-500 uppercase mt-1 block">{testimonials[activeTestimonial].role}</span>
              </div>
            </div>

            <button
              onClick={nextTestimonial}
              className="mt-8 px-5 py-1.5 bg-white border border-slate-200 rounded-full text-xs font-black text-slate-600 shadow-sm hover:bg-slate-50 active:scale-95 transition-all cursor-pointer flex items-center gap-1"
            >
              <span>Next Review →</span>
              <Sparkles className="w-3 text-yellow-500 animate-spin" />
            </button>
          </div>

        </div>
      </section>

      {/* SECTION 4: School Partners Indicators */}
      <section id="partners" className="px-4 md:px-8 max-w-6xl mx-auto pb-6 scroll-mt-6">
        <div className="text-center max-w-xl mx-auto mb-8">
          <h3 className="font-extrabold text-sm text-slate-400 uppercase tracking-widest flex items-center justify-center gap-1.5">
            <Building2 className="w-4 h-4 text-slate-400" /> Authorized School Partners Setup
          </h3>
          <p className="text-slate-450 text-[11px] font-bold mt-1 uppercase">
            Recess Delivery desk setup enabled inside these premium school circles:
          </p>
        </div>

        <div className="grid grid-cols-2 md:grid-cols-4 gap-4 text-center">
          {["Delhi Public School", "Ryan International School", "Lotus Valley School", "St. Xavier's Academy"].map((school, i) => (
            <div key={i} className="p-4 bg-slate-50 border border-slate-200 rounded-2xl flex flex-col items-center justify-center gap-1 transform hover:scale-[1.02] transition-transform shadow-sm">
              <span className="text-3xl select-none">🏫</span>
              <span className="font-black text-slate-800 text-xs uppercase leading-tight mt-1">{school}</span>
              <span className="text-[9px] font-bold text-emerald-600 uppercase tracking-widest mt-0.5">✓Recess Authorized</span>
            </div>
          ))}
        </div>
      </section>

    </div>
  );
}
