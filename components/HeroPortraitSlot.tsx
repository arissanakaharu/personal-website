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
 * Sits between the two headline lines: behind "DIAR" (z-20) and in front of
 * "HANUNNISA" (z-0). It never blocks clicks or touches (pointer-events-none).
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
    <div
      aria-hidden={!hasPortrait}
      className="pointer-events-none absolute inset-0 z-10 flex items-center justify-center"
    >
      <motion.div style={{ x, y }} className="relative aspect-[4/5] h-[108%]">
        {hasPortrait ? (
          <Image
            src={portraitImage}
            alt="Portrait of Hanunnisa Diar"
            fill
            priority
            sizes="(max-width: 640px) 35vw, 280px"
            className="select-none object-contain object-bottom"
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
            className="h-full w-full rounded-[2rem] border border-dashed border-wine/20"
          />
        )}
      </motion.div>
    </div>
  );
}
