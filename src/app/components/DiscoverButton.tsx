import { forwardRef } from "react";

interface DiscoverButtonProps {
  label?: string;
  variant?: "dark" | "light";
  className?: string;
  onClick?: () => void;
}

export const DiscoverButton = forwardRef<HTMLButtonElement, DiscoverButtonProps>(
  ({ label = "Discover more", variant = "dark", className = "" }, ref) => {
    const isDark = variant === "dark";

    // Colors based on variant
    const borderColor = isDark ? "border-[#1a2034]" : "border-white";
    const hoverBg = isDark ? "group-hover:bg-[#1a2034]" : "group-hover:bg-white";
    const strokeColor = isDark ? "stroke-[#1a2034]" : "stroke-white";
    const hoverStroke = isDark ? "group-hover:stroke-white" : "group-hover:stroke-[#1a2034]";
    const textColor = isDark ? "text-black" : "text-white";

    return (
      <button
        ref={ref}
        className={`flex items-center gap-3 group cursor-pointer ${className}`}
        style={{ fontFamily: "'Cormorant Garamond', serif" }}
      >
        <span
          className={`w-10 h-10 rounded-full border ${borderColor} flex items-center justify-center transition-all duration-300 ${hoverBg}`}
        >
          <svg
            width="14"
            height="14"
            viewBox="0 0 14 14"
            fill="none"
            className={`transition-colors duration-300 ${strokeColor} ${hoverStroke}`}
          >
            <path
              d="M1 7h12M8 2l5 5-5 5"
              strokeWidth="1.5"
              strokeLinecap="round"
              strokeLinejoin="round"
            />
          </svg>
        </span>
        <span
          className={`text-[12px] md:text-[13px] tracking-[0.15em] uppercase ${textColor} transition-transform duration-300 ease-out group-hover:translate-x-1.5`}
        >
          {label}
        </span>
      </button>
    );
  }
);

DiscoverButton.displayName = "DiscoverButton";
