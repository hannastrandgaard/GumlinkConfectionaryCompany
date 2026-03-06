import { useEffect, useRef } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import imgImage149 from "../../assets/Slikkepind.png";
import imgImage161 from "../../assets/Rød_bolsje.png";
import imgImage186 from "../../assets/cola.png";
import { DiscoverButton } from "./DiscoverButton";

gsap.registerPlugin(ScrollTrigger);

export function Hero() {
  const sectionRef = useRef<HTMLDivElement>(null);
  const headingRef = useRef<HTMLHeadingElement>(null);
  const subtitleRef = useRef<HTMLParagraphElement>(null);
  const ctaRef = useRef<HTMLButtonElement>(null);
  const textRef = useRef<HTMLDivElement>(null);

  // Outer refs → entrance + parallax
  const candy2Ref = useRef<HTMLDivElement>(null);
  const candy3Ref = useRef<HTMLDivElement>(null);
  const candy4Ref = useRef<HTMLDivElement>(null);

  // Inner refs → floating loop (separate element so transforms don't collide)
  const float2Ref = useRef<HTMLDivElement>(null);
  const float3Ref = useRef<HTMLDivElement>(null);
  const float4Ref = useRef<HTMLDivElement>(null);

  // Mouse move refs for parallax effect
  const mouseMove2Ref = useRef<HTMLDivElement>(null);
  const mouseMove3Ref = useRef<HTMLDivElement>(null);
  const mouseMove4Ref = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const ctx = gsap.context(() => {
      const tl = gsap.timeline({ defaults: { ease: "power3.out" } });

      // ── Text entrance ──
      tl.fromTo(
        headingRef.current,
        { y: 60, opacity: 0 },
        { y: 0, opacity: 1, duration: 1 }
      )
        .fromTo(
          subtitleRef.current,
          { y: 40, opacity: 0 },
          { y: 0, opacity: 1, duration: 0.8 },
          "-=0.5"
        )
        .fromTo(
          ctaRef.current,
          { y: 30, opacity: 0 },
          { y: 0, opacity: 1, duration: 0.6 },
          "-=0.4"
        );

      // ── Candy entrance animations ──
      tl.fromTo(
        candy3Ref.current,
        { x: 120, opacity: 0, rotate: 10 },
        { x: 0, opacity: 1, rotate: 0, duration: 1, ease: "back.out(1.2)" },
        0.4
      )
        .fromTo(
          candy2Ref.current,
          { y: 100, opacity: 0, scale: 0.8 },
          { y: 0, opacity: 1, scale: 1, duration: 1, ease: "back.out(1.2)" },
          0.5
        )
        .fromTo(
          candy4Ref.current,
          { x: 80, y: 80, opacity: 0, rotate: 40 },
          {
            x: 0,
            y: 0,
            opacity: 1,
            rotate: 12,
            duration: 1,
            ease: "back.out(1.2)",
          },
          0.6
        );

      // ── Floating loop – on INNER wrappers (won't conflict with parallax) ──
      const floatEls = [
        float2Ref.current,
        float3Ref.current,
        float4Ref.current,
      ];

      floatEls.forEach((el, i) => {
        gsap.to(el, {
          y: 4,
          duration: 3.5 + i * 0.5,
          repeat: -1,
          yoyo: true,
          ease: "sine.inOut",
          delay: 1.5 + i * 0.3,
        });
      });

      // ── Scroll parallax – on OUTER wrappers ──
      // Use fromTo with immediateRender:false so start values don't conflict
      // with the entrance animations that are still playing.
      const scrollDefaults = {
        trigger: sectionRef.current,
        start: "top top",
        end: "bottom top",
        scrub: true,
      };

      // Yellow lollipop rises UP over the hero text
      gsap.fromTo(
        candy2Ref.current,
        { y: 0 },
        {
          y: -800,
          ease: "none",
          immediateRender: false,
          scrollTrigger: {
            trigger: sectionRef.current,
            start: "top top",
            end: "bottom top",
            scrub: 1.2,
          },
        }
      );

      // Red cherry shifts down at medium speed
      gsap.fromTo(
        candy3Ref.current,
        { y: 0, rotate: 0 },
        {
          y: 180,
          rotate: -8,
          ease: "none",
          immediateRender: false,
          scrollTrigger: { ...scrollDefaults, scrub: 1 },
        }
      );

      // Orange gummy drifts down
      gsap.fromTo(
        candy4Ref.current,
        { y: 0, rotate: 12 },
        {
          y: 400,
          rotate: 30,
          ease: "none",
          immediateRender: false,
          scrollTrigger: {
            trigger: sectionRef.current,
            start: "top top",
            end: "bottom top",
            scrub: 1.5,
          },
        }
      );

      // Text fades + slides slightly as user scrolls away
      gsap.to(textRef.current, {
        y: -60,
        opacity: 0.3,
        ease: "none",
        scrollTrigger: { ...scrollDefaults, scrub: 0.5 },
      });
    }, sectionRef);

    return () => ctx.revert();
  }, []);

  // Mouse move parallax effect
  useEffect(() => {
    const handleMouseMove = (e: MouseEvent) => {
      if (!sectionRef.current) return;

      const rect = sectionRef.current.getBoundingClientRect();
      const centerX = rect.left + rect.width / 2;
      const centerY = rect.top + rect.height / 2;

      // Calculate mouse position relative to center (-1 to 1)
      const mouseX = (e.clientX - centerX) / (rect.width / 2);
      const mouseY = (e.clientY - centerY) / (rect.height / 2);

      // Different intensity for each candy
      const intensity2 = 20; // Yellow lollipop
      const intensity3 = 25; // Red cherry
      const intensity4 = 22; // Orange gummy

      // Apply transforms to each candy
      if (mouseMove2Ref.current) {
        gsap.to(mouseMove2Ref.current, {
          duration: 0.3,
          ease: "power2.out",
          x: mouseX * intensity2 * 1.2,
          y: mouseY * intensity2 * 1.2,
        });
      }

      if (mouseMove3Ref.current) {
        gsap.to(mouseMove3Ref.current, {
          duration: 0.3,
          ease: "power2.out",
          x: mouseX * intensity3 * 1.2,
          y: mouseY * intensity3 * 1.2,
        });
      }

      if (mouseMove4Ref.current) {
        gsap.to(mouseMove4Ref.current, {
          duration: 0.3,
          ease: "power2.out",
          x: mouseX * intensity4 * 1.2,
          y: mouseY * intensity4 * 1.2,
        });
      }
    };

    const handleMouseLeave = () => {
      // Reset to center position when mouse leaves
      [mouseMove2Ref.current, mouseMove3Ref.current, mouseMove4Ref.current].forEach((el) => {
        if (el) {
          gsap.to(el, {
            duration: 0.8,
            ease: "power2.out",
            x: 0,
            y: 0,
          });
        }
      });
    };

    const section = sectionRef.current;
    if (section) {
      section.addEventListener("mousemove", handleMouseMove);
      section.addEventListener("mouseleave", handleMouseLeave);
    }

    return () => {
      if (section) {
        section.removeEventListener("mousemove", handleMouseMove);
        section.removeEventListener("mouseleave", handleMouseLeave);
      }
    };
  }, []);

  return (
    <section
      ref={sectionRef}
      className="relative w-full min-h-[600px] h-screen max-h-[1011px] bg-[#f4ede6] z-10"
    >
      {/* Text content */}
      <div
        ref={textRef}
        className="absolute left-0 top-[34%] z-10 px-8 md:px-[60px] max-w-[900px] flex flex-col gap-6 md:gap-7"
      >
        <div className="flex flex-col" style={{ fontFamily: "'Cormorant Garamond', serif" }}>
          <h1
            ref={headingRef}
            className="text-black opacity-0 flex flex-col"
          >
            <span className="text-[clamp(2.5rem,5vw,80px)] leading-[1.15]">
              Full-line range of
            </span>
            <span className="text-[clamp(3.5rem,7.5vw,120px)] leading-[0.95] italic">
              chewing gum,
            </span>
            <span className="text-[clamp(3.5rem,7.5vw,120px)] leading-[0.95] italic">
              mints and candy
            </span>
          </h1>
          <p
            ref={subtitleRef}
            className="text-[11px] md:text-[13px] tracking-[0.08em] uppercase text-black/70 leading-[1.5] mt-6 md:mt-8 max-w-[500px] opacity-0"
          >
            A century of gum expertise. Built for modern retail.
          </p>
        </div>
        <DiscoverButton
          ref={ctaRef}
          label="Explore our capabilities"
          variant="dark"
          className="opacity-0"
        />
      </div>

      {/* Candy 2 - Yellow lollipop (below hero text) */}
      <div
        ref={candy2Ref}
        className="absolute w-[35%] max-w-[620px] aspect-[514/690] left-[27%] top-[78%] z-20 opacity-0"
      >
        <div ref={float2Ref} className="relative w-full h-full">
          <div ref={mouseMove2Ref} className="relative w-full h-full">
            <div className="absolute inset-0 overflow-hidden pointer-events-none flex items-center justify-center">
              <img
                alt="Yellow lollipop"
                className="h-full w-full object-contain"
                src={imgImage149}
              />
            </div>
          </div>
        </div>
      </div>

      {/* Candy 3 - Red cherry candy (upper center-right) */}
      <div
        ref={candy3Ref}
        className="absolute w-[33%] max-w-[565px] aspect-[467/408] left-[42%] top-[-4%] opacity-0 flex items-center justify-center"
      >
        <div ref={float3Ref} className="w-full h-full -scale-y-100 rotate-180">
          <div ref={mouseMove3Ref} className="w-full h-full relative">
            <div className="absolute inset-0 overflow-hidden pointer-events-none flex items-center justify-center">
              <img
                alt="Red cherry candy"
                className="h-[90%] w-[90%] object-contain"
                src={imgImage161}
              />
            </div>
          </div>
        </div>
      </div>

      {/* Candy 4 - Orange gummy bottle (right side) */}
      <div
        ref={candy4Ref}
        className="absolute w-[46%] max-w-[800px] aspect-[668/751] left-[58%] top-[28%] opacity-0 flex items-center justify-center"
      >
        <div ref={float4Ref} className="flex-none rotate-[12deg]">
          <div ref={mouseMove4Ref} className="relative" style={{ width: "clamp(150px, 25.7vw, 445px)", aspectRatio: "445/620" }}>
            <div className="absolute inset-0 overflow-hidden pointer-events-none flex items-center justify-center">
              <img
                alt="Orange gummy bottle candy"
                className="h-full w-full object-contain"
                src={imgImage186}
              />
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}