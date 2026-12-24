"use client";

import { useCallback, useEffect, useRef, useState } from "react";
import {
  AnimatePresence,
  motion,
  useReducedMotion,
  type Variants,
} from "framer-motion";
import { X } from "lucide-react";
import ProjectPreviewFrame from "@/components/ProjectPreviewFrame";
import {
  PROJECT_ACCENTS,
  type Project,
  type ProjectAccent,
} from "@/lib/projects";

type ProjectAccentTheme = (typeof PROJECT_ACCENTS)[ProjectAccent];

type ProjectModalProps = {
  project: Project | null;
  total: number;
  onClose: () => void;
  onNavigate: (delta: 1 | -1) => void;
};

const SECTION_EYEBROW =
  "font-mono text-[10px] font-medium uppercase leading-none tracking-[0.2em]";

/** Keyed case-study body: remounts per project so the gallery resets cleanly. */
function ProjectCaseStudy({
  project,
  direction,
  theme,
  prefersReducedMotion,
}: {
  project: Project;
  direction: 1 | -1;
  theme: ProjectAccentTheme;
  prefersReducedMotion: boolean | null;
}) {
  const [galleryIndex, setGalleryIndex] = useState(0);
  const reduced = prefersReducedMotion === true;

  const activeItem = project.gallery[galleryIndex] ?? project.gallery[0];
  const galleryHasSrc = project.gallery.some((item) => item.src !== "");
  const mediaSrc = activeItem?.src || (galleryHasSrc ? "" : project.previewSrc);
  const mediaAlt = activeItem?.alt || `${project.title} preview`;
  const mediaHint = activeItem?.hint || project.placeholderHint;

  const slideVariants: Variants = {
    enter: (dir: number) => ({
      opacity: 0,
      x: reduced ? 0 : dir > 0 ? 30 : -30,
    }),
    center: {
      opacity: 1,
      x: 0,
      transition: {
        duration: reduced ? 0 : 0.26,
        ease: [0.22, 1, 0.36, 1],
      },
    },
    exit: (dir: number) => ({
      opacity: 0,
      x: reduced ? 0 : dir > 0 ? -30 : 30,
      transition: {
        duration: reduced ? 0 : 0.16,
        ease: "easeIn",
      },
    }),
  };

  return (
    <motion.div
      custom={direction}
      variants={slideVariants}
      initial="enter"
      animate="center"
      exit="exit"
      className="p-5 pr-14 sm:p-8 sm:pr-16"
    >
      {/* Top bar: number + badge */}
      <div className="flex flex-wrap items-center gap-2.5">
        <span className="font-mono text-[10px] uppercase leading-none tracking-[0.2em] text-wine/50">
          {project.number}
        </span>
        <span
          className={`inline-flex items-center rounded-full border px-3 py-1.5 font-mono text-[9px] font-medium uppercase leading-none tracking-[0.12em] ${theme.badge}`}
        >
          {project.badge}
        </span>
      </div>

      {/* Header */}
      <h2
        id="project-modal-title"
        className="mt-4 font-serif text-[clamp(1.9rem,5vw,2.75rem)] font-black uppercase leading-[1.02] tracking-[-0.01em] text-wine"
      >
        {project.title}
      </h2>
      <p className="mt-2 text-sm leading-snug text-wine/70 sm:text-base">
        {project.subtitle}
      </p>

      {/* Compact metadata strip */}
      <dl className="mt-5 grid grid-cols-1 gap-3 border-y border-hairline py-4 sm:grid-cols-3 sm:gap-5">
        <div>
          <dt className="font-mono text-[9px] uppercase leading-none tracking-[0.18em] text-wine/45">
            Role
          </dt>
          <dd className="mt-2 text-[13px] font-medium leading-snug text-wine">
            {project.role}
          </dd>
        </div>
        <div>
          <dt className="font-mono text-[9px] uppercase leading-none tracking-[0.18em] text-wine/45">
            Period
          </dt>
          <dd className="mt-2 text-[13px] font-medium leading-snug text-wine">
            {project.period}
          </dd>
        </div>
        <div>
          <dt className="font-mono text-[9px] uppercase leading-none tracking-[0.18em] text-wine/45">
            Stack
          </dt>
          <dd className="mt-2 text-[13px] font-medium leading-snug text-wine">
            {project.tags.join(" · ")}
          </dd>
        </div>
      </dl>

      {/* Media showcase */}
      <div className="mt-5 sm:mt-6">
        <ProjectPreviewFrame
          src={mediaSrc}
          alt={mediaAlt}
          frameType={project.frameType}
          placeholderHint={mediaHint}
          fit="contain"
          className="h-[230px] w-full sm:h-[320px] lg:h-[380px]"
        />
        <div className="mt-3 flex flex-wrap items-center justify-between gap-3">
          <p className="font-mono text-[9.5px] uppercase leading-none tracking-[0.16em] text-wine/50">
            {activeItem?.caption || "Project preview"}
          </p>
          {project.gallery.length > 1 && (
            <div
              className="flex items-center gap-1.5"
              role="group"
              aria-label="Project gallery"
            >
              {project.gallery.map((item, index) => (
                <button
                  key={`${item.hint}-${index}`}
                  type="button"
                  onClick={() => setGalleryIndex(index)}
                  aria-label={`Show ${item.caption || `image ${index + 1}`}`}
                  aria-pressed={index === galleryIndex}
                  className={`h-2.5 w-2.5 rounded-full border transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-wine/30 focus-visible:ring-offset-2 focus-visible:ring-offset-ivory ${
                    index === galleryIndex
                      ? "border-wine bg-wine"
                      : "border-wine/30 bg-transparent hover:border-wine/60"
                  }`}
                />
              ))}
            </div>
          )}
        </div>
      </div>

      {/* Case study sections */}
      <div className="mt-6 grid grid-cols-1 gap-x-8 gap-y-6 sm:mt-8 sm:grid-cols-2">
        <section>
          <h3 className={`${SECTION_EYEBROW} ${theme.label}`}>The Problem</h3>
          <p className="mt-2.5 text-[13.5px] leading-relaxed text-wine/80 sm:text-sm">
            {project.problem}
          </p>
        </section>
        <section>
          <h3 className={`${SECTION_EYEBROW} ${theme.label}`}>What I Built</h3>
          <p className="mt-2.5 text-[13.5px] leading-relaxed text-wine/80 sm:text-sm">
            {project.solution}
          </p>
        </section>
      </div>

      <section className="mt-6 sm:mt-8">
        <h3 className={`${SECTION_EYEBROW} ${theme.label}`}>Key Highlights</h3>
        <ul className="mt-3 space-y-2">
          {project.highlights.map((highlight) => (
            <li
              key={highlight}
              className="flex gap-2.5 text-[13.5px] leading-relaxed text-wine/85 sm:text-sm"
            >
              <span
                aria-hidden="true"
                className={`mt-[7px] h-1.5 w-1.5 shrink-0 rounded-full ${theme.dot}`}
              />
              <span>{highlight}</span>
            </li>
          ))}
        </ul>
      </section>

      {/* Conditional project links */}
      {(project.links.github || project.links.live) && (
        <div className="mt-6 flex flex-wrap items-center gap-2.5">
          {project.links.github && (
            <a
              href={project.links.github}
              target="_blank"
              rel="noopener noreferrer"
              className={`inline-flex items-center gap-1.5 rounded-full border px-4 py-2 font-mono text-[10px] font-medium uppercase leading-none tracking-[0.14em] transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-wine/40 focus-visible:ring-offset-2 focus-visible:ring-offset-ivory ${theme.link}`}
            >
              GITHUB ↗
            </a>
          )}
          {project.links.live && (
            <a
              href={project.links.live}
              target="_blank"
              rel="noopener noreferrer"
              className={`inline-flex items-center gap-1.5 rounded-full border px-4 py-2 font-mono text-[10px] font-medium uppercase leading-none tracking-[0.14em] transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-wine/40 focus-visible:ring-offset-2 focus-visible:ring-offset-ivory ${theme.link}`}
            >
              LIVE DEMO ↗
            </a>
          )}
        </div>
      )}
    </motion.div>
  );
}

export default function ProjectModal({
  project,
  total,
  onClose,
  onNavigate,
}: ProjectModalProps) {
  const prefersReducedMotion = useReducedMotion();
  const closeButtonRef = useRef<HTMLButtonElement>(null);
  const scrollRef = useRef<HTMLDivElement>(null);
  const [direction, setDirection] = useState<1 | -1>(1);
  const isOpen = project !== null;

  // Lock page scroll, move focus into the dialog, and restore focus on close.
  useEffect(() => {
    if (!isOpen) return;

    const previouslyFocused =
      document.activeElement instanceof HTMLElement
        ? document.activeElement
        : null;
    const previousOverflow = document.body.style.overflow;

    document.body.style.overflow = "hidden";
    closeButtonRef.current?.focus();

    return () => {
      document.body.style.overflow = previousOverflow;
      previouslyFocused?.focus();
    };
  }, [isOpen]);

  // Start each project at the top of the case study.
  const activeProjectId = project?.id ?? null;
  useEffect(() => {
    if (!activeProjectId) return;
    scrollRef.current?.scrollTo({ top: 0 });
  }, [activeProjectId]);

  const go = useCallback(
    (delta: 1 | -1) => {
      setDirection(delta);
      onNavigate(delta);
    },
    [onNavigate],
  );

  // Escape closes; Left/Right arrows cycle through projects.
  useEffect(() => {
    if (!isOpen) return;

    const onKeyDown = (event: KeyboardEvent) => {
      if (event.key === "Escape") {
        event.preventDefault();
        onClose();
        return;
      }
      if (event.key === "ArrowRight") {
        event.preventDefault();
        go(1);
        return;
      }
      if (event.key === "ArrowLeft") {
        event.preventDefault();
        go(-1);
      }
    };
    window.addEventListener("keydown", onKeyDown);
    return () => window.removeEventListener("keydown", onKeyDown);
  }, [isOpen, go, onClose]);

  const theme = project ? PROJECT_ACCENTS[project.accent] : null;

  return (
    <AnimatePresence>
      {project && theme && (
        <motion.div
          key="project-modal"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: prefersReducedMotion ? 0 : 0.2 }}
          onClick={onClose}
          className="fixed inset-0 z-[80] flex items-center justify-center bg-[#24070D]/65 p-3 backdrop-blur-sm sm:p-6"
        >
          <motion.div
            role="dialog"
            aria-modal="true"
            aria-labelledby="project-modal-title"
            initial={{
              opacity: 0,
              scale: prefersReducedMotion ? 1 : 0.96,
              y: prefersReducedMotion ? 0 : 10,
            }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            exit={{
              opacity: 0,
              scale: prefersReducedMotion ? 1 : 0.97,
              y: prefersReducedMotion ? 0 : 6,
            }}
            transition={{
              duration: prefersReducedMotion ? 0 : 0.24,
              ease: [0.22, 1, 0.36, 1],
            }}
            onClick={(event) => event.stopPropagation()}
            className="relative flex max-h-[90vh] w-full max-w-4xl flex-col overflow-hidden rounded-2xl border border-hairline bg-ivory text-wine shadow-[0_30px_80px_-20px_rgba(20,4,8,0.6)]"
          >
            {/* Thin accent bar matching the active project */}
            <div aria-hidden="true" className={`h-[3px] w-full shrink-0 ${theme.bar}`} />

            <button
              ref={closeButtonRef}
              type="button"
              onClick={onClose}
              aria-label="Close case study"
              className="absolute right-3.5 top-5 z-20 inline-flex h-8 w-8 items-center justify-center rounded-full border border-hairline bg-[#FBF9F4] text-wine/70 transition-colors hover:border-wine/30 hover:text-wine focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-terracotta/50 sm:right-5 sm:top-6"
            >
              <X aria-hidden="true" className="h-4 w-4" />
            </button>

            <div
              ref={scrollRef}
              className="min-h-0 flex-1 overflow-y-auto overscroll-contain"
            >
              <AnimatePresence mode="wait" custom={direction} initial={false}>
                <ProjectCaseStudy
                  key={project.id}
                  project={project}
                  direction={direction}
                  theme={theme}
                  prefersReducedMotion={prefersReducedMotion}
                />
              </AnimatePresence>
            </div>

            {/* Bottom prev/next navigation */}
            <div className="flex shrink-0 items-center justify-between gap-3 border-t border-hairline bg-[#FBF9F4] px-4 py-3 sm:px-6">
              <button
                type="button"
                onClick={() => go(-1)}
                className="inline-flex items-center gap-1.5 rounded-full border border-wine/20 px-3.5 py-2 font-mono text-[10px] font-medium uppercase leading-none tracking-[0.14em] text-wine/80 transition-colors hover:border-wine/50 hover:bg-wine hover:text-ivory focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-wine/30 focus-visible:ring-offset-2 focus-visible:ring-offset-[#FBF9F4]"
              >
                <span aria-hidden="true">←</span> PREV
              </button>
              <p className="font-mono text-[9.5px] uppercase leading-none tracking-[0.18em] text-wine/45">
                {`${project.number} // ${String(total).padStart(2, "0")}`}
              </p>
              <button
                type="button"
                onClick={() => go(1)}
                className="inline-flex items-center gap-1.5 rounded-full border border-wine/20 px-3.5 py-2 font-mono text-[10px] font-medium uppercase leading-none tracking-[0.14em] text-wine/80 transition-colors hover:border-wine/50 hover:bg-wine hover:text-ivory focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-wine/30 focus-visible:ring-offset-2 focus-visible:ring-offset-[#FBF9F4]"
              >
                NEXT <span aria-hidden="true">→</span>
              </button>
            </div>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
