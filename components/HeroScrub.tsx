"use client";

import { useCallback, useEffect, useRef, useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";

const TOTAL_FRAMES = 301;
const FRAME_BASE_PATH = "/frames/hero/frame_";

function getFramePath(index: number) {
  return `${FRAME_BASE_PATH}${String(index + 1).padStart(4, "0")}.jpg`;
}

export default function HeroScrub() {
  const containerRef = useRef<HTMLDivElement>(null);
  const canvasRef = useRef<HTMLCanvasElement>(null);

  const [isLoaded, setIsLoaded] = useState(false);
  const [loadProgress, setLoadProgress] = useState(0);

  const imagesRef = useRef<(HTMLImageElement | null)[]>([]);
  const currentFrameRef = useRef(0);

  // Preload frames
  useEffect(() => {
    let cancelled = false;
    const images: (HTMLImageElement | null)[] = new Array(TOTAL_FRAMES).fill(null);
    imagesRef.current = images;

    let loadedCount = 0;

    const loadAllFrames = async () => {
      const priorityPromises: Promise<void>[] = [];
      for (let i = 0; i < 30; i++) {
        priorityPromises.push(
          new Promise((resolve) => {
            const img = new Image();
            img.src = getFramePath(i);
            img.onload = () => {
              images[i] = img;
              loadedCount++;
              setLoadProgress(Math.round((loadedCount / TOTAL_FRAMES) * 100));
              resolve();
            };
            img.onerror = () => resolve();
          })
        );
      }

      await Promise.all(priorityPromises);
      if (!cancelled) {
        setIsLoaded(true);
      }

      for (let i = 30; i < TOTAL_FRAMES; i++) {
        if (cancelled) break;
        const img = new Image();
        img.src = getFramePath(i);
        img.onload = () => {
          images[i] = img;
          loadedCount++;
          setLoadProgress(Math.round((loadedCount / TOTAL_FRAMES) * 100));
        };
      }
    };

    loadAllFrames();

    return () => {
      cancelled = true;
    };
  }, []);

  // Draw frame to canvas
  const drawFrame = useCallback((frameIndex: number) => {
    const canvas = canvasRef.current;
    if (!canvas) return;

    const ctx = canvas.getContext("2d");
    if (!ctx) return;

    const validIndex = Math.max(0, Math.min(TOTAL_FRAMES - 1, frameIndex));

    let img = imagesRef.current[validIndex];
    if (!img || !img.naturalWidth) {
      for (let offset = 1; offset < 30; offset++) {
        if (imagesRef.current[validIndex - offset]?.naturalWidth) {
          img = imagesRef.current[validIndex - offset];
          break;
        }
        if (imagesRef.current[validIndex + offset]?.naturalWidth) {
          img = imagesRef.current[validIndex + offset];
          break;
        }
      }
    }

    if (!img || !img.naturalWidth) return;

    const dpr = window.devicePixelRatio || 1;
    const cssWidth = canvas.clientWidth;
    const cssHeight = canvas.clientHeight;
    const targetWidth = Math.round(cssWidth * dpr);
    const targetHeight = Math.round(cssHeight * dpr);

    if (canvas.width !== targetWidth || canvas.height !== targetHeight) {
      canvas.width = targetWidth;
      canvas.height = targetHeight;
    }

    ctx.setTransform(dpr, 0, 0, dpr, 0, 0);

    const scale = Math.max(cssWidth / img.naturalWidth, cssHeight / img.naturalHeight);
    const dw = img.naturalWidth * scale;
    const dh = img.naturalHeight * scale;
    const dx = (cssWidth - dw) / 2;
    const dy = (cssHeight - dh) / 2;

    ctx.drawImage(img, dx, dy, dw, dh);
    currentFrameRef.current = validIndex;
  }, []);

  useEffect(() => {
    const handleResize = () => {
      drawFrame(currentFrameRef.current);
    };
    window.addEventListener("resize", handleResize);
    return () => window.removeEventListener("resize", handleResize);
  }, [drawFrame]);

  // GSAP ScrollTrigger timeline
  useEffect(() => {
    if (!isLoaded) return;

    gsap.registerPlugin(ScrollTrigger);
    const container = containerRef.current;
    if (!container) return;

    drawFrame(0);

    const trigger = ScrollTrigger.create({
      trigger: container,
      start: "top top",
      end: "+=350%",
      pin: true,
      scrub: 0.1,
      onUpdate: (self) => {
        const progress = self.progress;

        const targetFrame = Math.min(
          TOTAL_FRAMES - 1,
          Math.floor(progress * (TOTAL_FRAMES - 1))
        );

        drawFrame(targetFrame);
      },
    });

    const tl = gsap.timeline({
      scrollTrigger: {
        trigger: container,
        start: "top top",
        end: "+=250%",
        scrub: true,
      },
    });

    tl.to("#hero-text-giant", { opacity: 0.2, scale: 1.05, duration: 1 })
      .to("#hero-sub-text", { opacity: 0, y: -20, duration: 0.8 }, "<0.1")
      .to("#hero-cta-btn", { opacity: 0, y: -20, duration: 0.8 }, "<0.1");

    return () => {
      trigger.kill();
      tl.kill();
    };
  }, [isLoaded, drawFrame]);

  const scrollToSection = (id: string) => {
    const section = document.getElementById(id);
    if (section) {
      section.scrollIntoView({ behavior: "smooth" });
    }
  };

  return (
    <div ref={containerRef} className="relative w-full h-screen bg-[#1D0070] overflow-hidden select-none">
      {/* Loading Overlay */}
      {!isLoaded && (
        <div className="absolute inset-0 z-50 bg-[#1D0070] flex flex-col items-center justify-center gap-6">
          <div className="font-display text-5xl tracking-widest font-black text-[#FFE6EE] animate-pulse">
            KYRO
          </div>
          <div className="w-48 h-2 bg-white/10 rounded-full overflow-hidden">
            <div
              className="h-full bg-[#FFB300] transition-all duration-300 ease-out"
              style={{ width: `${loadProgress}%` }}
            />
          </div>
          <p className="text-xs font-sans uppercase tracking-widest text-[#FFE6EE]/60">
            Loading Experience ({loadProgress}%)...
          </p>
        </div>
      )}

      {/* Decorative Chalk / Paint Splatter Strokes (Reference Match) */}
      <div className="absolute top-16 right-20 w-32 h-6 brush-stroke opacity-75 z-10" />
      <div className="absolute top-28 right-12 w-24 h-4 brush-stroke opacity-60 z-10" />
      <div className="absolute top-44 right-32 w-16 h-4 brush-stroke opacity-80 z-10" />
      <div className="absolute bottom-20 left-10 w-28 h-5 brush-stroke opacity-70 z-10" />
      <div className="absolute bottom-32 left-24 w-16 h-4 brush-stroke opacity-50 z-10" />

      {/* Giant Reference Text: REFRESHING Across Screen */}
      <div className="absolute inset-0 z-0 flex items-center justify-center pointer-events-none overflow-hidden">
        <h1 id="hero-text-giant" className="text-giant-ref text-center select-none opacity-90 transition-transform">
          REFRESHING
        </h1>
      </div>

      {/* Hero Canvas Video Scrub Render */}
      <canvas
        ref={canvasRef}
        className="absolute inset-0 w-full h-full object-cover z-10 mix-blend-screen opacity-90 pointer-events-none"
      />

      {/* Hero Interactive Overlay Layer */}
      <div className="relative z-20 w-full h-full max-w-7xl mx-auto px-6 md:px-12 flex flex-col justify-between pt-32 pb-14 pointer-events-none">
        <div />

        {/* Bottom Content Bar (Matching Reference Layout) */}
        <div className="flex flex-col md:flex-row items-end justify-between gap-6 pointer-events-auto">
          {/* Bottom Left Paragraph */}
          <p id="hero-sub-text" className="font-sans text-sm md:text-base font-medium text-[#FFE6EE] max-w-sm leading-relaxed">
            Our unique blend of fruit and natural green tea energy will help you have a great time. no reason not to try it.
          </p>

          {/* Bottom Right CTA Pill Button */}
          <button
            id="hero-cta-btn"
            onClick={() => scrollToSection("cta")}
            className="px-9 py-4 rounded-full bg-[#FFB300] hover:bg-white text-[#1D0070] font-sans font-bold text-base md:text-lg tracking-wide shadow-[0_8px_30px_rgba(255,179,0,0.5)] hover:scale-105 transition-all duration-300"
          >
            Try it now
          </button>
        </div>
      </div>
    </div>
  );
}
