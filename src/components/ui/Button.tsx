"use client";
import { motion } from "framer-motion";
import { cn } from "@/lib/utils";

interface Props {
  children: React.ReactNode;
  variant?: "primary" | "outline" | "ghost";
  href?: string;
  onClick?: () => void;
  className?: string;
  target?: string;
  rel?: string;
  download?: boolean;
}

export function Button({ children, variant = "primary", href, onClick, className, target, rel, download }: Props) {
  const base = cn(
    "relative inline-flex items-center gap-2 rounded-full px-6 py-3 text-sm font-semibold",
    "transition-all duration-200 overflow-hidden select-none cursor-pointer",
    variant === "primary" && "bg-[rgb(var(--accent-rgb))] text-white shadow-lg hover:shadow-glow-accent",
    variant === "outline" && "border-2 border-[rgb(var(--border-rgb))] text-[rgb(var(--ink))] hover:border-[rgb(var(--accent-rgb))] hover:text-[rgb(var(--accent-rgb))]",
    variant === "ghost" && "text-[rgb(var(--ink-muted))] hover:text-[rgb(var(--ink))]",
    className
  );

  const motionProps = {
    whileHover: { scale: 1.03, y: -1 },
    whileTap: { scale: 0.97 },
    transition: { type: "spring", stiffness: 400, damping: 25 },
  };

  if (href) {
    return (
      <motion.a href={href} target={target} rel={rel} download={download} className={base} {...motionProps}>
        {children}
      </motion.a>
    );
  }

  return (
    <motion.button onClick={onClick} className={base} {...motionProps}>
      {children}
    </motion.button>
  );
}
