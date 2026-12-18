import React from "react";
import { cn } from "@/lib/utils";

interface ButtonBaseProps {
  variant?: "primary" | "secondary" | "outline" | "terracotta" | "ghost" | "dark-secondary";
  size?: "sm" | "md" | "lg";
  children: React.ReactNode;
  className?: string;
}

type ButtonAsButton = ButtonBaseProps &
  React.ButtonHTMLAttributes<HTMLButtonElement> & {
    as?: "button";
    href?: never;
  };

type ButtonAsAnchor = ButtonBaseProps &
  React.AnchorHTMLAttributes<HTMLAnchorElement> & {
    as: "a";
    href: string;
  };

export type ButtonProps = ButtonAsButton | ButtonAsAnchor;

export function Button({
  variant = "primary",
  size = "md",
  className,
  children,
  ...props
}: ButtonProps) {
  const baseStyles =
    "inline-flex items-center justify-center gap-2 font-medium rounded-lg whitespace-nowrap transition-[color,background-color,border-color,transform] duration-150 ease-[cubic-bezier(0.22,1,0.36,1)] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#8E563B] focus-visible:ring-offset-2 active:scale-[0.98] select-none text-sm";

  const sizeStyles = {
    sm: "h-9 px-4",
    md: "h-11 px-5",
    lg: "h-12 px-6",
  };

  const variantStyles = {
    primary:
      "bg-[#252722] text-[#F5F1EA] hover:bg-[#1D1E1A] shadow-editorial-sm",
    terracotta:
      "bg-[#8E563B] text-[#F5F1EA] hover:bg-[#7A4830] shadow-editorial-sm",
    secondary:
      "bg-[#F5F1EA] text-[#252722] hover:bg-[#DFD8CC] border border-[#252722]/15 shadow-editorial-sm",
    outline:
      "bg-transparent text-[#252722] border border-[#252722]/15 hover:border-[#252722]/35 hover:bg-[#F5F1EA]",
    ghost:
      "bg-transparent text-[#57554B] hover:text-[#252722] hover:bg-[#F5F1EA]/70",
    "dark-secondary":
      "bg-[#353830] text-[#F5F1EA] hover:bg-[#43463C] border border-[#F5F1EA]/12",
  };

  const combinedClasses = cn(
    baseStyles,
    sizeStyles[size],
    variantStyles[variant],
    className
  );

  if (props.as === "a") {
    const { as, ...anchorProps } = props;
    return (
      <a className={combinedClasses} {...anchorProps}>
        {children}
      </a>
    );
  }

  const { as, ...buttonProps } = props;
  return (
    <button className={combinedClasses} {...buttonProps}>
      {children}
    </button>
  );
}
