"use client";

import Image from "next/image";
import { useEffect } from "react";
import {
  motion,
  useMotionValue,
  useReducedMotion,
  useSpring,
  useTransform,
} from "framer-motion";
import portraitImage from "@/public/me.png";

// Set to false to show the empty dashed cutout guide instead of the photo.
const SHOW_PORTRAIT = true;

// Subtle mouse-driven depth parallax: pixels of travel at the viewport edges.
const PARALLAX_X = 16;
const PARALLAX_Y = 11;

/**
 * Frameless, transparent portrait cutout slot.
 * Absolutely positioned over the stacked headline pair (z-10 over z-0 words),
 * anchored to the bottom of the shared headline wrapper. Its height tracks the
 * wrapper height, so mobile and desktop keep the same proportions. It never
 * blocks clicks or touches (pointer-events-none).
 */
export default function HeroPortraitSlot() {
  const prefersReducedMotion = useReducedMotion();
  const hasPortrait = SHOW_PORTRAIT;

  const pointerX = useMotionValue(0);
  const pointerY = useMotionValue(0);
  const springX = useSpring(pointerX, {
    stiffness: 110,
    damping: 18,
    mass: 0.45,
  });
  const springY = useSpring(pointerY, {
    stiffness: 110,
    damping: 18,
    mass: 0.45,
  });
  const x = useTransform(springX, (v) =>
    prefersReducedMotion ? 0 : v * PARALLAX_X,
  );
  const y = useTransform(springY, (v) =>
    prefersReducedMotion ? 0 : v * PARALLAX_Y,
  );

  useEffect(() => {
    if (prefersReducedMotion) return;
    // Skip touch devices: there is no hover pointer to drive the parallax.
    if (window.matchMedia("(pointer: coarse)").matches) return;

    const onMouseMove = (event: MouseEvent) => {
      pointerX.set(event.clientX / window.innerWidth - 0.5);
      pointerY.set(event.clientY / window.innerHeight - 0.5);
    };

    window.addEventListener("mousemove", onMouseMove, { passive: true });
    return () => window.removeEventListener("mousemove", onMouseMove);
  }, [prefersReducedMotion, pointerX, pointerY]);

  return (
    <motion.div
      aria-hidden={!hasPortrait}
      style={{ x, y }}
      className="pointer-events-none absolute bottom-[-0.04em] left-1/2 z-10 flex h-[102%] w-auto -translate-x-1/2 select-none items-end justify-center overflow-visible"
    >
      {hasPortrait ? (
        <Image
          src={portraitImage}
          alt="Portrait of Hanunnisa Diar"
          priority
          sizes="(max-width: 640px) 180px, 280px"
          className="h-full w-auto max-w-none select-none object-contain object-bottom"
          draggable={false}
        />
      ) : (
        /*
         * Empty cutout slot: transparent, faint dashed guide only.
         * To hide this guide: delete this placeholder block (or style
         * [data-placeholder="true"] with display:none in globals.css).
         */
        <div
          data-placeholder="true"
          className="h-full aspect-[3/4] rounded-[2rem] border border-dashed border-wine/20"
        />
      )}
    </motion.div>
  );
}
