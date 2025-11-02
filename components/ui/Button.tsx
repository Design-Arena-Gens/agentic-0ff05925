"use client";

import { forwardRef } from "react";
import { cn } from "@/lib/cn";

type ButtonProps = React.ButtonHTMLAttributes<HTMLButtonElement> & {
  variant?: "primary" | "secondary" | "ghost" | "danger";
  size?: "sm" | "md" | "lg";
};

export const Button = forwardRef<HTMLButtonElement, ButtonProps>(
  ({ className, variant = "primary", size = "md", ...props }, ref) => {
    const base =
      "inline-flex items-center justify-center rounded-xl font-medium transition-base focus-ring disabled:cursor-not-allowed disabled:opacity-60";

    const variants: Record<NonNullable<ButtonProps["variant"]>, string> = {
      primary:
        "bg-[--brand] text-white hover:bg-[--brand-700] shadow-sm hover:shadow focus-visible:shadow-md",
      secondary:
        "bg-white text-slate-900 border border-slate-200 hover:bg-slate-50 shadow-sm",
      ghost:
        "bg-transparent text-slate-700 hover:bg-slate-100/60 dark:hover:bg-white/5",
      danger:
        "bg-[--danger] text-white hover:bg-red-600 shadow-sm hover:shadow",
    };

    const sizes: Record<NonNullable<ButtonProps["size"]>, string> = {
      sm: "h-9 px-3 text-sm",
      md: "h-11 px-4 text-sm",
      lg: "h-12 px-5 text-base",
    };

    return (
      <button
        ref={ref}
        className={cn(base, variants[variant], sizes[size], className)}
        {...props}
      />
    );
  }
);
Button.displayName = "Button";
