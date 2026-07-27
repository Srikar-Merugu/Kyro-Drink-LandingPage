"use client";

import SmoothScroll from "@/components/SmoothScroll";
import CustomCursor from "@/components/CustomCursor";
import Navbar from "@/components/Navbar";
import HeroScrub from "@/components/HeroScrub";
import ThreeFlavours from "@/components/ThreeFlavours";
import WhyKyro from "@/components/WhyKyro";
import IngredientStory from "@/components/IngredientStory";
import CTA from "@/components/CTA";

export default function Home() {
  return (
    <SmoothScroll>
      <CustomCursor />
      <Navbar />

      {/* Hero 60 FPS Pinned Canvas Video Scrub Engine */}
      <HeroScrub />

      {/* Main Single-Page Product Landing Content */}
      <main className="relative z-10 bg-[#0F172A] w-full max-w-full overflow-x-hidden">
        <ThreeFlavours />
        <WhyKyro />
        <IngredientStory />
        <CTA />
      </main>
    </SmoothScroll>
  );
}
