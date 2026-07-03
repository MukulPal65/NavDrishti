"use client";

import { motion } from "framer-motion";
import type { ButtonHTMLAttributes, ReactNode } from "react";
import { cn } from "@/lib/utils";

type ButtonVariant = "primary" | "secondary" | "ghost";

interface ButtonProps extends ButtonHTMLAttributes<HTMLButtonElement> {
  children: ReactNode;
  variant?: ButtonVariant;
}

const variants: Record<ButtonVariant, string> = {
  primary:
    "border-satellite-cyan/50 bg-satellite-cyan text-midnight-950 shadow-glow hover:bg-white",
  secondary:
    "border-white/15 bg-white/[0.07] text-white shadow-inner-light hover:border-satellite-cyan/40 hover:bg-white/[0.1]",
  ghost: "border-transparent bg-transparent text-white/75 hover:bg-white/[0.06] hover:text-white"
};

export function Button({ children, className, variant = "primary", ...props }: ButtonProps) {
  return (
    <motion.button
      whileHover={{ scale: 1.05 }}
      whileTap={{ scale: 0.95 }}
      className={cn(
        "inline-flex h-11 items-center justify-center gap-2 rounded-full border px-5 text-sm font-semibold transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-satellite-cyan focus-visible:ring-offset-2 focus-visible:ring-offset-midnight-950 disabled:pointer-events-none disabled:opacity-50",
        variants[variant],
        className
      )}
      {...props}
    >
      {children}
    </motion.button>
  );
}

