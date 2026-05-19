"use client";
import { useMousePosition } from "@/hooks/useScroll";
import { motion, useSpring } from "framer-motion";

export function CursorGlow() {
  const { x, y } = useMousePosition();
  const springX = useSpring(x, { stiffness: 80, damping: 20 });
  const springY = useSpring(y, { stiffness: 80, damping: 20 });

  return (
    <motion.div
      className="cursor-glow hidden lg:block"
      style={{ left: springX, top: springY }}
    />
  );
}
