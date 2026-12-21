"use client";

import { useEffect, useState } from "react";
import {
  motion,
  MotionConfig,
  useReducedMotion,
  type Variants,
} from "framer-motion";
import { ArrowDown } from "lucide-react";
import HeroPortraitSlot from "@/components/HeroPortraitSlot";

const TIME_ZONE = "Asia/Jakarta";

const BIO =
  "Computer Science student at Universitas Indonesia focused on software engineering. Strong in analytical thinking and adapting to new tools.";

const BADGES = [
  {
    label: "[EX-DATA ANALYST INTERN @ REDCOMM]",
    className: "border-sage/40 bg-sage/5 text-sage",
  },
  {
    label: "[GOLD MEDALIST — AISEEF 2026]",
    className: "border-terracotta/40 bg-terracotta/5 text-terracotta",
  },
  {
    label: "[CS @ UNIVERSITAS INDONESIA]",
    className: "border-amber/70 bg-amber/10 text-[#8E6212]",
  },
] as const;

const META = [
  { label: "BASED IN", value: "South Jakarta, ID" },
  { label: "FOCUS", value: "Web & Mobile development" },
  { label: "LANGUAGES", value: "Indonesian · English" },
] as const;

function formatJakartaTime(date: Date) {
  return new Intl.DateTimeFormat("en-GB", {
    timeZone: TIME_ZONE,
    hour: "2-digit",
    minute: "2-digit",
    hourCycle: "h23",
  }).format(date);
}

export default function Hero() {
  const prefersReducedMotion = useReducedMotion();

  // Live clock: rendered only after mount so server and client HTML match.
  const [time, setTime] = useState<string | null>(null);

  useEffect(() => {
    const tick = () => setTime(formatJakartaTime(new Date()));
    tick();
    const interval = window.setInterval(tick, 15_000);
    return () => window.clearInterval(interval);
  }, []);

  const container: Variants = {
    hidden: {},
    show: {
      transition: {
        staggerChildren: prefersReducedMotion ? 0 : 0.09,
        delayChildren: prefersReducedMotion ? 0 : 0.05,
      },
    },
  };

  const fadeUp: Variants = {
    hidden: { opacity: 0, y: prefersReducedMotion ? 0 : 18 },
    show: {
      opacity: 1,
      y: 0,
      transition: {
        duration: prefersReducedMotion ? 0 : 0.6,
        ease: [0.22, 1, 0.36, 1],
      },
    },
  };

  return (
    <section
      aria-labelledby="hero-heading"
      className="relative flex min-h-svh w-full flex-col items-center justify-center overflow-hidden px-5 pb-16 pt-28 sm:px-8 sm:pb-20 sm:pt-32"
    >
      <MotionConfig reducedMotion="user">
        <motion.div
          variants={container}
          initial="hidden"
          animate="show"
          className="mx-auto flex w-full max-w-6xl flex-col items-center text-center"
        >
          {/* Eyebrow + hydration-safe live clock */}
          <motion.div
            variants={fadeUp}
            className="flex flex-col items-center gap-2 font-mono text-[10px] uppercase leading-none tracking-[0.18em] text-wine/60 sm:flex-row sm:gap-5 sm:text-[11px] sm:tracking-[0.2em]"
          >
            <span>COMPUTER SCIENCE STUDENT · UNIVERSITAS INDONESIA</span>
            <span
              aria-hidden="true"
              className="hidden h-3 w-px bg-hairline sm:block"
            />
            <span className="inline-flex min-h-[1em] items-center gap-2 text-wine/75">
              <span
                aria-hidden="true"
                className="h-1 w-1 rounded-full bg-terracotta"
              />
              {time ? (
                <span className="tabular-nums">{time} WIB</span>
              ) : null}
            </span>
          </motion.div>

          {/* Headline + cutout portrait slot */}
          <motion.h1
            id="hero-heading"
            variants={fadeUp}
            className="relative mt-7 font-serif text-[clamp(2.75rem,12vw,10rem)] font-black uppercase leading-[0.86] tracking-[-0.02em] sm:mt-9"
          >
            <span className="relative z-0 block text-wine">HANUNNISA</span>
            <HeroPortraitSlot />
            <span className="relative z-20 block text-terracotta">DIAR</span>
          </motion.h1>

          {/* Bio */}
          <motion.p
            variants={fadeUp}
            className="mt-7 max-w-2xl text-pretty text-sm leading-relaxed text-wine/80 sm:mt-8 sm:text-[15px] sm:leading-7"
          >
            {BIO}
          </motion.p>

          {/* Accent pill badges */}
          <motion.ul
            variants={fadeUp}
            className="mt-5 flex max-w-3xl flex-wrap items-center justify-center gap-2 sm:mt-6 sm:gap-2.5"
          >
            {BADGES.map((badge) => (
              <li
                key={badge.label}
                className={`rounded-full border px-3 py-1.5 font-mono text-[9.5px] uppercase leading-none tracking-[0.06em] sm:px-3.5 sm:text-[10.5px] ${badge.className}`}
              >
                {badge.label}
              </li>
            ))}
          </motion.ul>

          {/* 3-column metadata strip */}
          <motion.div
            variants={fadeUp}
            className="mt-6 w-full max-w-3xl border-t border-hairline pt-5 sm:mt-7 sm:pt-6"
          >
            <dl className="mx-auto grid max-w-2xl grid-cols-3">
              {META.map((item, index) => (
                <div
                  key={item.label}
                  className={`flex flex-col items-center gap-1.5 px-2 sm:px-6 ${
                    index > 0 ? "border-l border-hairline" : ""
                  }`}
                >
                  <dt className="font-mono text-[9px] uppercase tracking-[0.18em] text-wine/50 sm:text-[10px] sm:tracking-[0.2em]">
                    {item.label}
                  </dt>
                  <dd className="text-[11.5px] font-medium leading-snug text-wine/90 sm:text-sm">
                    {item.value}
                  </dd>
                </div>
              ))}
            </dl>
          </motion.div>

          {/* CTA buttons */}
          <motion.div
            variants={fadeUp}
            className="mt-7 flex flex-wrap items-center justify-center gap-3 sm:mt-8"
          >
            <a
              href="#projects"
              className="group inline-flex items-center gap-2 rounded-full bg-wine px-6 py-3 font-mono text-[11px] font-medium uppercase tracking-[0.14em] text-ivory transition-colors hover:bg-wine/90 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-wine/40 focus-visible:ring-offset-2 focus-visible:ring-offset-ivory"
            >
              VIEW PROJECTS
              <ArrowDown
                aria-hidden="true"
                className="h-3.5 w-3.5 transition-transform duration-300 ease-out group-hover:translate-y-0.5 motion-reduce:transition-none"
              />
            </a>
            <a
              href="#contact"
              className="inline-flex items-center rounded-full border border-terracotta px-6 py-3 font-mono text-[11px] font-medium uppercase tracking-[0.14em] text-terracotta transition-colors hover:bg-terracotta hover:text-ivory focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-terracotta/40 focus-visible:ring-offset-2 focus-visible:ring-offset-ivory"
            >
              GET IN TOUCH
            </a>
          </motion.div>
        </motion.div>
      </MotionConfig>
    </section>
  );
}
