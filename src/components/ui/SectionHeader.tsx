"use client";
import { motion } from "framer-motion";
import { fadeUp } from "@/lib/variants";
import { cn } from "@/lib/utils";

interface Props {
  tag: string;
  title: string;
  subtitle?: string;
  light?: boolean;
  className?: string;
}

export function SectionHeader({ tag, title, subtitle, light, className }: Props) {
  return (
    <div className={cn("mb-14", className)}>
      <motion.span
        variants={fadeUp}
        initial="hidden"
        whileInView="visible"
        viewport={{ once: true }}
        custom={0}
        className={cn(
          "inline-block text-xs font-bold tracking-[0.2em] uppercase mb-3 font-mono",
          light ? "text-amber-300" : "text-[rgb(var(--accent-rgb))]"
        )}
      >
        {tag}
      </motion.span>
      <motion.h2
        variants={fadeUp}
        initial="hidden"
        whileInView="visible"
        viewport={{ once: true }}
        custom={0.1}
        className={cn(
          "font-display font-bold leading-[1.08] tracking-[-0.03em] mb-4",
          "text-3xl sm:text-4xl lg:text-5xl",
          light ? "text-white" : "text-[rgb(var(--ink))]"
        )}
      >
        {title}
      </motion.h2>
      {subtitle && (
        <motion.p
          variants={fadeUp}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true }}
          custom={0.2}
          className={cn(
            "text-base sm:text-lg leading-relaxed max-w-xl",
            light ? "text-white/55" : "text-[rgb(var(--ink-muted))]"
          )}
        >
          {subtitle}
        </motion.p>
      )}
    </div>
  );
}
