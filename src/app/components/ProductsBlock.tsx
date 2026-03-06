import { useEffect, useRef, useState, useCallback } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import imgImage164 from "../../assets/striped_candy.png";
import imgImage178 from "../../assets/gum.png";
import imgImage180 from "../../assets/Mints.png";

gsap.registerPlugin(ScrollTrigger);

type Category = "gum" | "candy" | "mint";

const CATEGORIES: { id: Category; label: string }[] = [
  { id: "gum", label: "GUM" },
  { id: "candy", label: "CANDY" },
  { id: "mint", label: "MINT" },
];

const CANDY_IMAGES: Record<
  Category,
  { src: string; alt: string; className: string; rounded?: boolean }
> = {
  candy: {
    src: imgImage164,
    alt: "Pink striped candy ball",
    className: "h-full w-full object-contain",
    rounded: true,
  },
  gum: {
    src: imgImage178,
    alt: "Colorful chewing gum pieces",
    className: "h-[110%] w-[110%] object-contain",
  },
  mint: {
    src: imgImage180,
    alt: "Mint candy discs",
    className: "h-full w-full object-contain",
  },
};

const RIGHT_ITEMS = [
  { big: "100", rest: "års ekspertise" },
  { big: null, rest: "Fra idé til hylde" },
  { big: null, rest: "End to end private label" },
];

export function ProductsBlock() {
  const [active, setActive] = useState<Category>("candy");
  const sectionRef = useRef<HTMLDivElement>(null);
  const labelsRef = useRef<HTMLDivElement>(null);
  const candyRef = useRef<HTMLDivElement>(null);
  const rightItemsRef = useRef<HTMLDivElement[]>([]);
  const linesRef = useRef<HTMLDivElement[]>([]);
  const rowRefs = useRef<HTMLDivElement[]>([]);
  const imageRefs = useRef<Record<Category, HTMLDivElement | null>>({
    gum: null,
    candy: null,
    mint: null,
  });

  // Auto-cycle through categories
  const pausedRef = useRef(false);

  useEffect(() => {
    const order: Category[] = ["candy", "gum", "mint"];
    const interval = setInterval(() => {
      if (pausedRef.current) return;
      setActive((prev) => {
        const idx = order.indexOf(prev);
        return order[(idx + 1) % order.length];
      });
    }, 2500);
    return () => clearInterval(interval);
  }, []);

  const handleMouseEnter = useCallback((id: Category) => {
    pausedRef.current = true;
    setActive(id);
  }, []);

  const handleMouseLeave = useCallback(() => {
    pausedRef.current = false;
  }, []);

  // Entrance animations
  useEffect(() => {
    const ctx = gsap.context(() => {
      const trigger = {
        trigger: sectionRef.current,
        start: "top 80%",
        end: "top 30%",
        toggleActions: "play none none none",
      };

      // Left labels – slide in from left with stagger
      gsap.fromTo(
        labelsRef.current!.children,
        { x: -60, opacity: 0 },
        {
          x: 0,
          opacity: 1,
          duration: 0.9,
          ease: "power3.out",
          stagger: 0.15,
          scrollTrigger: trigger,
        }
      );

      // Center candy – scale + fade
      gsap.fromTo(
        candyRef.current,
        { scale: 0.8, opacity: 0 },
        {
          scale: 1,
          opacity: 1,
          duration: 1.1,
          ease: "back.out(1.4)",
          scrollTrigger: trigger,
        }
      );

      // Right lines – grow width
      linesRef.current.forEach((line, i) => {
        gsap.fromTo(
          line,
          { scaleX: 0 },
          {
            scaleX: 1,
            duration: 0.7,
            ease: "power2.out",
            delay: 0.1 * i,
            scrollTrigger: trigger,
          }
        );
      });

      // Right text items – slide in from right
      rightItemsRef.current.forEach((item, i) => {
        gsap.fromTo(
          item,
          { x: 40, opacity: 0 },
          {
            x: 0,
            opacity: 1,
            duration: 0.8,
            ease: "power3.out",
            delay: 0.15 * i,
            scrollTrigger: trigger,
          }
        );
      });

      // ── Scroll parallax – different speeds for depth ──
      const parallaxBase = {
        trigger: sectionRef.current,
        start: "top bottom",
        end: "bottom top",
        scrub: true,
      };

      // Labels drift up slowly
      gsap.fromTo(
        labelsRef.current,
        { y: 0 },
        {
          y: -55,
          ease: "none",
          immediateRender: false,
          scrollTrigger: { ...parallaxBase, scrub: 0.5 },
        }
      );

      // Candy image drifts up a bit faster → feels closer
      gsap.fromTo(
        candyRef.current,
        { y: 0 },
        {
          y: -95,
          ease: "none",
          immediateRender: false,
          scrollTrigger: { ...parallaxBase, scrub: 0.6 },
        }
      );

      // Right items drift up with slight stagger via different amounts
      rowRefs.current.forEach((row, i) => {
        gsap.fromTo(
          row,
          { y: 0 },
          {
            y: -35 - i * 15,
            ease: "none",
            immediateRender: false,
            scrollTrigger: { ...parallaxBase, scrub: 0.4 },
          }
        );
      });
    }, sectionRef);

    return () => ctx.revert();
  }, []);

  // Crossfade images on category change
  useEffect(() => {
    const allCategories: Category[] = ["gum", "candy", "mint"];
    allCategories.forEach((cat) => {
      const el = imageRefs.current[cat];
      if (!el) return;
      gsap.killTweensOf(el);
      if (cat === active) {
        gsap.to(el, {
          opacity: 1,
          scale: 1,
          rotate: 0,
          duration: 0.45,
          ease: "power2.inOut",
          overwrite: true,
        });
      } else {
        gsap.to(el, {
          opacity: 0,
          scale: 0.95,
          rotate: -3,
          duration: 0.35,
          ease: "power2.inOut",
          overwrite: true,
        });
      }
    });
  }, [active]);

  return (
    <section
      ref={sectionRef}
      className="w-full min-h-screen flex items-center justify-center bg-white py-20 md:py-28 px-8 md:px-16"
    >
      <div className="max-w-[1400px] mx-auto flex flex-col md:flex-row items-center justify-center gap-12 md:gap-[52px]">
        {/* Left – GUM / CANDY / MINT + image */}
        <div className="flex items-center gap-10 md:gap-[173px]">
          <div
            ref={labelsRef}
            className="flex flex-col"
            style={{ fontFamily: "'Cormorant Garamond', serif" }}
          >
            {CATEGORIES.map(({ id, label }) => (
              <span
                key={id}
                onMouseEnter={() => handleMouseEnter(id)}
                onMouseLeave={handleMouseLeave}
                className="text-[clamp(2.2rem,4.2vw,61px)] leading-[1.2] cursor-pointer transition-colors duration-300"
                style={{ color: active === id ? "#000000" : "#a39f9f" }}
              >
                {label}
              </span>
            ))}
          </div>

          {/* Center – Candy images (stacked, crossfade) */}
          <div
            ref={candyRef}
            className="relative shrink-0 w-[clamp(200px,26vw,376px)] aspect-square opacity-0"
          >
            {(["gum", "candy", "mint"] as Category[]).map((cat) => {
              const img = CANDY_IMAGES[cat];
              return (
                <div
                  key={cat}
                  ref={(el) => {
                    imageRefs.current[cat] = el;
                  }}
                  className="absolute inset-0 overflow-hidden pointer-events-none flex items-center justify-center"
                  style={{
                    opacity: cat === "candy" ? 1 : 0,
                    borderRadius: img.rounded ? "9999px" : 0,
                  }}
                >
                  <img
                    alt={img.alt}
                    className={img.className}
                    src={img.src}
                  />
                </div>
              );
            })}
          </div>
        </div>

        {/* Right – Lines + Text */}
        <div
          className="flex flex-col gap-10 md:gap-14"
          style={{ fontFamily: "'Cormorant Garamond', serif" }}
        >
          {RIGHT_ITEMS.map((text, i) => (
            <div
              key={i}
              ref={(el) => {
                if (el) rowRefs.current[i] = el;
              }}
              className="flex items-center gap-3 md:gap-[20px]"
            >
              <div className="w-[clamp(100px,12vw,174px)] shrink-0 flex items-center justify-end">
                <div
                  ref={(el) => {
                    if (el) linesRef.current[i] = el;
                  }}
                  className="h-px bg-[#bfbfbf] origin-right"
                  style={{
                    width: "100%",
                  }}
                />
              </div>
              <p
                ref={(el) => {
                  if (el) rightItemsRef.current[i] = el;
                }}
                className="text-black text-[clamp(0.7rem,1.2vw,18px)] leading-[1.2] opacity-0 whitespace-nowrap uppercase tracking-wide"
              >
                {text.big ? (
                  <span className="text-[clamp(1.5rem,2.5vw,36px)] leading-[1.2] font-light">
                    {text.big}
                  </span>
                ) : null}
                {text.big ? " " : null}
                {text.rest}
              </p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}