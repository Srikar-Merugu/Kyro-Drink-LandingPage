"use client";

import { useRef } from "react";
import { motion, useInView } from "framer-motion";
import { Droplets, Sparkles, Feather } from "lucide-react";

export default function BrandStory() {
  const sectionRef = useRef<HTMLDivElement>(null);
  const isInView = useInView(sectionRef, { once: false, margin: "-100px" });

  const textVariants = {
    hidden: { opacity: 0, y: 30, filter: "blur(8px)" },
    visible: (i: number) => ({
      opacity: 1,
      y: 0,
      filter: "blur(0px)",
      transition: {
        duration: 0.9,
        delay: i * 0.15,
        ease: [0.16, 1, 0.3, 1],
      },
    }),
  };

  return (
    <section
      id="brand-story"
      ref={sectionRef}
      className="relative z-10 w-full min-h-screen bg-[#08090A] text-[#F6F3EB] py-32 md:py-48 px-6 md:px-12 flex flex-col justify-center border-t border-white/5"
    >
      {/* Background glow circle */}
      <div className="absolute top-1/2 left-1/4 -translate-y-1/2 w-[500px] h-[500px] bg-[#10B981]/5 rounded-full blur-[140px] pointer-events-none" />

      <div className="max-w-6xl mx-auto w-full">
        {/* Section Label */}
        <motion.div
          custom={0}
          initial="hidden"
          animate={isInView ? "visible" : "hidden"}
          variants={textVariants}
          className="flex items-center gap-3 mb-12"
        >
          <span className="w-8 h-[1px] bg-[#10B981]" />
          <span className="text-xs uppercase tracking-[0.3em] font-sans text-[#10B981] font-semibold">
            01 / Our Genesis
          </span>
        </motion.div>

        {/* Large Editorial Headline */}
        <div className="space-y-6 mb-16">
          <motion.h2
            custom={1}
            initial="hidden"
            animate={isInView ? "visible" : "hidden"}
            variants={textVariants}
            className="font-serif text-[clamp(36px,5.5vw,84px)] font-light leading-[1.08] tracking-[-0.01em] text-[#F6F3EB]"
          >
            A revolution in daily refreshment, born from the raw purity of Scandinavian springs.
          </motion.h2>

          <motion.p
            custom={2}
            initial="hidden"
            animate={isInView ? "visible" : "hidden"}
            variants={textVariants}
            className="font-display text-lg md:text-2xl font-light text-[#D6B15C] tracking-wide max-w-3xl"
          >
            We rejected artificial formulas, heavy sugars, and synthetic taurine to pioneer a new standard in functional luxury.
          </motion.p>
        </div>

        {/* Supporting Paragraph & Pillars */}
        <div className="grid grid-cols-1 md:grid-cols-12 gap-12 pt-8 border-t border-white/10">
          <motion.div
            custom={3}
            initial="hidden"
            animate={isInView ? "visible" : "hidden"}
            variants={textVariants}
            className="md:col-span-6 font-sans text-sm md:text-base text-white/70 leading-relaxed font-normal space-y-6"
          >
            <p>
              KYRO was conceived with a singular philosophy: true vitality requires no compromise. Every drop is crafted using pristine sub-zero spring water filtered through ancient granite aquifers, then cold-infused with bio-active green tea botanicals.
            </p>
            <p>
              The result is a clean, crisp sparkling beverage that elevates focus, restores cellular balance, and satisfies the refined palate without the crash of conventional energy drinks.
            </p>
          </motion.div>

          <motion.div
            custom={4}
            initial="hidden"
            animate={isInView ? "visible" : "hidden"}
            variants={textVariants}
            className="md:col-span-6 grid grid-cols-2 gap-6"
          >
            <div className="glass-card p-6 rounded-2xl flex flex-col gap-3">
              <Droplets className="w-6 h-6 text-[#10B981]" />
              <h3 className="font-serif text-lg text-white">Sub-Zero Water</h3>
              <p className="text-xs text-white/50 leading-relaxed">
                Naturally alkaline Scandinavian spring source with pH 7.4.
              </p>
            </div>

            <div className="glass-card p-6 rounded-2xl flex flex-col gap-3">
              <Sparkles className="w-6 h-6 text-[#D6B15C]" />
              <h3 className="font-serif text-lg text-white">Organic Green Tea</h3>
              <p className="text-xs text-white/50 leading-relaxed">
                Sustained 80mg natural caffeine paired with L-Theanine.
              </p>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
