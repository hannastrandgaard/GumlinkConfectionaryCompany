import { useEffect, useRef } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import Lenis from "lenis";
import { Hero } from "./components/Hero";
import { Header } from "./components/Header";
import { CandyShowcaseBlock } from "./components/CandyShowcaseBlock";
import { BrandIntroBlock } from "./components/BrandIntroBlock";
import { KnowledgeBlock } from "./components/KnowledgeBlock";
import { CtaCareersBlock } from "./components/CtaCareersBlock";
import { AboutBlock } from "./components/AboutBlock";
import { Footer } from "./components/Footer";

gsap.registerPlugin(ScrollTrigger);

export default function App() {
  const wrapperRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    gsap.defaults({
      ease: "power2.out",
      duration: 0.8,
    });

    // Initialize Lenis for smooth scrolling
    const lenis = new Lenis({
      duration: 1.2,
      easing: (t) => Math.min(1, 1.001 - Math.pow(2, -10 * t)),
      orientation: "vertical",
      gestureOrientation: "vertical",
      smoothWheel: true,
      wheelMultiplier: 1,
      smoothTouch: false,
      touchMultiplier: 2,
      infinite: false,
    });

    // Integrate Lenis with GSAP ScrollTrigger
    function raf(time: number) {
      lenis.raf(time);
      requestAnimationFrame(raf);
    }

    requestAnimationFrame(raf);

    // Update ScrollTrigger when Lenis scrolls
    lenis.on("scroll", ScrollTrigger.update);

    // Cleanup
    return () => {
      lenis.destroy();
    };
  }, []);

  return (
    <div ref={wrapperRef} className="min-h-screen bg-white text-gray-900 overflow-x-clip">
      {/* Fixed Header */}
      <Header />

      {/* Hero section */}
      <Hero />

      {/* Brand introduction – "our craft" */}
      <BrandIntroBlock />

      {/* Candy showcase – "Striped Classic" module */}
      <CandyShowcaseBlock />

      {/* Knowledge & Expertise section */}
      <KnowledgeBlock />

      {/* Customisation + Careers section */}
      <div className="relative z-10 bg-white">
        <CtaCareersBlock />
      </div>

      {/* About / Heritage section */}
      <div className="relative z-20">
        <AboutBlock />
      </div>

      {/* Footer */}
      <Footer />
    </div>
  );
}