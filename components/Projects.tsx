"use client";

import { Suspense, useCallback, useEffect, useState } from "react";
import { useSearchParams } from "next/navigation";
import {
  motion,
  useReducedMotion,
  type Variants,
} from "framer-motion";
import ProjectModal from "@/components/ProjectModal";
import ProjectPreviewFrame from "@/components/ProjectPreviewFrame";
import { PROJECTS, PROJECT_ACCENTS } from "@/lib/projects";

/** Sync the open project with ?project=<id> without adding history entries or scrolling. */
function syncProjectParam(id: string | null) {
  if (typeof window === "undefined") return;
  const url = new URL(window.location.href);
  if (id) {
    url.searchParams.set("project", id);
  } else {
    url.searchParams.delete("project");
  }
  window.history.replaceState(
    window.history.state,
    "",
    `${url.pathname}${url.search}${url.hash}`,
  );
}

/** Opens the project named in the URL (?project=dimple) on load or history navigation. */
function ProjectDeepLink({ onOpen }: { onOpen: (id: string) => void }) {
  const searchParams = useSearchParams();
  const projectParam = searchParams.get("project");

  useEffect(() => {
    if (projectParam && PROJECTS.some((project) => project.id === projectParam)) {
      onOpen(projectParam);
    }
  }, [projectParam, onOpen]);

  return null;
}

export default function Projects() {
  const prefersReducedMotion = useReducedMotion();
  const [activeId, setActiveId] = useState<string | null>(null);

  const openFromUrl = useCallback((id: string) => {
    setActiveId(id);
  }, []);

  const openProject = useCallback((id: string) => {
    setActiveId(id);
    syncProjectParam(id);
  }, []);

  const closeProject = useCallback(() => {
    setActiveId(null);
    syncProjectParam(null);
  }, []);

  const activeIndex = PROJECTS.findIndex((project) => project.id === activeId);
  const activeProject = activeIndex >= 0 ? PROJECTS[activeIndex] : null;

  const navigateProject = useCallback(
    (delta: 1 | -1) => {
      if (activeIndex < 0) return;
      const nextIndex =
        (activeIndex + delta + PROJECTS.length) % PROJECTS.length;
      const nextProject = PROJECTS[nextIndex];
      setActiveId(nextProject.id);
      syncProjectParam(nextProject.id);
    },
    [activeIndex],
  );

  const container: Variants = {
    hidden: {},
    show: {
      transition: {
        staggerChildren: prefersReducedMotion ? 0 : 0.09,
      },
    },
  };

  const item: Variants = {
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
      id="projects"
      aria-labelledby="projects-heading"
      className="relative w-full bg-wine text-ivory"
    >
      <Suspense fallback={null}>
        <ProjectDeepLink onOpen={openFromUrl} />
      </Suspense>

      <motion.div
        variants={container}
        initial="hidden"
        whileInView="show"
        viewport={{ once: true, amount: 0.15 }}
        className="mx-auto w-full max-w-7xl px-5 py-20 sm:px-8 sm:py-24 lg:px-10 lg:py-28"
      >
        {/* Header */}
        <motion.header
          variants={item}
          className="flex flex-col gap-4 lg:flex-row lg:items-end lg:justify-between lg:gap-10"
        >
          <div>
            <p className="font-mono text-[10px] uppercase leading-none tracking-[0.2em] text-ivory/55 sm:text-[11px]">
              · HANUNNISA DIAR · RECENT WORKS
            </p>
            <div className="mt-3 flex flex-col gap-2 lg:flex-row lg:flex-wrap lg:items-baseline lg:gap-x-5 lg:gap-y-2">
              <h2
                id="projects-heading"
                className="font-serif text-[clamp(2.25rem,6.2vw,4.5rem)] font-black uppercase leading-[0.95] tracking-[-0.01em] text-ivory lg:shrink-0"
              >
                FEATURED WORK
              </h2>
            </div>
          </div>
        </motion.header>

        {/* Divider */}
        <motion.div
          variants={item}
          aria-hidden="true"
          className="mt-8 h-px w-full bg-[rgba(246,243,235,0.16)] sm:mt-10"
        />

        {/* Three-card grid */}
        <div className="mt-8 grid grid-cols-1 items-stretch gap-6 sm:mt-10 lg:grid-cols-3">
          {PROJECTS.map((project) => {
            const t = PROJECT_ACCENTS[project.accent];
            return (
              <motion.article
                key={project.id}
                variants={item}
                whileHover={prefersReducedMotion ? undefined : { y: -4 }}
                className={`group relative flex h-full flex-col rounded-2xl border border-transparent bg-[#FBF9F4] p-5 text-wine shadow-[0_18px_45px_-28px_rgba(20,4,8,0.65)] transition-[box-shadow,border-color] duration-300 sm:p-6 ${t.glow}`}
              >
                {/* 3px colored top accent bar, clipped to the card corners */}
                <span
                  aria-hidden="true"
                  className="pointer-events-none absolute inset-0 overflow-hidden rounded-2xl"
                >
                  <span className={`block h-[3px] w-full ${t.bar}`} />
                </span>

                <span
                  className={`inline-flex w-fit items-center rounded-full border px-3 py-1.5 font-mono text-[9.5px] font-medium uppercase leading-none tracking-[0.12em] ${t.badge}`}
                >
                  {project.badge}
                </span>

                <h3 className="mt-4 font-serif text-[22px] font-black uppercase leading-none tracking-[0.01em] text-wine sm:text-[24px]">
                  {project.number} — {project.title}
                </h3>
                <p className="mt-2 text-[13px] leading-snug text-wine/70 sm:text-sm">
                  {project.subtitle}
                </p>

                <div className="mt-4">
                  <ProjectPreviewFrame
                    src={project.previewSrc}
                    alt={`${project.title} preview`}
                    frameType={project.frameType}
                    placeholderHint={project.placeholderHint}
                    className="aspect-[16/9] w-full"
                  />
                </div>

                <ul className="mt-4 flex flex-wrap gap-1.5">
                  {project.tags.map((tag) => (
                    <li
                      key={tag}
                      className={`rounded-full border px-2.5 py-1 font-mono text-[9.5px] leading-none tracking-[0.03em] ${t.pill}`}
                    >
                      {tag}
                    </li>
                  ))}
                </ul>

                <p className="mt-3.5 text-[13px] leading-relaxed text-wine/85 sm:text-sm">
                  {project.shortDescription}
                </p>

                <span className="mt-auto inline-flex items-center gap-1.5 pt-5 font-mono text-[10.5px] font-medium uppercase leading-none tracking-[0.16em] text-wine">
                  VIEW CASE STUDY
                  <span
                    aria-hidden="true"
                    className="inline-block transition-transform duration-300 ease-out group-hover:translate-x-1 motion-reduce:transition-none motion-reduce:group-hover:translate-x-0"
                  >
                    →
                  </span>
                </span>

                {/* Stretched click target: keeps the whole card accessible without nesting media inside it */}
                <button
                  type="button"
                  onClick={() => openProject(project.id)}
                  aria-haspopup="dialog"
                  className="absolute inset-0 z-10 rounded-2xl focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ivory/80 focus-visible:ring-offset-2 focus-visible:ring-offset-wine"
                >
                  <span className="sr-only">
                    Open {project.title} case study
                  </span>
                </button>
              </motion.article>
            );
          })}
        </div>
      </motion.div>

      <ProjectModal
        project={activeProject}
        total={PROJECTS.length}
        onClose={closeProject}
        onNavigate={navigateProject}
      />
    </section>
  );
}
