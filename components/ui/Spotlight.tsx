"use client";

import { useEffect } from "react";
import { motion, useMotionValue, useSpring, useMotionTemplate } from "framer-motion";

export default function Spotlight() {
  const mouseX = useMotionValue(-1000);
  const mouseY = useMotionValue(-1000);
  const intensity = useMotionValue(0.04);

  const springX = useSpring(mouseX, { stiffness: 300, damping: 35, mass: 0.4 });
  const springY = useSpring(mouseY, { stiffness: 300, damping: 35, mass: 0.4 });
  const springIntensity = useSpring(intensity, { stiffness: 200, damping: 25 });

  const background = useMotionTemplate`radial-gradient(600px circle at ${springX}px ${springY}px, rgba(173, 250, 29, ${springIntensity}), transparent 80%)`;

  useEffect(() => {
    // Disable spotlight on touch-only devices
    if (typeof window === "undefined" || !window.matchMedia("(pointer: fine)").matches) {
      return;
    }

    const handleMouseMove = (e: MouseEvent) => {
      mouseX.set(e.clientX);
      mouseY.set(e.clientY);
    };

    const handleMouseOver = (e: MouseEvent) => {
      const target = e.target as HTMLElement | null;
      if (!target) return;
      const isInteractive =
        target.tagName.toLowerCase() === "a" ||
        target.tagName.toLowerCase() === "button" ||
        Boolean(target.closest("a")) ||
        Boolean(target.closest("button")) ||
        Boolean(target.closest(".group"));
      intensity.set(isInteractive ? 0.08 : 0.04);
    };

    window.addEventListener("mousemove", handleMouseMove, { passive: true });
    window.addEventListener("mouseover", handleMouseOver, { passive: true });

    return () => {
      window.removeEventListener("mousemove", handleMouseMove);
      window.removeEventListener("mouseover", handleMouseOver);
    };
  }, [mouseX, mouseY, intensity]);

  return (
    <motion.div
      className="pointer-events-none fixed inset-0 z-30"
      style={{ background }}
    />
  );
}
