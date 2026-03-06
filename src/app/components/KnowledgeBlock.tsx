import { useEffect, useRef } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { DiscoverButton } from "./DiscoverButton";
import videoJelly from "../../assets/honning.mp4";

gsap.registerPlugin(ScrollTrigger);

export function KnowledgeBlock() {
  const sectionRef = useRef<HTMLDivElement>(null);
  const labelRef = useRef<HTMLParagraphElement>(null);
  const headingRef = useRef<HTMLHeadingElement>(null);
  const bodyRef = useRef<HTMLParagraphElement>(null);
  const btnRef = useRef<HTMLButtonElement>(null);
  const textGroupRef = useRef<HTMLDivElement>(null);
  const videoRef = useRef<HTMLVideoElement>(null);

  useEffect(() => {
    const ctx = gsap.context(() => {
      const tl = gsap.timeline({
        scrollTrigger: {
          trigger: sectionRef.current,
          start: "top 75%",
          once: true,
        },
      });

      // Label slides up
      tl.fromTo(
        labelRef.current,
        { opacity: 0, y: 20 },
        { opacity: 1, y: 0, duration: 0.7, ease: "power2.out" }
      )
        // Heading slides up
        .fromTo(
          headingRef.current,
          { opacity: 0, y: 30 },
          { opacity: 1, y: 0, duration: 0.9, ease: "power2.out" },
          "-=0.4"
        )
        // Body text slides up
        .fromTo(
          bodyRef.current,
          { opacity: 0, y: 20 },
          { opacity: 1, y: 0, duration: 0.7, ease: "power2.out" },
          "-=0.4"
        )
        // Button slides up
        .fromTo(
          btnRef.current,
          { opacity: 0, y: 20 },
          { opacity: 1, y: 0, duration: 0.6, ease: "power2.out" },
          "-=0.3"
        );

      // ── Scroll parallax effects ──
      const parallaxDefaults = {
        trigger: sectionRef.current,
        start: "top bottom",
        end: "bottom top",
        scrub: true,
      };

      // Text group – main parallax container
      if (textGroupRef.current) {
        gsap.fromTo(
          textGroupRef.current,
          { y: 0 },
          {
            y: -50,
            ease: "none",
            immediateRender: false,
            scrollTrigger: { ...parallaxDefaults, scrub: 0.8 },
          }
        );
      }

      // Label – subtle parallax
      if (labelRef.current) {
        gsap.fromTo(
          labelRef.current,
          { y: 0 },
          {
            y: -20,
            ease: "none",
            immediateRender: false,
            scrollTrigger: { ...parallaxDefaults, scrub: 0.6 },
          }
        );
      }

      // Heading – stronger parallax
      if (headingRef.current) {
        gsap.fromTo(
          headingRef.current,
          { y: 0 },
          {
            y: -40,
            ease: "none",
            immediateRender: false,
            scrollTrigger: { ...parallaxDefaults, scrub: 1 },
          }
        );
      }

      // Body text – medium parallax
      if (bodyRef.current) {
        gsap.fromTo(
          bodyRef.current,
          { y: 0 },
          {
            y: -30,
            ease: "none",
            immediateRender: false,
            scrollTrigger: { ...parallaxDefaults, scrub: 0.9 },
          }
        );
      }

      // Button – subtle parallax
      if (btnRef.current) {
        gsap.fromTo(
          btnRef.current,
          { y: 0 },
          {
            y: -15,
            ease: "none",
            immediateRender: false,
            scrollTrigger: { ...parallaxDefaults, scrub: 0.7 },
          }
        );
      }

      // Video – parallax (moves slower, creating depth)
      if (videoRef.current) {
        gsap.fromTo(
          videoRef.current,
          { y: 0, scale: 1.1 },
          {
            y: 60,
            scale: 1,
            ease: "none",
            immediateRender: false,
            scrollTrigger: { ...parallaxDefaults, scrub: 1.5 },
          }
        );
      }
    }, sectionRef);

    return () => ctx.revert();
  }, []);

  return (
    <section
      ref={sectionRef}
      className="relative w-full bg-white"
      style={{ fontFamily: "'Cormorant Garamond', serif" }}
    >
      {/* Video background – full viewport */}
      <div className="relative w-full h-screen">
        <div className="absolute inset-0 overflow-hidden">
          <video
            ref={videoRef}
            autoPlay
            loop
            muted
            playsInline
            className="absolute left-0 top-0 w-full h-full object-cover -scale-y-100"
            src={videoJelly}
          />
          {/* Overlay */}
          <div className="absolute inset-0 bg-[#000000] opacity-[15%]" />
        </div>
      </div>

      {/* Text overlay – centered vertically and horizontally */}
      <div className="absolute inset-0 flex items-center justify-center px-8 md:px-[60px]">
        <div ref={textGroupRef} className="flex flex-col items-center gap-[24px] max-w-[540px] text-center">
          <p
            ref={labelRef}
            className="text-[#ffffff] text-[clamp(0.7rem,0.95vw,13px)] tracking-[0.08em] opacity-0"
          >
            KNOWLEDGE AND EXPERTISE
          </p>
          <h2
            ref={headingRef}
            className="text-[#ffffff] opacity-0 flex flex-col items-center"
          >
            <span className="text-[clamp(1.6rem,3.2vw,44px)] leading-[1.15]">
              New ideas, new products and new ways of doing things
            </span>
          </h2>
          <p
            ref={bodyRef}
            className="text-[#ffffff] text-[clamp(0.95rem,1.45vw,20px)] leading-[1.2] opacity-0"
          >
            We aim to inspire you with new ideas, new products, new concepts and
            new ways of doing things, all based on our knowledge of the market
            and the consumers. Our objective is to help strengthen your
            performance and position in the market.
          </p>
          <div className="flex justify-center">
            <DiscoverButton
              ref={btnRef}
              label="Learn more"
              variant="light"
              className="mt-2 opacity-0"
            />
          </div>
        </div>
      </div>
    </section>
  );
}