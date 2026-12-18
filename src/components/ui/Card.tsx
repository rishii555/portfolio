import React from "react";
import { cn } from "@/lib/utils";

interface CardProps extends React.HTMLAttributes<HTMLDivElement> {
  children: React.ReactNode;
  variant?: "cream" | "stone" | "dark" | "sand";
  hoverEffect?: boolean;
}

export function Card({
  variant = "cream",
  className,
  hoverEffect = false,
  children,
  ...props
}: CardProps) {
  const variantStyles = {
    cream: "bg-[#F5F1EA] text-[#252722] border-[#252722]/10",
    stone: "bg-[#D6CFC3] text-[#252722] border-[#252722]/12",
    sand: "bg-[#EAE5DC] text-[#252722] border-[#252722]/10",
    dark: "bg-[#2B2D27] text-[#F5F1EA] border-[#F5F1EA]/10",
  };

  return (
    <div
      className={cn(
        "rounded-2xl border p-6 transition-[border-color,background-color] duration-150 ease-[cubic-bezier(0.22,1,0.36,1)]",
        variantStyles[variant],
        hoverEffect &&
          (variant === "dark"
            ? "hover:border-[#F5F1EA]/25"
            : "hover:border-[#252722]/25"),
        className
      )}
      {...props}
    >
      {children}
    </div>
  );
}
