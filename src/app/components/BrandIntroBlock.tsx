import { useRef, useEffect } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { DiscoverButton } from "./DiscoverButton";

gsap.registerPlugin(ScrollTrigger);

export function BrandIntroBlock() {
  const sectionRef = useRef<HTMLElement>(null);
  const labelRef = useRef<HTMLSpanElement>(null);
  const headlineRef = useRef<HTMLHeadingElement>(null);
  const bodyRef = useRef<HTMLParagraphElement>(null);
  const btnRef = useRef<HTMLButtonElement>(null);
  const textContainerRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const ctx = gsap.context(() => {
      const tl = gsap.timeline({
        scrollTrigger: {
          trigger: sectionRef.current,
          start: "top 70%",
          once: true,
        },
      });

      tl.fromTo(
        labelRef.current,
        { opacity: 0, y: 20 },
        { opacity: 1, y: 0, duration: 0.7, ease: "power2.out" }
      )
        .fromTo(
          headlineRef.current,
          { opacity: 0, y: 30 },
          { opacity: 1, y: 0, duration: 0.9, ease: "power2.out" },
          "-=0.4"
        )
        .fromTo(
          bodyRef.current,
          { opacity: 0, y: 20 },
          { opacity: 1, y: 0, duration: 0.7, ease: "power2.out" },
          "-=0.4"
        )
        .fromTo(
          btnRef.current,
          { opacity: 0, y: 20 },
          { opacity: 1, y: 0, duration: 0.6, ease: "power2.out" },
          "-=0.3"
        );

      // ── Scroll parallax effect on text ──
      if (textContainerRef.current) {
        gsap.fromTo(
          textContainerRef.current,
          { y: 0 },
          {
            y: -40,
            ease: "none",
            immediateRender: false,
            scrollTrigger: {
              trigger: sectionRef.current,
              start: "top bottom",
              end: "bottom top",
              scrub: 0.8,
            },
          }
        );
      }
    }, sectionRef);

    return () => ctx.revert();
  }, []);

  return (
    <section
      ref={sectionRef}
      className="relative py-32 md:py-44 flex items-center justify-center bg-[#f4ede6] px-6"
      style={{ fontFamily: "'Cormorant Garamond', serif" }}
    >
      <div ref={textContainerRef} className="flex flex-col items-center text-center max-w-[680px]">
        {/* Small uppercase label */}
        <span
          ref={labelRef}
          className="text-[11px] md:text-[12px] tracking-[0.25em] uppercase text-black/70 mb-8 md:mb-10 opacity-0"
        >
          Our Confectionery
        </span>

        {/* Large headline – "our" italic, "craft" regular */}
        <h2
          ref={headlineRef}
          className="text-black leading-[0.95] mb-10 md:mb-14 opacity-0"
          style={{ fontSize: "clamp(3.5rem, 8vw, 120px)" }}
        >
          <span className="italic font-light">our</span>{" "}
          <span className="font-semibold">craft</span>
        </h2>

        {/* Body text */}
        <p
          ref={bodyRef}
          className="text-[14px] md:text-[16px] leading-[1.8] text-black/65 max-w-[520px] opacity-0 mb-8 md:mb-10"
        >
          For over a century, we have perfected the art of confectionery — from
          hand-pulled candy to precision-coated mints. Every product is crafted
          with care, consistency, and a deep respect for tradition. We partner
          with brands worldwide to bring their sweetest ideas to life.
        </p>

        {/* CTA Button */}
        <DiscoverButton
          ref={btnRef}
          label="Discover our products"
          variant="dark"
          className="opacity-0"
        />
      </div>
    </section>
  );
}