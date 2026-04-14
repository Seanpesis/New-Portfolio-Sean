"use client";

import { useEffect, useState } from "react";
import { motion, useMotionValue, useSpring } from "framer-motion";

export default function CustomCursor() {
  const mouseX = useMotionValue(-200);
  const mouseY = useMotionValue(-200);
  const ringX  = useMotionValue(-200);
  const ringY  = useMotionValue(-200);

  const dotX = useSpring(mouseX, { damping: 20, stiffness: 500 });
  const dotY = useSpring(mouseY, { damping: 20, stiffness: 500 });
  const rX   = useSpring(ringX,  { damping: 30, stiffness: 180 });
  const rY   = useSpring(ringY,  { damping: 30, stiffness: 180 });

  const [hovering, setHovering]   = useState(false);
  const [clicking, setClicking]   = useState(false);
  const [visible,  setVisible]    = useState(false);

  useEffect(() => {
    const onMove = (e: MouseEvent) => {
      mouseX.set(e.clientX - 5);
      mouseY.set(e.clientY - 5);
      ringX.set(e.clientX - 20);
      ringY.set(e.clientY - 20);
      setVisible(true);
    };
    const onDown  = () => setClicking(true);
    const onUp    = () => setClicking(false);
    const onLeave = () => setVisible(false);
    const onEnter = () => setVisible(true);

    // hover state for interactive elements
    const attachHover = () => {
      document.querySelectorAll("a, button, [role='button'], input, textarea, select, label").forEach((el) => {
        (el as HTMLElement).addEventListener("mouseenter", () => setHovering(true));
        (el as HTMLElement).addEventListener("mouseleave", () => setHovering(false));
      });
    };

    window.addEventListener("mousemove",       onMove,  { passive: true });
    window.addEventListener("mousedown",        onDown);
    window.addEventListener("mouseup",          onUp);
    document.addEventListener("mouseleave",     onLeave);
    document.addEventListener("mouseenter",     onEnter);
    attachHover();

    const obs = new MutationObserver(attachHover);
    obs.observe(document.body, { childList: true, subtree: true });

    return () => {
      window.removeEventListener("mousemove",   onMove);
      window.removeEventListener("mousedown",   onDown);
      window.removeEventListener("mouseup",     onUp);
      document.removeEventListener("mouseleave",onLeave);
      document.removeEventListener("mouseenter",onEnter);
      obs.disconnect();
    };
  }, [mouseX, mouseY, ringX, ringY]);

  if (typeof window === "undefined") return null;

  return (
    <>
      {/* Small solid dot — NO mix-blend-difference (it blocks clicks in Chromium) */}
      <motion.div
        className="fixed top-0 left-0 z-[99999] pointer-events-none rounded-full"
        style={{ x: dotX, y: dotY, width: 10, height: 10, pointerEvents: "none" }}
        animate={{
          scale:   clicking ? 0.5 : hovering ? 0   : 1,
          opacity: visible  ? 1   : 0,
          backgroundColor: hovering ? "#818cf8" : "#ffffff",
        }}
        transition={{ duration: 0.12 }}
      />

      {/* Larger ring */}
      <motion.div
        className="fixed top-0 left-0 z-[99998] pointer-events-none rounded-full border-2"
        style={{ x: rX, y: rY, width: 40, height: 40, pointerEvents: "none" }}
        animate={{
          scale:        clicking ? 0.7 : hovering ? 1.6 : 1,
          opacity:      visible  ? 1   : 0,
          borderColor:  hovering ? "rgba(129,140,248,0.9)" : "rgba(34,211,238,0.5)",
          boxShadow:    hovering ? "0 0 16px rgba(129,140,248,0.4)" : "none",
        }}
        transition={{ duration: 0.18 }}
      />
    </>
  );
}
