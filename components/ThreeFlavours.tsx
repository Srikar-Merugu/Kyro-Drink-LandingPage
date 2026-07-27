"use client";

import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { Sparkles, ArrowRight, X, Check } from "lucide-react";

interface Flavour {
  id: string;
  name: string;
  badge: string;
  accentColor: string;
  glowClass: string;
  videoSrc: string;
  tagline: string;
  notes: string[];
  description: string;
  calories: string;
  caffeine: string;
  volume: string;
}

const FLAVOURS: Flavour[] = [
  {
    id: "lime-spark",
    name: "Lime Spark",
    badge: "CRISP & MINTY",
    accentColor: "#10B981",
    glowClass: "group-hover:shadow-[0_20px_60px_rgba(16,185,129,0.5)]",
    videoSrc: "/videos/lemon.mp4",
    tagline: "Zesty Tahitian Lime & Fresh Spearmint",
    notes: ["Tahitian Lime", "Fresh Spearmint", "Glacial Water"],
    description: "An explosive blast of fresh lime zest paired with crushed spearmint. Clean, ultra-refreshing, and invigorating.",
    calories: "5 Cal",
    caffeine: "80mg",
    volume: "355ml",
  },
  {
    id: "citrus-orange",
    name: "Citrus Orange",
    badge: "SUNSHINE CITRUS",
    accentColor: "#FFB300",
    glowClass: "group-hover:shadow-[0_20px_60px_rgba(255,179,0,0.5)]",
    videoSrc: "/videos/orange.mp4",
    tagline: "Valencia & Blood Orange Infusion",
    notes: ["Valencia Orange", "Blood Orange", "Monk Fruit"],
    description: "Sun-ripened Mediterranean citrus juice infused with bitter orange notes. Bright, sweet, and bursting with energy.",
    calories: "5 Cal",
    caffeine: "80mg",
    volume: "355ml",
  },
  {
    id: "wild-berry",
    name: "Wild Berry",
    badge: "BERRY EXPLOSION",
    accentColor: "#FFB6C1",
    glowClass: "group-hover:shadow-[0_20px_60px_rgba(255,182,193,0.5)]",
    videoSrc: "/videos/pineapple.mp4",
    tagline: "Blackberry & Acai Superblend",
    notes: ["Wild Blackberry", "Nordic Acai", "Elderberry"],
    description: "A berry punch of hand-harvested blackberries and Nordic acai. Deeply satisfying with a crisp sparkling finish.",
    calories: "5 Cal",
    caffeine: "80mg",
    volume: "355ml",
  },
];

export default function ThreeFlavours() {
  const [selectedFlavour, setSelectedFlavour] = useState<Flavour | null>(null);

  return (
    <section
      id="flavours"
      className="relative z-10 w-full min-h-screen bg-[#1D0070] text-[#FFE6EE] py-28 md:py-40 px-6 md:px-12 overflow-hidden"
    >
      {/* Wavy Liquid Divider Top (Reference Match Frame 0060) */}
      <div className="absolute top-0 left-0 w-full overflow-hidden leading-none pointer-events-none -translate-y-[99%]">
        <svg
          className="relative block w-full h-16 md:h-28 text-[#1D0070]"
          viewBox="0 0 1200 120"
          preserveAspectRatio="none"
        >
          <path
            d="M0,0 C150,90 350,-40 500,50 C650,140 900,10 1200,40 L1200,120 L0,120 Z"
            fill="currentColor"
          />
        </svg>
      </div>

      <div className="max-w-7xl mx-auto w-full relative z-10 space-y-16">
        {/* Header */}
        <div className="text-center max-w-3xl mx-auto space-y-4">
          <span className="text-xs font-display font-black uppercase tracking-[0.3em] text-[#FFB300]">
            THE FLAVOUR LINEUP
          </span>
          <h2 className="font-display text-[clamp(40px,7vw,84px)] font-black text-[#FFE6EE] leading-none uppercase tracking-tight">
            THREE EXPLOSIVE FLAVOURS
          </h2>
          <p className="font-sans text-base md:text-lg font-medium text-[#FFE6EE]/80">
            Crafted with Scandinavian spring hydration, green tea energy, and real fruit extracts.
          </p>
        </div>

        {/* 3 Cans Side by Side Grid (Matching Reference Frame 0060) */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8 items-end">
          {FLAVOURS.map((flavour) => (
            <motion.div
              key={flavour.id}
              whileHover={{ y: -14, scale: 1.03 }}
              transition={{ duration: 0.4, ease: [0.16, 1, 0.3, 1] }}
              onClick={() => setSelectedFlavour(flavour)}
              className={`group relative rounded-3xl p-6 bg-white/5 border-2 border-white/10 hover:border-white/30 cursor-pointer transition-all duration-500 flex flex-col justify-between min-h-[540px] overflow-hidden ${flavour.glowClass}`}
            >
              {/* Badge */}
              <div className="relative z-10 flex items-center justify-between">
                <span
                  className="text-xs font-display font-black uppercase tracking-wider px-3.5 py-1.5 rounded-full bg-black/60 text-white"
                  style={{ color: flavour.accentColor }}
                >
                  {flavour.badge}
                </span>
                <div
                  className="w-4 h-4 rounded-full transition-transform duration-500 group-hover:scale-150"
                  style={{ backgroundColor: flavour.accentColor }}
                />
              </div>

              {/* Center Video Vessel */}
              <div className="relative z-10 my-6 aspect-[3/4] w-full rounded-2xl overflow-hidden bg-black/80 shadow-2xl">
                <video
                  autoPlay
                  loop
                  muted
                  playsInline
                  className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-500"
                >
                  <source src={flavour.videoSrc} type="video/mp4" />
                </video>
                <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-transparent to-transparent pointer-events-none" />
              </div>

              {/* Bottom Info */}
              <div className="relative z-10 space-y-3">
                <h3
                  className="font-display text-3xl font-extrabold text-white uppercase tracking-tight"
                  style={{ color: flavour.accentColor }}
                >
                  {flavour.name}
                </h3>
                <p className="text-xs font-sans font-medium text-[#FFE6EE]/70">
                  {flavour.tagline}
                </p>

                <div className="pt-2 flex items-center justify-between text-xs font-sans font-bold uppercase tracking-widest text-[#FFB300]">
                  <span>Inspect Spec</span>
                  <ArrowRight className="w-4 h-4 group-hover:translate-x-1 transition-transform" />
                </div>
              </div>
            </motion.div>
          ))}
        </div>
      </div>

      {/* Flavour Spec Modal */}
      <AnimatePresence>
        {selectedFlavour && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 z-50 bg-black/80 backdrop-blur-2xl flex items-center justify-center p-6"
            onClick={() => setSelectedFlavour(null)}
          >
            <motion.div
              initial={{ scale: 0.9, y: 20 }}
              animate={{ scale: 1, y: 0 }}
              exit={{ scale: 0.9, y: 20 }}
              onClick={(e) => e.stopPropagation()}
              className="relative max-w-xl w-full rounded-3xl bg-[#1D0070] border-2 border-white/20 p-8 space-y-6 text-left shadow-2xl text-[#FFE6EE]"
            >
              <button
                onClick={() => setSelectedFlavour(null)}
                className="absolute top-6 right-6 p-2 rounded-full bg-white/10 text-white hover:bg-white/20"
              >
                <X className="w-5 h-5" />
              </button>

              <div className="flex items-center gap-3">
                <span
                  className="px-4 py-1 rounded-full text-xs font-display font-black uppercase text-black"
                  style={{ backgroundColor: selectedFlavour.accentColor }}
                >
                  {selectedFlavour.name}
                </span>
                <span className="text-xs font-display font-bold uppercase text-[#FFE6EE]/60">
                  {selectedFlavour.badge}
                </span>
              </div>

              <div className="space-y-2">
                <h3 className="font-display text-3xl font-black uppercase text-white">
                  {selectedFlavour.tagline}
                </h3>
                <p className="font-sans text-sm text-[#FFE6EE]/80 leading-relaxed font-medium">
                  {selectedFlavour.description}
                </p>
              </div>

              <div className="grid grid-cols-3 gap-3 pt-4 border-t border-white/10 text-center">
                <div className="p-3 rounded-xl bg-white/5">
                  <span className="text-[10px] text-[#FFE6EE]/50 uppercase font-display block">Calories</span>
                  <span className="font-display text-xl font-bold text-white">{selectedFlavour.calories}</span>
                </div>
                <div className="p-3 rounded-xl bg-white/5">
                  <span className="text-[10px] text-[#FFE6EE]/50 uppercase font-display block">Green Tea Caffeine</span>
                  <span className="font-display text-xl font-bold text-white">{selectedFlavour.caffeine}</span>
                </div>
                <div className="p-3 rounded-xl bg-white/5">
                  <span className="text-[10px] text-[#FFE6EE]/50 uppercase font-display block">Volume</span>
                  <span className="font-display text-xl font-bold text-white">{selectedFlavour.volume}</span>
                </div>
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </section>
  );
}
