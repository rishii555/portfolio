import React from "react";
import { ArrowDown } from "lucide-react";
import { cn } from "@/lib/utils";

interface SectionDividerProps {
  caption?: string;
  nextSectionId?: string;
  nextSectionTitle?: string;
  theme?: "light" | "dark";
  className?: string;
}

export function SectionDivider({
  caption,
  nextSectionId,
  nextSectionTitle,
  theme = "light",
  className,
}: SectionDividerProps) {
  const isDark = theme === "dark";

  const handleScroll = (e: React.MouseEvent<HTMLAnchorElement>) => {
    if (!nextSectionId) return;
    e.preventDefault();
    const element = document.getElementById(nextSectionId);
    if (element) {
      const offset = 70;
      const elementPosition = element.getBoundingClientRect().top;
      const offsetPosition = elementPosition + window.pageYOffset - offset;
      window.scrollTo({
        top: offsetPosition,
        behavior: "smooth",
      });
    }
  };

  return (
    <div className={cn("mt-14 pt-6 flex flex-col items-center text-center", className)}>
      {caption && (
        <p
          className={cn(
            "text-xs sm:text-sm max-w-xl font-normal mb-6 leading-relaxed",
            isDark ? "text-[#C4BCAF]" : "text-[#777568]"
          )}
        >
          {caption}
        </p>
      )}

      {nextSectionId && (
        <a
          href={`#${nextSectionId}`}
          onClick={handleScroll}
          className={cn(
            "group flex flex-col items-center gap-2 text-xs font-mono transition-colors",
            isDark
              ? "text-[#C4BCAF] hover:text-[#F5F1EA]"
              : "text-[#777568] hover:text-[#252722]"
          )}
          aria-label={`Scroll to ${nextSectionTitle || nextSectionId}`}
        >
          <div
            className={cn(
              "w-8 h-8 rounded-full border flex items-center justify-center transition-all duration-300 group-hover:border-[#A66B4F] group-hover:shadow-editorial-sm group-hover:translate-y-0.5",
              isDark
                ? "border-[#4A4C44] bg-[#2E302B] text-[#F5F1EA]"
                : "border-[#CFC8BC] bg-[#F5F1EA] text-[#252722]"
            )}
          >
            <ArrowDown className="w-3.5 h-3.5 group-hover:text-[#A66B4F] transition-colors" />
          </div>
          {nextSectionTitle && (
            <span
              className={cn(
                "font-sans text-xs font-semibold tracking-tight transition-colors group-hover:text-[#A66B4F]",
                isDark ? "text-[#F5F1EA]" : "text-[#252722]"
              )}
            >
              {nextSectionTitle}
            </span>
          )}
        </a>
      )}
    </div>
  );
}
