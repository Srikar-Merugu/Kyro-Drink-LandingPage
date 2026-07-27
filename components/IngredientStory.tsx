"use client";

import { useRef } from "react";
import { motion, useScroll, useTransform } from "framer-motion";
import { Sparkles, Droplets, Snowflake, Leaf, Cherry, Citrus } from "lucide-react";

export default function IngredientStory() {
  const containerRef = useRef<HTMLDivElement>(null);
  const { scrollYProgress } = useScroll({
    target: containerRef,
    offset: ["start end", "end start"],
  });

  const ySlow = useTransform(scrollYProgress, [0, 1], [-80, 80]);
  const yFast = useTransform(scrollYProgress, [0, 1], [-180, 180]);
  const rotateSlow = useTransform(scrollYProgress, [0, 1], [-30, 30]);

  return (
    <section
      id="ingredients"
      ref={containerRef}
      className="relative z-10 w-full min-h-screen bg-[#0F172A] text-white py-32 md:py-44 px-6 md:px-12 flex items-center justify-center border-t border-white/10 overflow-hidden"
    >
      {/* Ambient background glow */}
      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[600px] h-[600px] bg-[#A855F7]/15 rounded-full blur-[180px] pointer-events-none" />

      {/* Floating Fruit Asset 1: Valencia Slice */}
      <motion.div
        style={{ y: yFast, rotate: rotateSlow }}
        className="absolute top-16 right-[8%] w-36 md:w-52 h-36 md:h-52 rounded-[2.5rem] bg-[#FF6B00]/20 border-2 border-[#FF6B00]/40 p-4 flex flex-col items-center justify-center text-[#FF6B00] shadow-[0_0_60px_rgba(255,107,0,0.3)] pointer-events-none"
      >
        <Citrus className="w-16 md:w-24 h-16 md:h-24 stroke-[2]" />
        <span className="font-display font-extrabold text-xs uppercase tracking-widest text-white mt-2">
          Valencia Orange
        </span>
      </motion.div>

      {/* Floating Fruit Asset 2: Wild Berry */}
      <motion.div
        style={{ y: ySlow, rotate: rotateSlow }}
        className="absolute bottom-20 left-[6%] w-32 md:w-48 h-32 md:h-48 rounded-[2.5rem] bg-[#A855F7]/20 border-2 border-[#A855F7]/40 p-4 flex flex-col items-center justify-center text-[#A855F7] shadow-[0_0_60px_rgba(168,85,247,0.3)] pointer-events-none"
      >
        <Cherry className="w-14 md:w-20 h-14 md:h-20 stroke-[2]" />
        <span className="font-display font-extrabold text-xs uppercase tracking-widest text-white mt-2">
          Nordic Berry
        </span>
      </motion.div>

      {/* Floating Asset 3: Mint Leaf */}
      <motion.div
        style={{ y: ySlow }}
        className="absolute top-24 left-[10%] w-28 md:w-40 h-28 md:h-40 rounded-[2.5rem] bg-[#10B981]/20 border-2 border-[#10B981]/40 p-4 flex flex-col items-center justify-center text-[#10B981] shadow-[0_0_60px_rgba(16,185,129,0.3)] pointer-events-none"
      >
        <Leaf className="w-12 md:w-16 h-12 md:h-16 stroke-[2]" />
        <span className="font-display font-extrabold text-xs uppercase tracking-widest text-white mt-2">
          Garden Mint
        </span>
      </motion.div>

      {/* Floating Asset 4: Glacial Ice */}
      <motion.div
        style={{ y: yFast }}
        className="absolute bottom-24 right-[10%] w-32 md:w-44 h-32 md:h-44 rounded-[2.5rem] bg-[#FACC15]/20 border-2 border-[#FACC15]/40 p-4 flex flex-col items-center justify-center text-[#FACC15] shadow-[0_0_60px_rgba(250,204,21,0.3)] pointer-events-none"
      >
        <Snowflake className="w-14 md:w-20 h-14 md:h-20 stroke-[2]" />
        <span className="font-display font-extrabold text-xs uppercase tracking-widest text-white mt-2">
          Glacial Ice
        </span>
      </motion.div>

      {/* Center Content */}
      <div className="relative z-10 max-w-4xl mx-auto text-center space-y-8">
        <div className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-[#A855F7] text-white font-display font-black text-xs uppercase tracking-widest shadow-[0_0_30px_rgba(168,85,247,0.5)]">
          <Droplets className="w-4 h-4 fill-white" />
          <span>ELEMENTAL PURITY</span>
        </div>

        <h2 className="font-display text-[clamp(44px,8vw,110px)] font-black text-white leading-tight uppercase tracking-tight">
          REAL INGREDIENTS. <br />
          <span className="text-gradient-berry">ZERO COMPROMISE.</span>
        </h2>

        <p className="font-sans text-lg md:text-2xl font-bold text-white/90 max-w-2xl mx-auto leading-relaxed">
          Pristine Scandinavian spring water cold-infused with bio-active green tea botanicals, real fruit juice, and sparkling effervescence.
        </p>

        {/* Feature Pills */}
        <div className="pt-6 grid grid-cols-2 md:grid-cols-4 gap-4 max-w-3xl mx-auto">
          <div className="p-4 rounded-2xl bg-white/10 border border-white/20 text-center space-y-1">
            <span className="text-xs text-[#FF6B00] font-display font-black uppercase">Source</span>
            <p className="font-display font-extrabold text-sm md:text-base text-white">Sub-Zero Springs</p>
          </div>

          <div className="p-4 rounded-2xl bg-white/10 border border-white/20 text-center space-y-1">
            <span className="text-xs text-[#10B981] font-display font-black uppercase">Process</span>
            <p className="font-display font-extrabold text-sm md:text-base text-white">Cold Infused</p>
          </div>

          <div className="p-4 rounded-2xl bg-white/10 border border-white/20 text-center space-y-1">
            <span className="text-xs text-[#A855F7] font-display font-black uppercase">Sweetener</span>
            <p className="font-display font-extrabold text-sm md:text-base text-white">Organic Monk Fruit</p>
          </div>

          <div className="p-4 rounded-2xl bg-white/10 border border-white/20 text-center space-y-1">
            <span className="text-xs text-[#FACC15] font-display font-black uppercase">Can Vessel</span>
            <p className="font-display font-extrabold text-sm md:text-base text-white">100% Recyclable</p>
          </div>
        </div>
      </div>
    </section>
  );
}
