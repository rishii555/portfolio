import React from "react";
import { cn } from "@/lib/utils";

interface BadgeProps extends React.HTMLAttributes<HTMLSpanElement> {
  variant?: "default" | "terracotta" | "cream" | "stone" | "dark" | "outline";
  children: React.ReactNode;
}

export function Badge({
  variant = "default",
  className,
  children,
  ...props
}: BadgeProps) {
  const variantStyles = {
    default: "bg-[#DFD8CC] text-[#252722] border border-[#252722]/10",
    terracotta: "bg-[#8E563B]/10 text-[#8E563B] border border-[#8E563B]/20",
    cream: "bg-[#F5F1EA] text-[#252722] border border-[#252722]/10",
    stone: "bg-[#D6CFC3] text-[#252722] border border-[#252722]/10",
    dark: "bg-[#252722] text-[#F5F1EA] border border-[#F5F1EA]/12",
    outline: "bg-transparent text-[#57554B] border border-[#252722]/12",
  };

  return (
    <span
      className={cn(
        "inline-flex items-center gap-2 px-3 py-1 text-xs font-mono rounded-md tabular-nums whitespace-nowrap transition-colors duration-150",
        variantStyles[variant],
        className
      )}
      {...props}
    >
      {children}
    </span>
  );
}
