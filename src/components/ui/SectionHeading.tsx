import React from "react";
import { cn } from "@/lib/utils";

interface SectionHeadingProps {
  number?: string;
  title: string;
  subtitle?: string;
  align?: "left" | "split";
  theme?: "light" | "dark";
  rightContent?: React.ReactNode;
  className?: string;
}

export function SectionHeading({
  number,
  title,
  subtitle,
  align = "split",
  theme = "light",
  rightContent,
  className,
}: SectionHeadingProps) {
  const isDark = theme === "dark";

  if (align === "split") {
    return (
      <div className={cn("mb-10 md:mb-12", className)}>
        {number && (
          <div className="mb-3">
            <span
              className={cn(
                "font-mono text-xs font-medium tabular-nums",
                isDark ? "text-[#C98A6B]" : "text-[#8E563B]"
              )}
            >
              {number}
            </span>
          </div>
        )}

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 lg:gap-12 items-end">
          <div className="lg:col-span-6">
            <h2
              className={cn(
                "text-3xl sm:text-4xl font-medium tracking-[-0.02em] leading-[1.15]",
                isDark ? "text-[#F5F1EA]" : "text-[#252722]"
              )}
            >
              {title}
            </h2>
          </div>

          <div className="lg:col-span-6">
            {subtitle && (
              <p
                className={cn(
                  "text-base leading-relaxed font-normal max-w-xl",
                  isDark ? "text-[#C4BCAF]" : "text-[#57554B]"
                )}
              >
                {subtitle}
              </p>
            )}
            {rightContent}
          </div>
        </div>
      </div>
    );
  }

  return (
    <div className={cn("mb-10 md:mb-12 max-w-2xl", className)}>
      {number && (
        <span
          className={cn(
            "inline-block font-mono text-xs font-medium mb-3 tabular-nums",
            isDark ? "text-[#C98A6B]" : "text-[#8E563B]"
          )}
        >
          {number}
        </span>
      )}
      <h2
        className={cn(
          "text-3xl sm:text-4xl font-medium tracking-[-0.02em] leading-[1.15]",
          isDark ? "text-[#F5F1EA]" : "text-[#252722]"
        )}
      >
        {title}
      </h2>
      {subtitle && (
        <p
          className={cn(
            "mt-3 text-base leading-relaxed font-normal",
            isDark ? "text-[#C4BCAF]" : "text-[#57554B]"
          )}
        >
          {subtitle}
        </p>
      )}
    </div>
  );
}
