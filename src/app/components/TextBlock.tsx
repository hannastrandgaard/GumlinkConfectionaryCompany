import { useEffect, useRef, useCallback } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";

gsap.registerPlugin(ScrollTrigger);

const LINE1 = "A sales and concept partner delivering complete private label confectionery";
const LINE2 = "solutions, combining category insight, product development and international scalability.";

const line1Words = LINE1.split(" ");
const line2Words = LINE2.split(" ");

export function TextBlock() {
  const sectionRef = useRef<HTMLDivElement>(null);
  const textRef = useRef<HTMLParagraphElement>(null);
  const wordEls = useRef<(HTMLSpanElement | null)[]>([]);

  // Reset refs array each render to avoid stale entries
  wordEls.current = [];
  const setWordRef = useCallback((el: HTMLSpanElement | null, i: number) => {
    wordEls.current[i] = el;
  }, []);

  useEffect(() => {
    const els = wordEls.current.filter(Boolean) as HTMLSpanElement[];
    if (els.length === 0) return;

    const ctx = gsap.context(() => {
      // ── Scroll-driven progressive word highlight ──
      const tl = gsap.timeline({
        scrollTrigger: {
          trigger: sectionRef.current,
          start: "top 35%",
          end: "center 25%",
          scrub: 0.3,
        },
      });

      els.forEach((word) => {
        tl.fromTo(
          word,
          { opacity: 0.1, y: 8 },
          {
            opacity: 1,
            y: 0,
            duration: 1,
            ease: "power2.out",
          },
          ">-0.7"
        );
      });

      // ── Scroll parallax: text drifts up gently ──
      gsap.fromTo(
        textRef.current,
        { y: 40 },
        {
          y: -40,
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
      className="relative px-8 md:px-[60px] min-h-screen flex items-end justify-center pb-[15vh] -mt-[15vh] bg-white"
    >
      <div className="w-full max-w-[1310px] mx-auto">
        <p
          ref={textRef}
          className="text-center text-[clamp(1.1rem,2.4vw,35px)] leading-[1.2]"
          style={{ fontFamily: "'Cormorant Garamond', serif", fontWeight: 500 }}
        >
          {line1Words.map((word, i) => (
            <span key={`l1-${i}`}>
              <span
                ref={(el) => setWordRef(el, i)}
                className="text-black inline-block opacity-[0.1] will-change-[opacity,transform]"
              >
                {word}
              </span>
              {i < line1Words.length - 1 ? "\u00A0" : null}
            </span>
          ))}
          <br />
          {line2Words.map((word, i) => {
            const globalIdx = line1Words.length + i;
            return (
              <span key={`l2-${i}`}>
                <span
                  ref={(el) => setWordRef(el, globalIdx)}
                  className="text-black inline-block opacity-[0.1] will-change-[opacity,transform]"
                >
                  {word}
                </span>
                {i < line2Words.length - 1 ? "\u00A0" : null}
              </span>
            );
          })}
        </p>
      </div>
    </section>
  );
}