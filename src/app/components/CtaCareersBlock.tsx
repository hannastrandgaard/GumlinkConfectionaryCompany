import { useEffect, useRef } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import imgChokoknap from "../../assets/chokoknap.png";
import imgImage187 from "../../assets/Rulle.png";
import { DiscoverButton } from "./DiscoverButton";

gsap.registerPlugin(ScrollTrigger);

export function CtaCareersBlock() {
  const sectionRef = useRef<HTMLDivElement>(null);

  // Text refs – Customisation
  const custLabelRef = useRef<HTMLParagraphElement>(null);
  const custHeadingRef = useRef<HTMLHeadingElement>(null);
  const custBodyRef = useRef<HTMLParagraphElement>(null);
  const custBtnRef = useRef<HTMLButtonElement>(null);
  const custGroupRef = useRef<HTMLDivElement>(null);

  // Text refs – Careers
  const carLabelRef = useRef<HTMLParagraphElement>(null);
  const carHeadingRef = useRef<HTMLHeadingElement>(null);
  const carBodyRef = useRef<HTMLParagraphElement>(null);
  const carBtnRef = useRef<HTMLButtonElement>(null);
  const carGroupRef = useRef<HTMLDivElement>(null);

  // Candy outer refs → entrance
  const candy1Ref = useRef<HTMLDivElement>(null); // orange ball
  const candy2Ref = useRef<HTMLDivElement>(null); // red spiral

  // Candy parallax refs → scroll parallax (separate layer)
  const parallax1Ref = useRef<HTMLDivElement>(null);
  const parallax2Ref = useRef<HTMLDivElement>(null);

  // Candy inner refs → floating loop
  const float1Ref = useRef<HTMLDivElement>(null);
  const float2Ref = useRef<HTMLDivElement>(null);

  // Mouse move parallax refs
  const mouseMove1Ref = useRef<HTMLDivElement>(null); // chokoknap
  const mouseMove2Ref = useRef<HTMLDivElement>(null); // Rulle

  useEffect(() => {
    const ctx = gsap.context(() => {
      // ── Customisation text entrance ──
      const custTrigger = {
        trigger: custLabelRef.current,
        start: "top 82%",
        toggleActions: "play none none none" as const,
      };

      gsap.fromTo(
        custLabelRef.current,
        { y: 20, opacity: 0 },
        { y: 0, opacity: 1, duration: 0.6, ease: "power3.out", scrollTrigger: custTrigger }
      );
      gsap.fromTo(
        custHeadingRef.current,
        { y: 40, opacity: 0 },
        { y: 0, opacity: 1, duration: 0.8, ease: "power3.out", delay: 0.1, scrollTrigger: custTrigger }
      );
      gsap.fromTo(
        custBodyRef.current,
        { y: 30, opacity: 0 },
        { y: 0, opacity: 1, duration: 0.7, ease: "power3.out", delay: 0.2, scrollTrigger: custTrigger }
      );
      gsap.fromTo(
        custBtnRef.current,
        { y: 20, opacity: 0 },
        { y: 0, opacity: 1, duration: 0.6, ease: "power3.out", delay: 0.15, scrollTrigger: custTrigger }
      );

      // ── Careers text entrance ──
      const carTrigger = {
        trigger: carLabelRef.current,
        start: "top 82%",
        toggleActions: "play none none none" as const,
      };

      gsap.fromTo(
        carLabelRef.current,
        { y: 20, opacity: 0 },
        { y: 0, opacity: 1, duration: 0.6, ease: "power3.out", scrollTrigger: carTrigger }
      );
      gsap.fromTo(
        carHeadingRef.current,
        { y: 40, opacity: 0 },
        { y: 0, opacity: 1, duration: 0.8, ease: "power3.out", delay: 0.1, scrollTrigger: carTrigger }
      );
      gsap.fromTo(
        carBodyRef.current,
        { y: 30, opacity: 0 },
        { y: 0, opacity: 1, duration: 0.7, ease: "power3.out", delay: 0.2, scrollTrigger: carTrigger }
      );
      gsap.fromTo(
        carBtnRef.current,
        { y: 20, opacity: 0 },
        { y: 0, opacity: 1, duration: 0.6, ease: "power3.out", delay: 0.15, scrollTrigger: carTrigger }
      );

      // ── Candy entrance animations ──
      const candyTrigger = {
        trigger: sectionRef.current,
        start: "top 75%",
        toggleActions: "play none none none" as const,
      };

      // Orange ball – no entrance animation, always visible
      // (removed fade-in so it feels like you scroll down to discover it)

      // Red spiral – flies in from right (mirrored)
      gsap.fromTo(
        candy2Ref.current,
        { x: 100, opacity: 0, rotate: 5 },
        {
          x: 0, opacity: 1, rotate: -9.03, duration: 1.1, ease: "back.out(1.2)",
          scrollTrigger: { ...candyTrigger, start: "top 60%" },
        }
      );

      // ── Floating loops – on INNER wrappers ──
      const floatEls = [float1Ref.current, float2Ref.current];
      floatEls.forEach((el, i) => {
        gsap.to(el, {
          y: 4,
          duration: 3.5 + i * 0.6,
          repeat: -1,
          yoyo: true,
          ease: "sine.inOut",
          delay: i * 0.4,
        });
      });

      // ── Scroll parallax – on OUTER wrappers ──
      const scrollDefaults = {
        trigger: sectionRef.current,
        start: "top bottom",
        end: "bottom top",
        scrub: true,
      };

      // Orange ball drifts up slowly — on parallax wrapper
      gsap.fromTo(
        parallax1Ref.current,
        { y: 0, rotate: 0 },
        {
          y: -320,
          rotate: 360,
          ease: "none",
          immediateRender: false,
          scrollTrigger: { ...scrollDefaults, scrub: 0.6 },
        }
      );

      // Red spiral drifts down — on parallax wrapper
      gsap.fromTo(
        parallax2Ref.current,
        { y: 0 },
        {
          y: 100,
          rotate: -13,
          ease: "none",
          immediateRender: false,
          scrollTrigger: { ...scrollDefaults, scrub: 0.8 },
        }
      );

      // ── Scroll parallax – text groups ──
      // Customisation text drifts up
      gsap.fromTo(
        custGroupRef.current,
        { y: 35 },
        {
          y: -35,
          ease: "none",
          immediateRender: false,
          scrollTrigger: {
            trigger: custGroupRef.current,
            start: "top bottom",
            end: "bottom top",
            scrub: 0.5,
          },
        }
      );

      // Careers text drifts up
      gsap.fromTo(
        carGroupRef.current,
        { y: 35 },
        {
          y: -35,
          ease: "none",
          immediateRender: false,
          scrollTrigger: {
            trigger: carGroupRef.current,
            start: "top bottom",
            end: "bottom top",
            scrub: 0.5,
          },
        }
      );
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

      const mouseX = (e.clientX - centerX) / (rect.width / 2);
      const mouseY = (e.clientY - centerY) / (rect.height / 2);

      const intensity1 = 20; // chokoknap
      const intensity2 = 25; // Rulle

      if (mouseMove1Ref.current) {
        gsap.to(mouseMove1Ref.current, {
          duration: 0.3,
          ease: "power2.out",
          x: mouseX * intensity1 * 1.2,
          y: mouseY * intensity1 * 1.2,
        });
      }

      if (mouseMove2Ref.current) {
        gsap.to(mouseMove2Ref.current, {
          duration: 0.3,
          ease: "power2.out",
          x: mouseX * intensity2 * 1.2,
          y: mouseY * intensity2 * 1.2,
        });
      }
    };

    const handleMouseLeave = () => {
      [mouseMove1Ref.current, mouseMove2Ref.current].forEach((el) => {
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
      className="relative z-10 w-full bg-white"
      style={{ fontFamily: "'Cormorant Garamond', serif" }}
    >
      {/* ═══ Section 1 – Customisation (mirrored → right-aligned) ═══ */}
      <div className="relative w-full px-8 md:px-[60px] pt-24 md:pt-[150px] pb-32 md:pb-[180px]">
        <div className="relative z-10 flex flex-col items-end">
          <div ref={custGroupRef} className="flex flex-col gap-6 w-full md:w-[calc(7/12*100%)]">
            <p
              ref={custLabelRef}
              className="text-black text-[clamp(0.7rem,0.95vw,13px)] tracking-[0.08em] opacity-0"
            >
              CUSTOMISATION
            </p>
            <h2
              ref={custHeadingRef}
              className="text-[#1a2034] opacity-0 flex flex-col"
            >
              <span className="text-[clamp(1.6rem,3.2vw,44px)] leading-[1.15]">
                Get your own
              </span>
              <span className="text-[clamp(2.2rem,4.8vw,68px)] leading-[0.95] italic">
                unique product
              </span>
            </h2>
            <p
              ref={custBodyRef}
              className="text-black text-[clamp(0.95rem,1.45vw,20px)] leading-[1.2] opacity-0"
            >
              We go beyond standard products, delivering tailor-made solutions
              through advanced R&D, market insight, packaging design, and
              regulatory expertise.
            </p>
            <DiscoverButton
              ref={custBtnRef}
              label="Contact us"
              variant="dark"
              className="mt-4 opacity-0"
            />
          </div>
        </div>
      </div>

      {/* ═══ Section 2 – Careers (mirrored → left-aligned) ═══ */}
      <div className="relative w-full px-8 md:px-[60px] pt-8 md:pt-0 pb-32 md:pb-[180px]">
        <div ref={carGroupRef} className="relative z-10 flex flex-col gap-6 max-w-[614px]">
          <p
            ref={carLabelRef}
            className="text-black text-[clamp(0.7rem,0.95vw,13px)] tracking-[0.08em] opacity-0"
          >
            CAREERS &amp; OPPORTUNITIES
          </p>
          <h2
            ref={carHeadingRef}
            className="text-[#1a2034] opacity-0 flex flex-col"
          >
            <span className="text-[clamp(1.6rem,3.2vw,44px)] leading-[1.15]">
              Be a part of
            </span>
            <span className="text-[clamp(2.2rem,4.8vw,68px)] leading-[0.95] italic">
              Gumlink Confectionery
            </span>
          </h2>
          <p
            ref={carBodyRef}
            className="text-black text-[clamp(0.95rem,1.45vw,20px)] leading-[1.2] opacity-0"
          >
            We are regularly on the lookout for new talented colleagues who
            can contribute to the success of Gumlink Confectionery Company.
          </p>
          <DiscoverButton
            ref={carBtnRef}
            label="See current job openings"
            variant="dark"
            className="mt-2 opacity-0"
          />
        </div>
      </div>

      {/* ═══ Floating candy images ═══ */}

      {/* Orange ball – upper LEFT (mirrored) */}
      <div
        ref={candy1Ref}
        className="absolute w-[28%] max-w-[520px] aspect-square top-[8%] right-[60%] md:right-[65%] pointer-events-none"
      >
        <div ref={parallax1Ref} className="w-full h-full">
          <div ref={float1Ref} className="w-full h-full" style={{ transform: "translate3d(0px, 1.0761px, 0px)" }}>
            <div ref={mouseMove1Ref} className="w-full h-full relative">
              <div className="absolute inset-0 overflow-hidden pointer-events-none flex items-center justify-center">
                <img
                  alt="Orange gumball"
                  className="w-full h-full object-contain"
                  src={imgChokoknap}
                />
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Red spiral candy – center-RIGHT (mirrored) */}
      <div
        ref={candy2Ref}
        className="absolute w-[40%] max-w-[775px] aspect-square top-[32%] right-[2%] md:right-[3%] opacity-0 pointer-events-none"
      >
        <div ref={parallax2Ref} className="w-full h-full">
          <div ref={float2Ref} className="w-full h-full">
            <div ref={mouseMove2Ref} className="w-full h-full relative">
              <div className="absolute inset-0 overflow-hidden pointer-events-none flex items-center justify-center">
                <img
                  alt="Red spiral candy"
                  className="w-full h-full object-contain"
                  src={imgImage187}
                />
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}