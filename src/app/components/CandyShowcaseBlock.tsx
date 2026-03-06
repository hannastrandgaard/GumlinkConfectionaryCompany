import { useEffect, useRef, useState } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";

// Candy images
import imgCandyBall from "../../assets/striped_candy.png";
import imgGum from "../../assets/gum.png";
import imgMint from "../../assets/74a02ce430cb69bf0bb6c7da87e8e86fe8c08222.png";
import { DiscoverButton } from "./DiscoverButton";

gsap.registerPlugin(ScrollTrigger);

interface CandyVariant {
  id: string;
  name: string;
  subLabel: string | null;
  image: string;
  headline: string;
  boldText: string;
  description: string;
  annotations: { label: string; position: "top" | "mid" | "bottom" }[];
  sizeLabel: string;
  rounded: boolean;
  transparentBg: boolean;
}

const B2B_ANNOTATIONS = [
  { label: "FRA IDÉ TIL HYLDE", position: "top" as const },
  { label: "END TO END PRIVATE LABEL", position: "mid" as const },
  { label: "SKRÆDDERSYET TIL DIT BRAND", position: "bottom" as const },
];

const VARIANTS: CandyVariant[] = [
  {
    id: "gum",
    name: "Gum",
    subLabel: null,
    image: imgGum,
    headline: "bubble gum",
    boldText:
      "OUR SIGNATURE BUBBLEGUM BLENDS CLASSIC FLAVOUR WITH A PERFECTLY CHEWY TEXTURE...",
    description:
      "Made with natural chicle base and a proprietary flavour formula that keeps its taste longer than any competitor. Soft, stretchy, and endlessly fun.",
    annotations: B2B_ANNOTATIONS,
    sizeLabel: "ASSORTED PIECES",
    rounded: false,
    transparentBg: true,
  },
  {
    id: "candy",
    name: "Candy",
    subLabel: "Striped Classic",
    image: imgCandyBall,
    headline: "striped classic",
    boldText:
      "THE STRIPED CLASSIC IS OUR MOST ICONIC HARD CANDY, CRAFTED WITH TRADITION...",
    description:
      "Our Striped Classic is hand-pulled using century-old techniques. Each candy features the signature spiral pattern that has defined our brand since 1920.",
    annotations: B2B_ANNOTATIONS,
    sizeLabel: "ASSORTED PIECES",
    rounded: true,
    transparentBg: false,
  },
  {
    id: "mint",
    name: "Mint",
    subLabel: null,
    image: imgMint,
    headline: "cool mint",
    boldText:
      "THE COOL MINT DISC DELIVERS A REFRESHING BURST THAT LINGERS PERFECTLY...",
    description:
      "Triple-distilled peppermint oil meets smooth sugar coating. Our mints dissolve slowly, releasing waves of cool flavour over several minutes.",
    annotations: B2B_ANNOTATIONS,
    sizeLabel: "18 MM DISC",
    rounded: false,
    transparentBg: true,
  },
];

const THUMB_IMAGES: Record<string, string> = {
  gum: imgGum,
  candy: imgCandyBall,
  mint: imgMint,
};

const RIGHT_ITEMS = [
  { big: "100", rest: "års ekspertise" },
  { big: null, rest: "Fra idé til hylde" },
  { big: null, rest: "End to end private label" },
];

export function CandyShowcaseBlock() {
  const [activeId, setActiveId] = useState("candy");
  const sectionRef = useRef<HTMLDivElement>(null);
  const headlineRef = useRef<HTMLDivElement>(null);
  const italicRevealRef = useRef<HTMLSpanElement>(null);
  const leftColRef = useRef<HTMLDivElement>(null);
  const centerRef = useRef<HTMLDivElement>(null);
  const annotationsRef = useRef<HTMLDivElement>(null);
  const sizeRef = useRef<HTMLDivElement>(null);
  const thumbsRef = useRef<HTMLDivElement>(null);
  const productImgRef = useRef<HTMLImageElement>(null);

  const active = VARIANTS.find((v) => v.id === activeId)!;

  // Entrance animations
  useEffect(() => {
    const ctx = gsap.context(() => {
      const trigger = {
        trigger: sectionRef.current,
        start: "top 75%",
        toggleActions: "play none none none",
      };

      // Headline – "behind the" slides up, italic gets a masked reveal
      if (headlineRef.current) {
        const introSpan = headlineRef.current.children[0];
        gsap.fromTo(
          introSpan,
          { y: 60, opacity: 0 },
          {
            y: 0,
            opacity: 1,
            duration: 1,
            ease: "power3.out",
            scrollTrigger: trigger,
            clearProps: "y", // Clear y transform after entrance so parallax can work
          }
        );
      }

      // Italic headline – clip-path reveal from below
      if (italicRevealRef.current) {
        gsap.fromTo(
          italicRevealRef.current,
          {
            clipPath: "inset(100% 0% 0% 0%)",
            y: 30,
            opacity: 0,
          },
          {
            clipPath: "inset(0% 0% 0% 0%)",
            y: 0,
            opacity: 1,
            duration: 1.2,
            ease: "power3.out",
            delay: 0.25,
            scrollTrigger: trigger,
          }
        );
      }

      // Left column text
      if (leftColRef.current) {
        gsap.fromTo(
          leftColRef.current.children,
          { y: 40, opacity: 0 },
          {
            y: 0,
            opacity: 1,
            duration: 0.9,
            ease: "power3.out",
            stagger: 0.15,
            delay: 0.3,
            scrollTrigger: trigger,
            clearProps: "y", // Clear y transform after entrance so parallax can work
          }
        );
      }

      // Center image – scale bounce
      if (centerRef.current) {
        gsap.fromTo(
          centerRef.current,
          { scale: 0.7, opacity: 0 },
          {
            scale: 1,
            opacity: 1,
            duration: 1.2,
            ease: "back.out(1.3)",
            scrollTrigger: trigger,
          }
        );
      }

      // Right annotations
      if (annotationsRef.current) {
        gsap.fromTo(
          annotationsRef.current.children,
          { x: 50, opacity: 0 },
          {
            x: 0,
            opacity: 1,
            duration: 0.8,
            ease: "power3.out",
            stagger: 0.2,
            delay: 0.4,
            scrollTrigger: trigger,
          }
        );
      }

      // Size label
      if (sizeRef.current) {
        gsap.fromTo(
          sizeRef.current,
          { y: 20, opacity: 0 },
          {
            y: 0,
            opacity: 1,
            duration: 0.7,
            ease: "power2.out",
            delay: 0.6,
            scrollTrigger: trigger,
          }
        );
      }

      // Thumbnails
      if (thumbsRef.current) {
        gsap.fromTo(
          thumbsRef.current.children,
          { y: 30, opacity: 0 },
          {
            y: 0,
            opacity: 1,
            duration: 0.6,
            ease: "power2.out",
            stagger: 0.08,
            delay: 0.7,
            scrollTrigger: trigger,
          }
        );
      }

      // ── Scroll parallax effects ──
      const parallaxDefaults = {
        trigger: sectionRef.current,
        start: "top bottom",
        end: "bottom top",
        scrub: true,
      };

      // Center image – strong parallax (moves down slower)
      if (centerRef.current) {
        gsap.fromTo(
          centerRef.current,
          { y: 0 },
          {
            y: -80,
            ease: "none",
            immediateRender: false,
            scrollTrigger: { ...parallaxDefaults, scrub: 1.2 },
          }
        );
      }

      // Left column text – subtle parallax (moves up slightly)
      if (leftColRef.current) {
        gsap.fromTo(
          leftColRef.current,
          { y: 0 },
          {
            y: -25,
            ease: "none",
            immediateRender: false,
            scrollTrigger: { ...parallaxDefaults, scrub: 0.8 },
          }
        );
      }

      // Headline – parallax effect
      if (headlineRef.current) {
        gsap.fromTo(
          headlineRef.current,
          { y: 0 },
          {
            y: -30,
            ease: "none",
            immediateRender: false,
            scrollTrigger: { ...parallaxDefaults, scrub: 0.7 },
          }
        );
      }

      // Italic reveal – parallax effect
      if (italicRevealRef.current) {
        gsap.fromTo(
          italicRevealRef.current,
          { y: 0 },
          {
            y: -25,
            ease: "none",
            immediateRender: false,
            scrollTrigger: { ...parallaxDefaults, scrub: 0.7 },
          }
        );
      }

      // Right annotations – parallax effect on container
      if (annotationsRef.current) {
        gsap.fromTo(
          annotationsRef.current,
          { y: 0 },
          {
            y: -20,
            ease: "none",
            immediateRender: false,
            scrollTrigger: { ...parallaxDefaults, scrub: 0.9 },
          }
        );

        // Individual parallax for each annotation
        if (annotationsRef.current.children) {
          Array.from(annotationsRef.current.children).forEach((child, index) => {
            const parallaxAmount = -15 - index * 5; // Different speeds for depth
            gsap.fromTo(
              child,
              { y: 0 },
              {
                y: parallaxAmount,
                ease: "none",
                immediateRender: false,
                scrollTrigger: { ...parallaxDefaults, scrub: 0.7 + index * 0.1 },
              }
            );
          });
        }
      }

      // Size label – parallax effect
      if (sizeRef.current) {
        gsap.fromTo(
          sizeRef.current,
          { y: 0 },
          {
            y: -15,
            ease: "none",
            immediateRender: false,
            scrollTrigger: { ...parallaxDefaults, scrub: 0.8 },
          }
        );
      }
    }, sectionRef);

    return () => ctx.revert();
  }, []);

  // Image transition on variant change
  useEffect(() => {
    if (productImgRef.current) {
      gsap.fromTo(
        productImgRef.current,
        { scale: 0.85, opacity: 0, rotate: -5 },
        {
          scale: 1,
          opacity: 1,
          rotate: 0,
          duration: 0.6,
          ease: "back.out(1.4)",
          overwrite: true,
        }
      );
    }
  }, [activeId]);

  return (
    <section
      ref={sectionRef}
      className="w-full bg-[#f4ede6] py-24 md:py-32 px-6 md:px-16"
      style={{ fontFamily: "'Cormorant Garamond', serif" }}
    >
      <div className="max-w-[1400px] mx-auto">
        {/* Main grid – 3 columns on desktop */}
        <div className="grid grid-cols-1 md:grid-cols-[1fr_auto_1fr] gap-8 md:gap-12 items-center">
          {/* ─── LEFT COLUMN ─── */}
          <div className="flex flex-col gap-6">
            {/* Headline */}
            <div ref={headlineRef} className="flex flex-col">
              <span className="text-[clamp(2rem,3.5vw,48px)] text-black leading-[1.1]">
                behind the
              </span>
              <span
                ref={italicRevealRef}
                className="text-[clamp(2.8rem,5vw,72px)] text-black leading-[0.95] italic"
              >
                {active.headline}
              </span>
            </div>

            {/* Description */}
            <div ref={leftColRef} className="flex flex-col gap-5 max-w-[380px]">
              <p className="text-[11px] md:text-[13px] tracking-[0.08em] uppercase text-black leading-[1.5]">
                {active.boldText}
              </p>
              <p className="text-[13px] md:text-[15px] text-[#5a5a5a] leading-[1.6]">
                {active.description}
              </p>
              {/* CTA */}
              <DiscoverButton label="Discover more" variant="dark" className="mt-2" />
            </div>
          </div>

          {/* ─── CENTER – Product Image ─── */}
          <div
            ref={centerRef}
            className="relative flex flex-col items-center"
          >
            <div
              className={`relative w-[clamp(220px,30vw,400px)] aspect-square flex items-center justify-center ${
                active.transparentBg ? "" : "overflow-hidden"
              } ${
                active.rounded ? "rounded-full" : active.transparentBg ? "" : "rounded-2xl"
              }`}
            >
              <img
                ref={productImgRef}
                src={active.image}
                alt={active.headline}
                className={`${
                  active.transparentBg
                    ? "w-full h-full object-contain mix-blend-multiply"
                    : "w-full h-full object-cover"
                }`}
              />
            </div>

            {/* Size indicator below image - aligned with Discover More button */}
            <div
              ref={sizeRef}
              className="flex flex-col items-center gap-2 mt-[calc(1.5rem+1.25rem+0.5rem)]"
            >
              <div className="flex items-center gap-3">
                <div className="w-[60px] md:w-[100px] h-px bg-[#1a2034]" />
                <div className="w-1.5 h-1.5 rounded-full bg-[#1a2034]" />
                <div className="w-[60px] md:w-[100px] h-px bg-[#1a2034]" />
              </div>
              <span className="text-[11px] md:text-[12px] tracking-[0.15em] uppercase text-[#888] mt-1">
                {active.sizeLabel}
              </span>
            </div>
          </div>

          {/* ─── RIGHT COLUMN – Annotations ─── */}
          <div
            ref={annotationsRef}
            className="flex flex-col gap-10 md:gap-14 py-4 md:pl-8"
          >
            {active.annotations.map((ann, i) => (
              <div key={i} className="flex items-center gap-3 md:gap-[20px]">
                <div className="w-[clamp(60px,8vw,120px)] shrink-0 flex items-center justify-end">
                  <div
                    className="h-px bg-[#1a2034] origin-right"
                    style={{ width: "100%" }}
                  />
                </div>
                <p className="text-black text-[clamp(0.7rem,1.2vw,18px)] leading-[1.2] whitespace-nowrap uppercase tracking-wide">
                  {ann.label}
                </p>
              </div>
            ))}
          </div>
        </div>

        {/* ─── BOTTOM – Product Selector Thumbnails ─── */}
        <div
          ref={thumbsRef}
          className="flex items-start justify-center gap-4 md:gap-8 mt-8 md:mt-12 flex-wrap"
        >
          {VARIANTS.map((variant) => {
            const isActive = variant.id === activeId;
            return (
              <button
                key={variant.id}
                onClick={() => setActiveId(variant.id)}
                className={`flex flex-col items-center gap-3 px-6 py-5 rounded-lg transition-all duration-300 cursor-pointer ${
                  isActive
                    ? "bg-[#ece7e0] shadow-none"
                    : "bg-transparent hover:bg-[#ece7e0]/50"
                }`}
                style={{ minWidth: 100 }}
              >
                <div
                  className={`w-14 h-14 md:w-16 md:h-16 overflow-hidden flex-shrink-0 ${
                    variant.rounded ? "rounded-full" : "rounded-lg"
                  }`}
                >
                  <img
                    src={THUMB_IMAGES[variant.id]}
                    alt={variant.name}
                    className={`w-full h-full ${
                      variant.transparentBg
                        ? "object-contain mix-blend-multiply p-0.5"
                        : "object-cover"
                    }`}
                  />
                </div>
                <span
                  className="text-[12px] md:text-[13px] tracking-[0.05em] text-center text-black leading-[1.3] whitespace-pre-line"
                >
                  {variant.name}
                </span>
                <span
                  className={`text-[10px] md:text-[11px] tracking-[0.05em] text-center italic leading-[1.3] whitespace-pre-line -mt-1 ${
                    variant.subLabel ? "text-[#888]" : "text-transparent select-none"
                  }`}
                >
                  {variant.subLabel || "\u00A0"}
                </span>
              </button>
            );
          })}
        </div>
      </div>
    </section>
  );
}