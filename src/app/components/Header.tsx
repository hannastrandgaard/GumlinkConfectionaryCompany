import { useEffect, useRef, useState } from "react";
import gsap from "gsap";
import svgPaths from "../../imports/svg-vfdnx6zu5l";

function Logo() {
  return (
    <div className="h-[38px] w-[126px] shrink-0">
      <svg className="block size-full" fill="none" preserveAspectRatio="xMidYMid meet" viewBox="0 0 149.24 45">
        <g id="Layer_1">
          <path d={svgPaths.p1e478680} fill="#861818" />
          <path d={svgPaths.pf89f800} fill="#2F3C58" />
          <path d={svgPaths.pcfcdc00} fill="#356D94" />
          <g>
            <path d={svgPaths.p3ff57d00} fill="#2F3C58" />
            <path d={svgPaths.p157b500} fill="#2F3C58" />
            <path d={svgPaths.p2bb38670} fill="#2F3C58" />
            <path d={svgPaths.p3e850b00} fill="#2F3C58" />
            <path d={svgPaths.p20465480} fill="#2F3C58" />
            <path d={svgPaths.p2f435f40} fill="#2F3C58" />
            <path d={svgPaths.p89b4680} fill="#2F3C58" />
            <path d={svgPaths.p3dde0100} fill="#2F3C58" />
            <path d={svgPaths.p3c27b300} fill="#2F3C58" />
            <path d={svgPaths.p25b87d30} fill="#2F3C58" />
            <path d={svgPaths.p3271f640} fill="#2F3C58" />
            <path d={svgPaths.p25810bf2} fill="#2F3C58" />
            <path d={svgPaths.p3ba36900} fill="#2F3C58" />
          </g>
          <g>
            <path d={svgPaths.p36da080} fill="#2F3C58" />
            <path d={svgPaths.p1a5d7500} fill="#2F3C58" />
            <path d={svgPaths.p2b9fe180} fill="#2F3C58" />
            <path d={svgPaths.p11b774f0} fill="#2F3C58" />
            <path d={svgPaths.p1af88b40} fill="#2F3C58" />
            <path d={svgPaths.p799e670} fill="#2F3C58" />
            <path d={svgPaths.pf38a200} fill="#2F3C58" />
          </g>
          <g>
            <path d={svgPaths.p29156a40} fill="#2F3C58" />
            <path d={svgPaths.p17db2780} fill="#2F3C58" />
            <path d={svgPaths.p1ed00f00} fill="#2F3C58" />
            <path d={svgPaths.p3d7c4280} fill="#2F3C58" />
            <path d={svgPaths.p5d6d00} fill="#2F3C58" />
            <path d={svgPaths.p311c5200} fill="#2F3C58" />
            <path d={svgPaths.p118d6f00} fill="#2F3C58" />
          </g>
        </g>
      </svg>
    </div>
  );
}

function ChevronDown() {
  return (
    <svg className="w-[5px] h-[3.5px] ml-[2px] shrink-0" fill="none" viewBox="0 0 5.46 3.43">
      <path
        d={svgPaths.p30077680}
        stroke="currentColor"
        strokeLinecap="round"
        strokeLinejoin="round"
        strokeWidth="0.9"
      />
    </svg>
  );
}

interface NavItemProps {
  label: string;
  hasDropdown?: boolean;
  dropdownItems?: string[];
  isOpen?: boolean;
  onOpen?: () => void;
  onClose?: () => void;
}

function NavItem({ label, hasDropdown, dropdownItems, isOpen, onOpen, onClose }: NavItemProps) {
  const timeoutRef = useRef<ReturnType<typeof setTimeout> | null>(null);

  const handleMouseEnter = () => {
    if (!hasDropdown || !onOpen) return;
    if (timeoutRef.current) clearTimeout(timeoutRef.current);
    onOpen();
  };

  const handleMouseLeave = () => {
    if (!hasDropdown || !onClose) return;
    timeoutRef.current = setTimeout(() => {
      onClose();
    }, 150);
  };

  useEffect(() => {
    return () => {
      if (timeoutRef.current) clearTimeout(timeoutRef.current);
    };
  }, []);

  return (
    <div
      className="relative"
      onMouseEnter={handleMouseEnter}
      onMouseLeave={handleMouseLeave}
    >
      <button
        className="flex items-center gap-[2px] text-[13px] leading-[1.2] text-black cursor-pointer bg-transparent border-none hover:opacity-60 transition-opacity duration-200 uppercase tracking-[0.12em]"
        style={{ fontFamily: "'Cormorant Garamond', serif" }}
        onClick={() => {
          if (hasDropdown && onOpen && onClose) {
            isOpen ? onClose() : onOpen();
          }
        }}
      >
        {label}
        {hasDropdown && (
          <span
            className="inline-flex transition-transform duration-250"
            style={{ transform: isOpen ? "rotate(180deg)" : "rotate(0deg)" }}
          >
            <ChevronDown />
          </span>
        )}
      </button>

      {/* Dropdown */}
      {hasDropdown && dropdownItems && (
        <div
          className="absolute top-full left-1/2 -translate-x-1/2 pt-3 pointer-events-none"
          style={{ opacity: isOpen ? 1 : 0, pointerEvents: isOpen ? "auto" : "none" }}
        >
          <div
            className="bg-[#f4ede6]/95 backdrop-blur-md rounded-[8px] py-3 px-1 min-w-[200px] transition-all duration-250"
            style={{
              transform: isOpen ? "translateY(0)" : "translateY(-6px)",
              opacity: isOpen ? 1 : 0,
              boxShadow: "0 8px 32px rgba(26,32,52,0.10)",
            }}
          >
            {dropdownItems.map((item) => (
              <a
                key={item}
                href="#"
                className="block px-5 py-[7px] text-[15px] leading-[1.3] text-[#1a2034] no-underline hover:bg-[#ebe3da]/60 rounded-[4px] mx-1 transition-colors duration-150"
                style={{ fontFamily: "'Cormorant Garamond', serif" }}
              >
                {item}
              </a>
            ))}
          </div>
        </div>
      )}
    </div>
  );
}

export function Header() {
  const headerRef = useRef<HTMLElement>(null);
  const [scrolled, setScrolled] = useState(false);
  const [openDropdown, setOpenDropdown] = useState<string | null>(null);
  const lastScrollY = useRef(0);
  const isHidden = useRef(false);
  const SCROLL_THRESHOLD = 10; // minimum delta to trigger hide/show

  useEffect(() => {
    // GSAP entrance animation
    gsap.fromTo(
      headerRef.current,
      { y: -80, opacity: 0 },
      { y: 0, opacity: 1, duration: 0.8, ease: "power3.out", delay: 0.1 }
    );

    const handleScroll = () => {
      const currentY = window.scrollY;
      const delta = currentY - lastScrollY.current;

      // Background blur when scrolled past hero area
      setScrolled(currentY > 50);

      // Only act when scroll delta exceeds threshold
      if (Math.abs(delta) < SCROLL_THRESHOLD) return;

      if (delta > 0 && currentY > 100 && !isHidden.current) {
        // Scrolling DOWN – hide header
        isHidden.current = true;
        gsap.to(headerRef.current, {
          y: -110,
          duration: 0.35,
          ease: "power2.inOut",
          overwrite: true,
        });
      } else if (delta < 0 && isHidden.current) {
        // Scrolling UP – show header
        isHidden.current = false;
        gsap.to(headerRef.current, {
          y: 0,
          duration: 0.4,
          ease: "power3.out",
          overwrite: true,
        });
      }

      lastScrollY.current = currentY;
    };

    window.addEventListener("scroll", handleScroll, { passive: true });
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  return (
    <header
      ref={headerRef}
      className={`fixed top-0 left-0 w-full z-50 transition-all duration-300 opacity-0 ${
        scrolled
          ? "bg-[#f4ede6]/70 backdrop-blur-md"
          : "bg-transparent"
      }`}
    >
      <div className="flex items-center justify-between px-8 md:px-[60px] py-3">
        {/* Logo */}
        <Logo />

        {/* Desktop Navigation */}
        <nav className="hidden md:flex items-center gap-[58px]">
          <NavItem
            label="Chewing gum"
            hasDropdown
            dropdownItems={[
              "Filled gum",
              "Sticks",
              "Mini-sticks",
              "Bubble gum",
              "Compressed gum",
              "Gumsticks",
              "Chewing gum packaging",
            ]}
            isOpen={openDropdown === "chewing-gum"}
            onOpen={() => setOpenDropdown("chewing-gum")}
            onClose={() => setOpenDropdown(null)}
          />
          <NavItem label="Mints" />
          <NavItem
            label="Candy"
            hasDropdown
            dropdownItems={[
              "Chewy candy",
              "Liquorice",
              "Lollipops",
              "Jellies",
              "Hard boiled candy",
              "Chocolate lentils",
              "Candy packaging",
            ]}
            isOpen={openDropdown === "candy"}
            onOpen={() => setOpenDropdown("candy")}
            onClose={() => setOpenDropdown(null)}
          />
          <NavItem label="About" />
          <NavItem label="Career" />
          <NavItem label="Contact" />
        </nav>

        {/* Mobile Hamburger */}
        <button
          className="md:hidden flex flex-col gap-[5px] bg-transparent border-none cursor-pointer p-1"
          aria-label="Menu"
        >
          <span className="block w-6 h-[2px] bg-black" />
          <span className="block w-6 h-[2px] bg-black" />
          <span className="block w-6 h-[2px] bg-black" />
        </button>
      </div>
    </header>
  );
}