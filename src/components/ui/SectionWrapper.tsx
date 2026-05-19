"use client";
import { motion, useInView } from "framer-motion";
import { useRef } from "react";
import { cn } from "@/lib/utils";

interface Props {
  id?: string;
  className?: string;
  children: React.ReactNode;
  as?: "section" | "div";
}

export function SectionWrapper({ id, className, children, as = "section" }: Props) {
  const ref = useRef<HTMLDivElement>(null);
  const inView = useInView(ref, { once: true, margin: "-80px" });
  const Tag = as;

  return (
    <Tag id={id}>
      <motion.div
        ref={ref}
        initial={{ opacity: 0, y: 32 }}
        animate={inView ? { opacity: 1, y: 0 } : {}}
        transition={{ duration: 0.7, ease: [0.22, 1, 0.36, 1] }}
        className={cn("relative", className)}
      >
        {children}
      </motion.div>
    </Tag>
  );
}
