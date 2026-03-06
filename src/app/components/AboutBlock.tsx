import { useEffect, useRef } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import videoBillede from "../../assets/Video.mp4";
import { DiscoverButton } from "./DiscoverButton";

gsap.registerPlugin(ScrollTrigger);

export function AboutBlock() {
  const sectionRef = useRef<HTMLDivElement>(null);
  const videoRef = useRef<HTMLVideoElement>(null);
  const labelRef = useRef<HTMLParagraphElement>(null);
  const headingRef = useRef<HTMLHeadingElement>(null);
  const bodyRef = useRef<HTMLParagraphElement>(null);
  const btnRef = useRef<HTMLButtonElement>(null);
  const textPanelRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const ctx = gsap.context(() => {
      const trigger = {
        trigger: sectionRef.current,
        start: "top 75%",
        toggleActions: "play none none none" as const,
      };

      // Video subtle parallax
      gsap.fromTo(
        videoRef.current,
        { scale: 1.08 },
        {
          scale: 1,
          ease: "none",
          scrollTrigger: {
            trigger: sectionRef.current,
            start: "top bottom",
            end: "bottom top",
            scrub: 1,
          },
        }
      );

      // Label slides up
      gsap.fromTo(
        labelRef.current,
        { y: 20, opacity: 0 },
        {
          y: 0,
          opacity: 1,
          duration: 0.6,
          ease: "power3.out",
          scrollTrigger: trigger,
        }
      );

      // Heading slides up
      gsap.fromTo(
        headingRef.current,
        { y: 40, opacity: 0 },
        {
          y: 0,
          opacity: 1,
          duration: 0.8,
          ease: "power3.out",
          delay: 0.15,
          scrollTrigger: trigger,
        }
      );

      // Body text slides up
      gsap.fromTo(
        bodyRef.current,
        { y: 30, opacity: 0 },
        {
          y: 0,
          opacity: 1,
          duration: 0.7,
          ease: "power3.out",
          delay: 0.3,
          scrollTrigger: trigger,
        }
      );

      // Button slides up
      gsap.fromTo(
        btnRef.current,
        { y: 20, opacity: 0 },
        {
          y: 0,
          opacity: 1,
          duration: 0.6,
          ease: "power3.out",
          delay: 0.45,
          scrollTrigger: trigger,
        }
      );

      // Scroll parallax – text panel drifts up gently
      gsap.fromTo(
        textPanelRef.current,
        { y: 30 },
        {
          y: -30,
          ease: "none",
          immediateRender: false,
          scrollTrigger: {
            trigger: sectionRef.current,
            start: "top bottom",
            end: "bottom top",
            scrub: 0.6,
          },
        }
      );
    }, sectionRef);

    return () => ctx.revert();
  }, []);

  return (
    <section
      ref={sectionRef}
      className="relative z-20 w-full overflow-hidden"
      style={{ fontFamily: "'Cormorant Garamond', serif" }}
    >
      {/* Full-width container matching Figma aspect ratio */}
      <div className="relative w-full" style={{ aspectRatio: "1728 / 1102" }}>
        {/* Background video */}
        <div className="absolute inset-0 overflow-hidden pointer-events-none">
          <video
            ref={videoRef}
            className="absolute h-full w-full left-0 top-0 will-change-transform object-cover"
            style={{
              imageRendering: "crisp-edges",
              WebkitImageRendering: "crisp-edges",
              transform: "translateZ(0)",
              backfaceVisibility: "hidden",
              filter: "contrast(1.1) saturate(1.1)",
              objectPosition: "center top",
            }}
            src={videoBillede}
            autoPlay
            loop
            muted
            playsInline
          />
        </div>

        {/* Content – pushed to the right */}
        <div className="absolute inset-0 flex items-center justify-end">
          {/* Frosted dark overlay panel */}
          <div
            className="
              flex flex-col justify-center
              h-full px-8 py-12 md:px-[60px] md:py-0
              bg-black/20 backdrop-blur-[1.5px]
              w-full md:w-[clamp(400px,43.75%,756px)]
            "
            style={{ height: "100%" }}
          >
            <div ref={textPanelRef} className="flex flex-col gap-[44px] items-start">
              {/* Text group */}
              <div className="flex flex-col gap-[24px] max-w-[584px]">
                <p
                  ref={labelRef}
                  className="text-[#fbfbfb] text-[clamp(0.65rem,0.85vw,12px)] tracking-[0.08em] uppercase leading-[1.3] opacity-0"
                >
                  About us
                </p>

                <h2
                  ref={headingRef}
                  className="text-[#fbfbfb] opacity-0 flex flex-col"
                >
                  <span className="text-[clamp(1.6rem,3.2vw,44px)] leading-[1.15]">
                    The path to
                  </span>
                  <span className="text-[clamp(2.2rem,4.8vw,68px)] leading-[0.95] italic">
                    private label
                  </span>
                </h2>

                <p
                  ref={bodyRef}
                  className="text-[#fbfbfb] text-[clamp(0.95rem,1.45vw,20px)] leading-[1.2] opacity-0"
                >
                  Over a century, we evolved from a one-man business into a
                  leading European chewing gum company. Following the sale of
                  DANDY and its iconic brands to Cadbury Schweppes in 2002, we
                  shifted our focus to private label. Since then, we have
                  leveraged our expertise to develop successful products for
                  partners worldwide.
                </p>
              </div>

              {/* Button */}
              <DiscoverButton
                ref={btnRef}
                label="Read more"
                variant="light"
                className="opacity-0"
              />
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}