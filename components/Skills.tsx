"use client";

import { useEffect, useRef, useState } from "react";
import {
  AnimatePresence,
  motion,
  useReducedMotion,
  type Variants,
} from "framer-motion";
import {
  AppWindow,
  Atom,
  Braces,
  Cloud,
  Container,
  FileCode,
  Flame,
  GitBranch,
  Layers,
  Smartphone,
  Table,
  Target,
  Terminal,
  Wind,
  Workflow,
  Zap,
  type LucideIcon,
} from "lucide-react";
import { FigmaIcon } from "@/components/icons";
import { SKILL_CATEGORIES, type Skill, type SkillSlug } from "@/lib/skills";
import { setTechFilter } from "@/lib/tech-filter";

const SKILL_ICONS: Record<SkillSlug, LucideIcon | typeof FigmaIcon> = {
  python: Terminal,
  javascript: Braces,
  typescript: FileCode,
  dart: Target,
  react: Atom,
  nextjs: Layers,
  vite: Zap,
  tailwindcss: Wind,
  flutter: Smartphone,
  flutterflow: Workflow,
  flet: AppWindow,
  firebase: Flame,
  "cloud-firestore": Cloud,
  docker: Container,
  "git-github": GitBranch,
  figma: FigmaIcon,
  "excel-google-sheets": Table,
};

// How long a clicked pill stays highlighted (or a tap tooltip stays open).
const HIGHLIGHT_MS = 1800;

export default function Skills() {
  const prefersReducedMotion = useReducedMotion();

  // Tooltip shown on hover/focus.
  const [hoveredSlug, setHoveredSlug] = useState<SkillSlug | null>(null);
  // Tooltip pinned briefly on tap for skills without projects.
  const [pinnedSlug, setPinnedSlug] = useState<SkillSlug | null>(null);
  // Pill highlighted briefly after a filter click.
  const [selectedSlug, setSelectedSlug] = useState<SkillSlug | null>(null);

  const pinTimer = useRef<number | null>(null);
  const selectTimer = useRef<number | null>(null);

  useEffect(() => {
    return () => {
      if (pinTimer.current !== null) window.clearTimeout(pinTimer.current);
      if (selectTimer.current !== null) {
        window.clearTimeout(selectTimer.current);
      }
    };
  }, []);

  const handleSelect = (skill: Skill) => {
    // No linked projects: only show the tooltip, do not start a filter.
    if (skill.usedIn.length === 0) {
      setPinnedSlug(skill.slug);
      if (pinTimer.current !== null) window.clearTimeout(pinTimer.current);
      pinTimer.current = window.setTimeout(
        () => setPinnedSlug(null),
        HIGHLIGHT_MS,
      );
      return;
    }

    // Store ?tech=<slug> and notify the Projects section (built later).
    setTechFilter(skill.slug);

    setSelectedSlug(skill.slug);
    if (selectTimer.current !== null) window.clearTimeout(selectTimer.current);
    selectTimer.current = window.setTimeout(
      () => setSelectedSlug(null),
      HIGHLIGHT_MS,
    );

    document.getElementById("projects")?.scrollIntoView({
      behavior: prefersReducedMotion ? "auto" : "smooth",
      block: "start",
    });
  };

  const container: Variants = {
    hidden: {},
    show: {
      transition: {
        staggerChildren: prefersReducedMotion ? 0 : 0.08,
      },
    },
  };

  const item: Variants = {
    hidden: { opacity: 0, y: prefersReducedMotion ? 0 : 20 },
    show: {
      opacity: 1,
      y: 0,
      transition: {
        duration: prefersReducedMotion ? 0 : 0.55,
        ease: [0.22, 1, 0.36, 1],
      },
    },
  };

  return (
    <section
      id="skills"
      aria-labelledby="skills-heading"
      className="relative w-full bg-wine text-ivory"
    >
      <motion.div
        variants={container}
        initial="hidden"
        whileInView="show"
        viewport={{ once: true, amount: 0.2 }}
        className="mx-auto w-full max-w-7xl px-5 py-20 sm:px-8 sm:py-24 lg:px-10 lg:py-28"
      >
        {/* Header */}
        <motion.header
          variants={item}
          className="flex flex-col gap-4 lg:flex-row lg:items-end lg:justify-between lg:gap-10"
        >
          <div>
            <p className="font-mono text-[10px] uppercase leading-none tracking-[0.2em] text-ivory/55 sm:text-[11px]">
              · HANUNNISA DIAR · TOOLKIT
            </p>
            <h2
              id="skills-heading"
              className="mt-3 font-serif text-[clamp(2.25rem,6.2vw,4.5rem)] font-black uppercase leading-[0.95] tracking-[-0.01em] text-ivory"
            >
              TECH STACK
            </h2>
          </div>
          <p className="font-mono text-[10px] uppercase leading-none tracking-[0.2em] text-ivory/60 sm:text-[11px] lg:pb-2 lg:text-right">
            [ TECHNOLOGIES &amp; TOOLS I USE ]
          </p>
        </motion.header>

        {/* Divider */}
        <motion.div
          variants={item}
          aria-hidden="true"
          className="mt-8 h-px w-full bg-[rgba(246,243,235,0.16)] sm:mt-10"
        />

        {/* Category cards */}
        <div className="mt-8 grid grid-cols-1 items-stretch gap-5 sm:mt-10 lg:grid-cols-3 lg:gap-6">
          {SKILL_CATEGORIES.map((category) => (
            <motion.article
              key={category.id}
              variants={item}
              className={`relative flex h-full flex-col rounded-[18px] border bg-white/[0.03] p-5 sm:p-6 ${category.borderClass}`}
            >
              {/* 3px top accent bar, clipped to the rounded corners */}
              <div
                aria-hidden="true"
                className="pointer-events-none absolute inset-0 overflow-hidden rounded-[18px]"
              >
                <div className={`h-[3px] w-full ${category.barClass}`} />
              </div>

              <h3 className="relative flex items-center gap-2.5 font-mono text-[11px] font-medium uppercase leading-none tracking-[0.16em] sm:text-[12px]">
                <span
                  aria-hidden="true"
                  className={`h-2 w-2 shrink-0 rounded-full ${category.accentDotClass}`}
                />
                <span className={category.accentTextClass}>
                  {category.id} / {category.title}
                </span>
              </h3>

              <ul className="relative mt-5 flex flex-wrap gap-2.5 sm:mt-6">
                {category.skills.map((skill) => {
                  const Icon = SKILL_ICONS[skill.slug];
                  const isSelected = selectedSlug === skill.slug;
                  const showTooltip =
                    hoveredSlug === skill.slug || pinnedSlug === skill.slug;
                  const tooltipId = `skill-tip-${skill.slug}`;

                  return (
                    <li key={skill.slug} className="relative">
                      <motion.button
                        type="button"
                        onClick={() => handleSelect(skill)}
                        onMouseEnter={() => setHoveredSlug(skill.slug)}
                        onMouseLeave={() =>
                          setHoveredSlug((slug) =>
                            slug === skill.slug ? null : slug,
                          )
                        }
                        onFocus={() => setHoveredSlug(skill.slug)}
                        onBlur={() =>
                          setHoveredSlug((slug) =>
                            slug === skill.slug ? null : slug,
                          )
                        }
                        whileHover={
                          prefersReducedMotion ? undefined : { y: -2 }
                        }
                        whileTap={
                          prefersReducedMotion ? undefined : { y: -1 }
                        }
                        transition={{
                          type: "spring",
                          stiffness: 420,
                          damping: 26,
                        }}
                        aria-describedby={showTooltip ? tooltipId : undefined}
                        className={`inline-flex cursor-pointer items-center gap-2 rounded-full border bg-white/[0.02] px-4 py-2.5 font-sans text-[13px] font-medium leading-none text-ivory transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ivory/60 focus-visible:ring-offset-2 focus-visible:ring-offset-wine ${category.pillClass} ${
                          isSelected ? category.pillSelectedClass : ""
                        }`}
                      >
                        <Icon
                          aria-hidden="true"
                          className="h-[15px] w-[15px] shrink-0 text-ivory/85"
                        />
                        <span>{skill.name}</span>
                      </motion.button>

                      <AnimatePresence>
                        {showTooltip && (
                          <motion.span
                            key={tooltipId}
                            id={tooltipId}
                            role="tooltip"
                            initial={{ opacity: 0, y: 4, x: "-50%" }}
                            animate={{ opacity: 1, y: 0, x: "-50%" }}
                            exit={{ opacity: 0, y: 4, x: "-50%" }}
                            transition={{
                              duration: prefersReducedMotion ? 0 : 0.16,
                              ease: "easeOut",
                            }}
                            className="pointer-events-none absolute bottom-[calc(100%+10px)] left-1/2 z-30 w-max max-w-[10rem] rounded-md border border-ivory/15 bg-[#2A080F] px-2.5 py-1.5 text-center font-mono text-[10px] leading-snug tracking-[0.02em] text-ivory shadow-[0_8px_24px_rgba(0,0,0,0.35)] sm:whitespace-nowrap"
                          >
                            {skill.label}
                          </motion.span>
                        )}
                      </AnimatePresence>
                    </li>
                  );
                })}
              </ul>
            </motion.article>
          ))}
        </div>
      </motion.div>
    </section>
  );
}
