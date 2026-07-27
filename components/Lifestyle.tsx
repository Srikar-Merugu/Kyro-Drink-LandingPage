"use client";

import { useRef } from "react";
import { motion, useScroll, useTransform } from "framer-motion";
import { ArrowUpRight } from "lucide-react";

const EDITORIALS = [
  {
    title: "Crafted for the Mindful",
    subtitle: "Stockholm • Editorial Vol. 01",
    description: "Designed for high-performance creative routines, deep focus sessions, and refined social gatherings.",
    videoSrc: "/videos/lemon.mp4",
    aspect: "aspect-[4/5]",
    align: "left",
  },
  {
    title: "Elevated Daily Refreshment",
    subtitle: "Milan • Editorial Vol. 02",
    description: "Replacing synthetic energy supplements with organic Scandinavian spring minerals and botanical tea notes.",
    videoSrc: "/videos/orange.mp4",
    aspect: "aspect-[16/10]",
    align: "right",
  },
  {
    title: "Sustainably Crafted",
    subtitle: "Copenhagen • Editorial Vol. 03",
    description: "Minimalist infinite-cycle aluminum vessel engineered for zero carbon footprint and immediate cooling retention.",
    videoSrc: "/videos/pineapple.mp4",
    aspect: "aspect-[4/5]",
    align: "left",
  },
];

export default function Lifestyle() {
  const containerRef = useRef<HTMLDivElement>(null);

  return (
    <section
      id="lifestyle"
      ref={containerRef}
      className="relative z-10 w-full min-h-screen bg-[#08090A] text-[#F6F3EB] py-32 md:py-48 px-6 md:px-12 border-t border-white/5"
    >
      <div className="max-w-7xl mx-auto w-full">
        {/* Header */}
        <div className="mb-24">
          <div className="flex items-center gap-3 mb-4">
            <span className="w-8 h-[1px] bg-[#D6B15C]" />
            <span className="text-xs uppercase tracking-[0.3em] font-sans text-[#D6B15C] font-semibold">
              05 / Modern Editorial
            </span>
          </div>
          <h2 className="font-serif text-[clamp(36px,5.5vw,80px)] font-light text-[#F6F3EB]">
            The KYRO Lifestyle
          </h2>
        </div>

        {/* Editorial Story Layouts */}
        <div className="space-y-32 md:space-y-48">
          {EDITORIALS.map((item, index) => {
            const isEven = index % 2 === 0;

            return (
              <div
                key={item.title}
                className={`grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-16 items-center ${
                  isEven ? "" : "lg:flex-row-reverse"
                }`}
              >
                {/* Image/Video Showcase Card */}
                <motion.div
                  initial={{ opacity: 0, y: 40 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: false, margin: "-100px" }}
                  transition={{ duration: 0.9, ease: [0.16, 1, 0.3, 1] }}
                  className={`lg:col-span-7 relative group rounded-3xl overflow-hidden glass-card p-3 border border-white/10 ${
                    isEven ? "" : "lg:order-2"
                  }`}
                >
                  <div className={`relative ${item.aspect} w-full rounded-2xl overflow-hidden bg-black`}>
                    <video
                      autoPlay
                      loop
                      muted
                      playsInline
                      className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-700 ease-out"
                    >
                      <source src={item.videoSrc} type="video/mp4" />
                    </video>
                    <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-transparent to-transparent opacity-60" />
                  </div>
                </motion.div>

                {/* Editorial Typography & Story */}
                <motion.div
                  initial={{ opacity: 0, y: 40 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: false, margin: "-100px" }}
                  transition={{ duration: 0.9, delay: 0.2, ease: [0.16, 1, 0.3, 1] }}
                  className={`lg:col-span-5 space-y-6 ${isEven ? "" : "lg:order-1"}`}
                >
                  <span className="text-xs uppercase tracking-[0.3em] font-mono text-[#D6B15C]">
                    {item.subtitle}
                  </span>

                  <h3 className="font-serif text-3xl md:text-5xl text-white font-light leading-tight">
                    {item.title}
                  </h3>

                  <p className="font-sans text-base text-white/70 leading-relaxed font-normal">
                    {item.description}
                  </p>

                  <div className="pt-4 flex items-center gap-3 text-xs uppercase tracking-widest text-white/60 hover:text-[#10B981] transition-colors cursor-pointer group">
                    <span>Explore Journal Entry</span>
                    <ArrowUpRight className="w-4 h-4 group-hover:translate-x-0.5 group-hover:-translate-y-0.5 transition-transform" />
                  </div>
                </motion.div>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
