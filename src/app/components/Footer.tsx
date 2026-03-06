import svgPaths from "../../imports/svg-i97sacwr43";
import { useEffect, useRef } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";

gsap.registerPlugin(ScrollTrigger);

function Logo() {
  return (
    <div className="h-[50px] w-[166px]">
      <svg
        className="block size-full"
        fill="none"
        preserveAspectRatio="xMidYMid meet"
        viewBox="0 0 242.1 73"
      >
        <g id="Layer_1">
          <path d={svgPaths.pcb7c000} fill="#861818" />
          <path d={svgPaths.p1a342100} fill="#2F3C58" />
          <path d={svgPaths.p31918900} fill="#5F8DAD" />
          <g>
            <path d={svgPaths.p241cd500} fill="#2F3C58" />
            <path d={svgPaths.p1a2df500} fill="#2F3C58" />
            <path d={svgPaths.p2e6e9600} fill="#2F3C58" />
            <path d={svgPaths.p2d132ae0} fill="#2F3C58" />
            <path d={svgPaths.p16b7b2c0} fill="#2F3C58" />
            <path d={svgPaths.p84662c0} fill="#2F3C58" />
            <path d={svgPaths.p3c817500} fill="#2F3C58" />
            <path d={svgPaths.p7a5e700} fill="#2F3C58" />
            <path d={svgPaths.p349ea900} fill="#2F3C58" />
            <path d={svgPaths.p19af1a00} fill="#2F3C58" />
            <path d={svgPaths.p3eda5500} fill="#2F3C58" />
            <path d={svgPaths.padb4a00} fill="#2F3C58" />
            <path d={svgPaths.p36dad00} fill="#2F3C58" />
          </g>
          <g>
            <path d={svgPaths.p167cb9c0} fill="#2F3C58" />
            <path d={svgPaths.p51dad00} fill="#2F3C58" />
            <path d={svgPaths.p14d02f00} fill="#2F3C58" />
            <path d={svgPaths.p1bbe3b00} fill="#2F3C58" />
            <path d={svgPaths.p1b2ef600} fill="#2F3C58" />
            <path d={svgPaths.p3ef089c0} fill="#2F3C58" />
            <path d={svgPaths.p3101d500} fill="#2F3C58" />
          </g>
          <g>
            <path d={svgPaths.p3175700} fill="#2F3C58" />
            <path d={svgPaths.p339c5b00} fill="#2F3C58" />
            <path d={svgPaths.p30ed5a00} fill="#2F3C58" />
            <path d={svgPaths.p23c5d5f0} fill="#2F3C58" />
            <path d={svgPaths.p5296100} fill="#2F3C58" />
            <path d={svgPaths.p1fa17900} fill="#2F3C58" />
            <path d={svgPaths.p33b1a800} fill="#2F3C58" />
          </g>
        </g>
      </svg>
    </div>
  );
}

const navLinks = [
  { label: "Chewing gum", href: "#" },
  { label: "Mints", href: "#" },
  { label: "Candy", href: "#" },
  { label: "About", href: "#" },
  { label: "Career", href: "#" },
  { label: "Contact", href: "#" },
];

const legalLinks = [
  { label: "Private Policy", href: "#" },
  { label: "Terms and Conditions", href: "#" },
  { label: "Cookies", href: "#" },
];

export function Footer() {
  const footerRef = useRef<HTMLElement>(null);
  const contentRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const ctx = gsap.context(() => {
      // Subtle scroll parallax – content drifts up
      gsap.fromTo(
        contentRef.current,
        { y: 25 },
        {
          y: -15,
          ease: "none",
          immediateRender: false,
          scrollTrigger: {
            trigger: footerRef.current,
            start: "top bottom",
            end: "bottom top",
            scrub: 0.5,
          },
        }
      );
    }, footerRef);

    return () => ctx.revert();
  }, []);

  return (
    <footer
      ref={footerRef}
      className="w-full bg-[#f1e7dd] px-8 md:px-[60px] pt-10 pb-8 flex flex-col justify-end"
      style={{ fontFamily: "'Cormorant Garamond', serif" }}
    >
      {/* Main footer content */}
      <div ref={contentRef}>
        <div className="flex flex-col lg:flex-row gap-16 lg:gap-0 lg:justify-between">
          {/* Left column – Logo, contact, address */}
          <div className="flex flex-col gap-8 shrink-0">
            {/* Logo + contact */}
            <div className="flex flex-col gap-6">
              <Logo />
              <div className="flex flex-col gap-3 text-[14px] text-black leading-[1.2]">
                <p>+45 4647 5400</p>
                <p>Info@gumlinkcc.com</p>
              </div>
            </div>

            {/* Address */}
            <div className="text-[14px] text-black leading-[1.2]">
              <p>Gumlink Confectionery Company</p>
              <p>Lysholt Allé 11</p>
              <p>7100 Vejle, Denmark</p>
            </div>
          </div>

          {/* Right columns – Nav + Legal */}
          <div className="flex flex-col sm:flex-row gap-12 sm:gap-[clamp(60px,12vw,198px)]">
            {/* Navigation */}
            <div className="flex flex-col gap-[14px]">
              <p className="text-[12px] text-black opacity-40 leading-[1.2]">
                Gumlink Confectionery Company
              </p>
              {navLinks.map((link) => (
                <a
                  key={link.label}
                  href={link.href}
                  className="text-[14px] text-black leading-[1.2] hover:opacity-60 transition-opacity"
                >
                  {link.label}
                </a>
              ))}
            </div>

            {/* Legal links */}
            <div className="flex flex-col gap-[14px]">
              <p className="text-[12px] text-black opacity-40 leading-[1.2]">
                Links
              </p>
              {legalLinks.map((link) => (
                <a
                  key={link.label}
                  href={link.href}
                  className="text-[14px] text-black leading-[1.2] hover:opacity-60 transition-opacity"
                >
                  {link.label}
                </a>
              ))}
            </div>
          </div>
        </div>

        {/* Copyright */}
        <p className="text-[12px] text-black text-center leading-[1.2] mt-16">
          &copy; Copyright. Gumlink Confectionery Company A/S 2026. All Rights
          Reserved.
        </p>
      </div>
    </footer>
  );
}