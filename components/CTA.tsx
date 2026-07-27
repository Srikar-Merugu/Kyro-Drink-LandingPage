"use client";

import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import confetti from "canvas-confetti";
import { Smile, X, CheckCircle } from "lucide-react";

export default function CTA() {
  const [modalOpen, setModalOpen] = useState(false);
  const [email, setEmail] = useState("");
  const [submitted, setSubmitted] = useState(false);

  const handleOrderClick = () => {
    confetti({
      particleCount: 110,
      spread: 100,
      origin: { y: 0.6 },
      colors: ["#FFB300", "#FFB6C1", "#FFE6EE", "#10B981"],
    });

    setModalOpen(true);
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!email) return;

    setSubmitted(true);
    confetti({
      particleCount: 140,
      spread: 120,
      origin: { y: 0.5 },
      colors: ["#FFB300", "#FFB6C1", "#FFE6EE"],
    });
  };

  return (
    <section
      id="cta"
      className="relative z-10 w-full bg-[#1D0070] text-[#FFE6EE] pt-28 pb-14 px-6 md:px-12 border-t border-white/10 overflow-hidden"
    >
      {/* Decorative Brush Splatters */}
      <div className="absolute top-12 left-16 w-32 h-6 brush-stroke opacity-60 z-0" />
      <div className="absolute bottom-24 right-12 w-28 h-5 brush-stroke opacity-60 z-0" />

      {/* Giant Reference Background Text REFRESHING */}
      <div className="absolute inset-0 z-0 flex items-center justify-center pointer-events-none opacity-20 overflow-hidden">
        <h2 className="text-giant-ref text-center">
          REFRESHING
        </h2>
      </div>

      <div className="max-w-6xl mx-auto w-full relative z-10 text-center space-y-10">
        {/* Header */}
        <div className="space-y-4 max-w-3xl mx-auto">
          <div className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-[#FFB300] text-[#1D0070] font-sans font-bold text-xs uppercase tracking-widest shadow-lg">
            <Smile className="w-4 h-4" />
            <span>TRY KYRO TODAY</span>
          </div>

          <h2 className="font-display text-[clamp(44px,8vw,110px)] font-black uppercase tracking-tight text-white leading-none">
            READY TO REFRESH?
          </h2>

          <p className="font-sans text-base md:text-xl font-bold text-[#FFE6EE]/90 max-w-xl mx-auto">
            Order your KYRO variety pack today. Free Scandinavian shipping on all initial release boxes.
          </p>
        </div>

        {/* Big Product Video Container */}
        <div className="relative max-w-2xl mx-auto aspect-[16/9] rounded-3xl overflow-hidden bg-black border-4 border-white/20 shadow-[0_20px_60px_rgba(0,0,0,0.6)]">
          <video
            autoPlay
            loop
            muted
            playsInline
            className="w-full h-full object-cover"
          >
            <source src="/videos/lemon.mp4" type="video/mp4" />
          </video>
          <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-transparent to-transparent pointer-events-none" />

          <div className="absolute bottom-6 left-6 right-6 flex items-center justify-between">
            <div className="text-left">
              <span className="text-xs font-display font-black uppercase tracking-widest text-[#FFB300]">
                KYRO 12-Can Variety Box
              </span>
              <h4 className="font-display text-lg font-bold text-white">Lime • Orange • Berry</h4>
            </div>
            <span className="font-display text-2xl font-black text-[#FFB300]">
              $24.99
            </span>
          </div>
        </div>

        {/* CTA Button */}
        <div className="pt-2 flex justify-center">
          <button
            onClick={handleOrderClick}
            className="px-10 py-4 md:py-5 rounded-full bg-[#FFB300] hover:bg-white text-[#1D0070] font-sans font-bold text-base md:text-lg tracking-wide shadow-[0_8px_30px_rgba(255,179,0,0.5)] hover:scale-105 transition-all duration-300"
          >
            Try it now
          </button>
        </div>

        {/* Reference Footer */}
        <div className="pt-20 border-t border-white/10 flex flex-col md:flex-row items-center justify-between gap-6 text-xs font-sans text-[#FFE6EE]/70">
          <div className="flex items-center gap-3">
            <span className="font-display font-black text-white text-lg">
              KYRO Beverage Co. © 2026
            </span>
          </div>

          <div className="flex items-center gap-6 font-sans font-bold uppercase tracking-widest text-[10px]">
            <a href="#" className="hover:text-[#FFB300] transition-colors">Instagram</a>
            <a href="#" className="hover:text-[#FFB300] transition-colors">TikTok</a>
            <a href="#" className="hover:text-[#FFB300] transition-colors">Privacy</a>
            <a href="#" className="hover:text-[#FFB300] transition-colors">Terms</a>
          </div>
        </div>
      </div>

      {/* Order Modal */}
      <AnimatePresence>
        {modalOpen && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 z-50 bg-black/85 backdrop-blur-2xl flex items-center justify-center p-6"
            onClick={() => setModalOpen(false)}
          >
            <motion.div
              initial={{ scale: 0.9, y: 20 }}
              animate={{ scale: 1, y: 0 }}
              exit={{ scale: 0.9, y: 20 }}
              onClick={(e) => e.stopPropagation()}
              className="relative max-w-lg w-full rounded-3xl bg-[#1D0070] border-2 border-[#FFB300] p-8 space-y-6 text-left shadow-2xl text-[#FFE6EE]"
            >
              <button
                onClick={() => setModalOpen(false)}
                className="absolute top-6 right-6 p-2 rounded-full bg-white/10 text-white hover:bg-white/20"
              >
                <X className="w-5 h-5" />
              </button>

              {!submitted ? (
                <>
                  <div className="space-y-2">
                    <span className="text-xs uppercase tracking-widest font-display font-black text-[#FFB300]">
                      VIP Priority Access
                    </span>
                    <h3 className="font-display text-3xl font-black text-white uppercase">
                      GET YOUR FIRST SAMPLE PACK
                    </h3>
                    <p className="font-sans text-sm text-[#FFE6EE]/80 font-medium leading-relaxed">
                      Enter your email to receive a 20% launch discount code on the KYRO 12-can variety pack.
                    </p>
                  </div>

                  <form onSubmit={handleSubmit} className="space-y-4 pt-2">
                    <div>
                      <input
                        type="email"
                        required
                        value={email}
                        onChange={(e) => setEmail(e.target.value)}
                        placeholder="Enter your email address"
                        className="w-full px-5 py-4 rounded-xl bg-white/10 border border-white/20 text-white placeholder-white/50 focus:outline-none focus:border-[#FFB300] transition-colors font-sans text-sm font-bold"
                      />
                    </div>

                    <button
                      type="submit"
                      className="w-full py-4 rounded-xl bg-[#FFB300] text-[#1D0070] font-sans font-bold text-sm tracking-wide hover:bg-white transition-colors shadow-lg"
                    >
                      Claim 20% Off Sample Pack
                    </button>
                  </form>
                </>
              ) : (
                <div className="text-center py-6 space-y-4">
                  <div className="w-16 h-16 rounded-full bg-[#FFB300]/20 border-2 border-[#FFB300] text-[#FFB300] flex items-center justify-center mx-auto">
                    <CheckCircle className="w-8 h-8" />
                  </div>
                  <h3 className="font-display text-3xl font-black text-white uppercase">Reservation Confirmed</h3>
                  <p className="font-sans text-sm text-[#FFE6EE]/90 font-bold">
                    We sent your discount code to <span className="text-[#FFB300]">{email}</span>.
                  </p>
                  <button
                    onClick={() => setModalOpen(false)}
                    className="px-6 py-2.5 rounded-full bg-white/10 text-white font-sans font-bold text-xs uppercase tracking-widest hover:bg-white/20"
                  >
                    Close Window
                  </button>
                </div>
              )}
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </section>
  );
}
