"use client";

import { useEffect, useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { Smile, Menu, X } from "lucide-react";

export default function Navbar() {
  const [isScrolled, setIsScrolled] = useState(false);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      if (window.scrollY > 40) {
        setIsScrolled(true);
      } else {
        setIsScrolled(false);
      }
    };

    window.addEventListener("scroll", handleScroll, { passive: true });
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  const scrollToSection = (id: string) => {
    setMobileMenuOpen(false);
    const element = document.getElementById(id);
    if (element) {
      element.scrollIntoView({ behavior: "smooth" });
    }
  };

  return (
    <>
      <header
        className={`fixed top-0 left-0 w-full z-40 transition-all duration-300 ${
          isScrolled ? "bg-[#1D0070]/90 backdrop-blur-md py-3 border-b border-white/10" : "bg-transparent py-6 md:py-8"
        }`}
      >
        <div className="max-w-7xl mx-auto px-6 md:px-12 flex items-center justify-between">
          {/* Left Link */}
          <div className="flex items-center gap-4">
            <button
              onClick={() => scrollToSection("brand-story")}
              className="font-sans font-bold text-sm md:text-base tracking-wide text-[#FFE6EE] hover:text-[#FFB300] transition-colors relative after:content-[''] after:absolute after:bottom-0 after:left-0 after:w-full after:h-[2px] after:bg-[#FFE6EE]"
            >
              About
            </button>
          </div>

          {/* Center Rotating Circular Smiley Badge */}
          <div
            onClick={() => window.scrollTo({ top: 0, behavior: "smooth" })}
            className="relative w-16 h-16 md:w-20 md:h-20 flex items-center justify-center cursor-pointer group"
          >
            {/* Outer SVG Curved Text Spinning */}
            <svg
              className="w-full h-full animate-spin-badge pointer-events-none"
              viewBox="0 0 100 100"
            >
              <path
                id="textPath"
                d="M 50, 50 m -37, 0 a 37,37 0 1,1 74,0 a 37,37 0 1,1 -74,0"
                fill="none"
              />
              <text className="text-[9.5px] font-display font-black uppercase fill-[#FFE6EE] tracking-[0.25em]">
                <textPath href="#textPath" startOffset="0%">
                  DRINK • KYRO • REFRESHING • NATURAL •
                </textPath>
              </text>
            </svg>

            {/* Center Smiley Icon */}
            <div className="absolute inset-0 m-auto w-8 h-8 rounded-full bg-[#FFB300] text-[#1D0070] flex items-center justify-center shadow-lg group-hover:scale-110 transition-transform">
              <Smile className="w-5 h-5 stroke-[2.5]" />
            </div>
          </div>

          {/* Right CTA Button */}
          <div className="hidden md:flex items-center gap-4">
            <button
              onClick={() => scrollToSection("cta")}
              className="px-7 py-3 rounded-full bg-[#FFB300] hover:bg-white text-[#1D0070] font-sans font-bold text-sm md:text-base tracking-wide shadow-[0_6px_20px_rgba(255,179,0,0.4)] hover:scale-105 transition-all duration-300"
            >
              Try it now
            </button>
          </div>

          {/* Mobile Toggle */}
          <button
            onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
            className="md:hidden p-2 text-[#FFE6EE] hover:text-[#FFB300]"
          >
            {mobileMenuOpen ? <X className="w-7 h-7" /> : <Menu className="w-7 h-7" />}
          </button>
        </div>
      </header>

      {/* Mobile Drawer */}
      <AnimatePresence>
        {mobileMenuOpen && (
          <motion.div
            initial={{ opacity: 0, y: -20 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -20 }}
            className="fixed inset-0 z-30 bg-[#1D0070]/95 backdrop-blur-2xl flex flex-col justify-center items-center px-8 md:hidden"
          >
            <div className="flex flex-col items-center gap-8 text-center">
              <button
                onClick={() => scrollToSection("brand-story")}
                className="text-3xl font-display font-extrabold text-[#FFE6EE]"
              >
                About
              </button>
              <button
                onClick={() => scrollToSection("flavours")}
                className="text-3xl font-display font-extrabold text-[#FFE6EE]"
              >
                Flavours
              </button>
              <button
                onClick={() => scrollToSection("ingredients")}
                className="text-3xl font-display font-extrabold text-[#FFE6EE]"
              >
                Ingredients
              </button>
              <button
                onClick={() => scrollToSection("cta")}
                className="mt-6 px-10 py-4 rounded-full bg-[#FFB300] text-[#1D0070] font-sans font-bold text-base shadow-xl"
              >
                Try it now
              </button>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
}
