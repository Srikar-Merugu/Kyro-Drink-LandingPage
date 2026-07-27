"use client";

import { useRef } from "react";
import { motion, useInView } from "framer-motion";
import { Sparkles, ArrowRight } from "lucide-react";

export default function WhyKyro() {
  const containerRef = useRef<HTMLDivElement>(null);
  const isInView = useInView(containerRef, { once: false, margin: "-100px" });

  return (
    <section
      id="brand-story"
      ref={containerRef}
      className="relative z-10 w-full min-h-screen bg-[#FFB6C1] text-[#1D0070] py-28 md:py-40 px-6 md:px-12 flex items-center justify-center overflow-hidden"
    >
      {/* Decorative Paint Splatter Strokes */}
      <div className="absolute top-10 left-12 w-20 h-4 brush-stroke bg-[#1D0070]/20 z-0" />
      <div className="absolute bottom-16 right-16 w-28 h-5 brush-stroke bg-[#1D0070]/20 z-0" />

      <div className="max-w-7xl mx-auto w-full relative z-10 grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">
        {/* Left Column: Stacked Giant Reference Text & Can */}
        <motion.div
          initial={{ opacity: 0, x: -40 }}
          animate={isInView ? { opacity: 1, x: 0 } : { opacity: 0, x: -40 }}
          transition={{ duration: 0.8, ease: [0.16, 1, 0.3, 1] }}
          className="lg:col-span-7 space-y-8"
        >
          {/* Giant Stacked Reference Headline */}
          <h2 className="font-display font-black text-[clamp(44px,8vw,110px)] leading-[0.9] text-[#1D0070] tracking-tight uppercase">
            REFRESHING <br />
            DRINKS WITHOUT <br />
            A HANGOVER
          </h2>

          <p className="font-sans text-base md:text-xl font-bold text-[#1D0070]/80 max-w-lg leading-relaxed">
            Clean Scandinavian spring hydration paired with natural green tea caffeine and real fruit juices. No artificial junk. No morning regrets.
          </p>

          <div className="pt-2">
            <button
              onClick={() => {
                const flavoursSec = document.getElementById("flavours");
                if (flavoursSec) flavoursSec.scrollIntoView({ behavior: "smooth" });
              }}
              className="px-8 py-4 rounded-full bg-[#1D0070] hover:bg-[#FFB300] hover:text-[#1D0070] text-[#FFE6EE] font-sans font-bold text-base tracking-wide shadow-xl transition-all duration-300 flex items-center gap-3"
            >
              <span>Explore Collection</span>
              <ArrowRight className="w-5 h-5" />
            </button>
          </div>
        </motion.div>

        {/* Right Column: Circular Cutout Mask Image & Floating Can */}
        <motion.div
          initial={{ opacity: 0, scale: 0.9 }}
          animate={isInView ? { opacity: 1, scale: 1 } : { opacity: 0, scale: 0.9 }}
          transition={{ duration: 0.9, delay: 0.2, ease: [0.16, 1, 0.3, 1] }}
          className="lg:col-span-5 relative flex items-center justify-center"
        >
          {/* Circular Cutout Mask (Reference Match) */}
          <div className="relative w-72 h-72 md:w-96 md:h-96 rounded-full overflow-hidden border-4 border-[#1D0070]/20 shadow-2xl bg-black">
            <video
              autoPlay
              loop
              muted
              playsInline
              className="w-full h-full object-cover scale-110"
            >
              <source src="/videos/orange.mp4" type="video/mp4" />
            </video>
            <div className="absolute inset-0 bg-gradient-to-t from-[#1D0070]/40 via-transparent to-transparent pointer-events-none" />
          </div>

          {/* Floating Product Can Badge */}
          <div className="absolute -bottom-6 -left-6 px-6 py-4 rounded-2xl bg-[#1D0070] text-[#FFE6EE] shadow-2xl flex items-center gap-3 border border-white/10">
            <Sparkles className="w-6 h-6 text-[#FFB300]" />
            <div>
              <span className="text-[10px] font-display uppercase tracking-widest text-[#FFB300]">Pure Vitality</span>
              <h4 className="font-display font-extrabold text-sm text-white">0% Sugar • 100% Spark</h4>
            </div>
          </div>
        </motion.div>
      </div>
    </section>
  );
}
