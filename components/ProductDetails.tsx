"use client";

import { useRef } from "react";
import { motion, useInView } from "framer-motion";
import { Gauge, Shield, Compass, Sparkles, Feather, Recycle, Award, HeartHandshake } from "lucide-react";

const SPECS = [
  {
    icon: Gauge,
    title: "5 Calories",
    label: "Naturally Light",
    description: "Zero added sugars, zero synthetic syrups. Sweetened purely with organic monkfruit.",
  },
  {
    icon: Sparkles,
    title: "80mg Caffeine",
    label: "Green Tea Derived",
    description: "Sustained cellular energy paired with 100mg L-Theanine for calm mental clarity.",
  },
  {
    icon: Compass,
    title: "pH 7.4 Scandinavian",
    label: "Spring Water Base",
    description: "Sub-zero glacial spring source naturally rich in ionic potassium and magnesium.",
  },
  {
    icon: Recycle,
    title: "100% Recyclable",
    label: "Infinite Vessel",
    description: "Matte ceramic-touch aluminum can designed to chill 3x faster than traditional glass.",
  },
  {
    icon: Shield,
    title: "Bio-Active Extracts",
    label: "Cold Micro-Filtered",
    description: "Cold pressed at 2°C to preserve heat-sensitive antioxidants and essential aromatic oils.",
  },
  {
    icon: Award,
    title: "Awwwards Standard",
    label: "Luxury Craft",
    description: "Every ingredient certified organic, non-GMO, gluten-free, and vegan compliant.",
  },
];

export default function ProductDetails() {
  const containerRef = useRef<HTMLDivElement>(null);
  const isInView = useInView(containerRef, { once: false, margin: "-100px" });

  return (
    <section
      id="specs"
      ref={containerRef}
      className="relative z-10 w-full min-h-screen bg-[#07080A] text-[#F6F3EB] py-32 md:py-48 px-6 md:px-12 border-t border-white/5"
    >
      <div className="max-w-7xl mx-auto w-full">
        {/* Header */}
        <div className="text-center max-w-3xl mx-auto mb-20 space-y-4">
          <div className="inline-flex items-center gap-3 px-4 py-1.5 rounded-full border border-white/10 bg-white/5">
            <Sparkles className="w-3.5 h-3.5 text-[#10B981]" />
            <span className="text-xs uppercase tracking-[0.3em] font-sans text-[#10B981] font-semibold">
              06 / Technical Precision
            </span>
          </div>
          <h2 className="font-serif text-[clamp(36px,5.5vw,72px)] font-light text-[#F6F3EB]">
            Architected Without Compromise
          </h2>
          <p className="font-sans text-sm md:text-base text-white/50 leading-relaxed font-normal">
            Examine the exact nutritional and formulation standards that make KYRO a world-class beverage.
          </p>
        </div>

        {/* Specs Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {SPECS.map((spec, index) => {
            const Icon = spec.icon;

            return (
              <motion.div
                key={spec.title}
                initial={{ opacity: 0, y: 30 }}
                animate={isInView ? { opacity: 1, y: 0 } : { opacity: 0, y: 30 }}
                transition={{
                  duration: 0.8,
                  delay: index * 0.1,
                  ease: [0.16, 1, 0.3, 1],
                }}
                className="group relative rounded-2xl p-8 glass-card border border-white/5 hover:border-[#10B981]/40 transition-all duration-500 hover:-translate-y-1 hover:shadow-[0_10px_30px_rgba(16,185,129,0.1)] flex flex-col justify-between"
              >
                <div className="space-y-6">
                  {/* Icon */}
                  <div className="w-12 h-12 rounded-xl bg-white/5 border border-white/10 flex items-center justify-center text-[#10B981] group-hover:bg-[#10B981] group-hover:text-black transition-colors duration-500">
                    <Icon className="w-6 h-6" />
                  </div>

                  <div>
                    <span className="text-[10px] font-mono uppercase tracking-widest text-[#10B981]">
                      {spec.label}
                    </span>
                    <h3 className="font-serif text-2xl text-white mt-1 group-hover:text-[#F6F3EB] transition-colors">
                      {spec.title}
                    </h3>
                  </div>

                  <p className="font-sans text-sm text-white/60 leading-relaxed font-normal">
                    {spec.description}
                  </p>
                </div>

                <div className="pt-6 mt-6 border-t border-white/5 flex items-center justify-between text-[10px] font-mono uppercase tracking-widest text-white/30">
                  <span>Verified Formula</span>
                  <span>100% Pure</span>
                </div>
              </motion.div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
