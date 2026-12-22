"use client";

import { useCallback, useEffect, useRef, useState } from "react";
import {
  AnimatePresence,
  motion,
  useReducedMotion,
  type Variants,
} from "framer-motion";
import { X } from "lucide-react";
import { LaurelWreathIcon } from "@/components/icons";
import {
  EDUCATION,
  EXPERIENCE,
  RECOGNITION,
  type TimelineEntry,
} from "@/lib/experience";

const PANE_THEME = {
  sage: {
    bar: "bg-sage",
    dot: "bg-sage",
    scroll: "timeline-scroll timeline-scroll-sage",
    pill: "border-sage/25 bg-sage/[0.07] text-sage",
  },
  terracotta: {
    bar: "bg-terracotta",
    dot: "bg-terracotta",
    scroll: "timeline-scroll timeline-scroll-terracotta",
    pill: "border-terracotta/25 bg-terracotta/[0.07] text-terracotta",
  },
} as const;

type PaneTheme = keyof typeof PANE_THEME;

/**
 * Certificate preview image with a React-state fallback for missing files.
 * The error flag resets whenever the preview path changes.
 */
function CertificateImage({
  src,
  alt,
  className,
}: {
  src: string;
  alt: string;
  className: string;
}) {
  // Remember which preview path failed; a new path automatically clears the fallback.
  const [failedSrc, setFailedSrc] = useState<string | null>(null);

  if (failedSrc === src) {
    return (
      <div className="flex h-full min-h-[160px] w-full flex-col items-center justify-center gap-1.5 rounded-lg border border-dashed border-[#3E0E17]/15 px-4 py-6 text-center">
        <span className="font-mono text-[10px] uppercase leading-relaxed tracking-[0.16em] text-wine/55">
          CERTIFICATE PREVIEW NOT FOUND
        </span>
        <span className="break-all font-mono text-[9px] leading-relaxed text-wine/40">
          {src}
        </span>
      </div>
    );
  }

  return (
    // eslint-disable-next-line @next/next/no-img-element
    <img
      src={src}
      alt={alt}
      onError={() => setFailedSrc(src)}
      className={className}
      draggable={false}
    />
  );
}

function TimelinePane({
  title,
  entries,
  theme,
}: {
  title: string;
  entries: TimelineEntry[];
  theme: PaneTheme;
}) {
  const t = PANE_THEME[theme];
  const listRef = useRef<HTMLDivElement>(null);
  const [atBottom, setAtBottom] = useState(false);

  const updateFade = useCallback(() => {
    const el = listRef.current;
    if (!el) return;
    setAtBottom(el.scrollTop + el.clientHeight >= el.scrollHeight - 2);
  }, []);

  useEffect(() => {
    updateFade();
    const el = listRef.current;
    if (!el) return;
    const observer = new ResizeObserver(updateFade);
    observer.observe(el);
    if (el.firstElementChild) observer.observe(el.firstElementChild);
    return () => observer.disconnect();
  }, [updateFade]);

  return (
    <article className="relative flex h-full flex-col overflow-hidden rounded-2xl border border-[#3E0E17]/15 bg-[#FBF9F4]">
      {/* 3px top accent bar */}
      <div aria-hidden="true" className={`h-[3px] w-full shrink-0 ${t.bar}`} />

      {/* Fixed pane header */}
      <header className="flex shrink-0 items-center justify-between gap-3 border-b border-[#3E0E17]/10 px-5 py-4 sm:px-6 sm:py-[18px]">
        <h3 className="flex items-center gap-2.5 font-serif text-[19px] font-black uppercase leading-none tracking-[0.01em] text-wine sm:text-[21px]">
          {title}
          <span
            aria-hidden="true"
            className={`inline-block h-[7px] w-[7px] rounded-full ${t.dot}`}
          />
        </h3>
      </header>

      {/* Independently scrollable timeline list + bottom fade mask */}
      <div className="relative">
        <div
          ref={listRef}
          onScroll={updateFade}
          tabIndex={0}
          role="region"
          aria-label={`${title} timeline`}
          className={`h-[300px] overflow-y-auto overscroll-contain focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-inset focus-visible:ring-wine/30 sm:h-[320px] ${t.scroll}`}
        >
          <ol>
            {entries.map((entry) => (
              <li
                key={entry.title}
                className="border-b border-[#3E0E17]/12 px-5 py-4 last:border-b-0 sm:px-6 sm:py-5"
              >
                <div className="flex items-start justify-between gap-3">
                  <h4 className="font-serif text-[15px] font-bold leading-snug text-wine sm:text-base">
                    {entry.title}
                  </h4>
                  <span className="shrink-0 whitespace-nowrap pt-0.5 font-mono text-[9.5px] leading-none tracking-[0.04em] text-wine/55 sm:text-[10.5px]">
                    {entry.period}
                  </span>
                </div>
                <p className="mt-1 text-[12.5px] leading-snug text-wine/65 sm:text-[13px]">
                  {entry.organization}
                </p>
                {entry.description && (
                  <p className="mt-2 text-[12.5px] leading-relaxed text-wine/80 sm:text-[13px]">
                    {entry.description}
                  </p>
                )}
                {entry.tags && entry.tags.length > 0 && (
                  <ul className="mt-3 flex flex-wrap gap-1.5">
                    {entry.tags.map((tag) => (
                      <li
                        key={tag}
                        className={`rounded-full border px-2.5 py-1 font-mono text-[9.5px] leading-none tracking-[0.04em] ${t.pill}`}
                      >
                        {tag}
                      </li>
                    ))}
                  </ul>
                )}
              </li>
            ))}
          </ol>
        </div>

        <div
          aria-hidden="true"
          className={`pointer-events-none absolute bottom-0 left-0 right-2 h-12 bg-gradient-to-t from-[#FBF9F4] via-[#FBF9F4]/70 to-transparent transition-opacity duration-300 motion-reduce:transition-none ${
            atBottom ? "opacity-0" : "opacity-100"
          }`}
        />
      </div>
    </article>
  );
}

export default function Experience() {
  const prefersReducedMotion = useReducedMotion();
  const [modalOpen, setModalOpen] = useState(false);
  const [zoomIndex, setZoomIndex] = useState<number | null>(null);
  const closeButtonRef = useRef<HTMLButtonElement>(null);
  const triggerRef = useRef<HTMLButtonElement>(null);
  const zoomedCert =
    zoomIndex !== null ? (RECOGNITION.certificates[zoomIndex] ?? null) : null;

  const closeModal = () => {
    setZoomIndex(null);
    setModalOpen(false);
  };

  // Lock page scroll and manage focus while the detail modal is open.
  useEffect(() => {
    if (!modalOpen) return;

    const previouslyFocused = triggerRef.current;
    const previousOverflow = document.body.style.overflow;

    document.body.style.overflow = "hidden";
    closeButtonRef.current?.focus();

    return () => {
      document.body.style.overflow = previousOverflow;
      previouslyFocused?.focus();
    };
  }, [modalOpen]);

  // Escape leaves the enlarged certificate first; a second Escape closes the modal.
  useEffect(() => {
    if (!modalOpen) return;

    const onKeyDown = (event: KeyboardEvent) => {
      if (event.key !== "Escape") return;
      if (zoomIndex !== null) {
        setZoomIndex(null);
      } else {
        setModalOpen(false);
      }
    };
    window.addEventListener("keydown", onKeyDown);
    return () => window.removeEventListener("keydown", onKeyDown);
  }, [modalOpen, zoomIndex]);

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
      id="experience"
      aria-labelledby="experience-heading"
      className="relative w-full bg-ivory text-wine"
    >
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
            <p className="font-mono text-[10px] uppercase leading-none tracking-[0.2em] text-wine/55 sm:text-[11px]">
              · HANUNNISA DIAR · JOURNEY
            </p>
            <h2
              id="experience-heading"
              className="mt-3 font-serif text-[clamp(2.25rem,6.2vw,4.5rem)] font-black uppercase leading-[0.95] tracking-[-0.01em] text-wine"
            >
              Experience &amp; Education
            </h2>
          </div>
        </motion.header>

        {/* Divider */}
        <motion.div
          variants={item}
          aria-hidden="true"
          className="mt-8 h-px w-full bg-hairline sm:mt-10"
        />

        {/* Dual scrollable panes */}
        <div className="mt-8 grid grid-cols-1 items-stretch gap-6 sm:mt-10 lg:grid-cols-2">
          <motion.div variants={item} className="h-full">
            <TimelinePane title="Experience" entries={EXPERIENCE} theme="sage" />
          </motion.div>
          <motion.div variants={item} className="h-full">
            <TimelinePane
              title="Education"
              entries={EDUCATION}
              theme="terracotta"
            />
          </motion.div>
        </div>

        {/* Recognition banner */}
        <motion.div
          variants={item}
          className="group relative mt-6 overflow-hidden rounded-2xl border-[1.5px] border-[#C5A46D] bg-[linear-gradient(115deg,#47212B_0%,#6B3A42_52%,#8C5D58_100%)] shadow-[0_10px_28px_-12px_rgba(71,33,43,0.35)] sm:mt-7"
        >
          {/* Hover-only sheen: hidden off-canvas at rest, sweeps across once on hover */}
          <span
            aria-hidden="true"
            className="pointer-events-none absolute inset-y-0 left-0 z-10 w-1/2 -translate-x-full -skew-x-12 bg-gradient-to-r from-transparent via-white/10 to-transparent transition-none group-hover:translate-x-[250%] group-hover:transition-transform group-hover:duration-700 group-hover:ease-out motion-reduce:hidden"
          />

          <div className="relative z-20 flex flex-col gap-5 px-5 py-5 sm:px-7 sm:py-6 lg:flex-row lg:items-center lg:justify-between lg:gap-8 lg:px-8">
            <div className="flex items-center gap-4 sm:gap-5">
              <LaurelWreathIcon className="h-11 w-11 shrink-0 text-[#D6BE8E] sm:h-[52px] sm:w-[52px]" />
              <div className="min-w-0">
                <p className="font-mono text-[9.5px] uppercase leading-none tracking-[0.2em] text-[#EADCB9] sm:text-[10.5px]">
                  {RECOGNITION.badge}
                </p>
                <h3 className="mt-2 font-serif text-[17px] font-bold leading-snug text-ivory sm:text-[20px] lg:text-[21px]">
                  {RECOGNITION.title}
                </h3>
                <p className="mt-1.5 text-[12px] leading-snug text-ivory/85 sm:text-[13px]">
                  {RECOGNITION.subtitle}
                </p>
              </div>
            </div>

            {/* TODO: link directly to the DIMPLE case study modal once #projects is built */}
            <button
              ref={triggerRef}
              type="button"
              onClick={() => setModalOpen(true)}
              aria-haspopup="dialog"
              className="group/btn inline-flex shrink-0 items-center gap-2 self-start rounded-full border border-ivory/60 px-5 py-2.5 font-mono text-[10px] font-medium uppercase leading-none tracking-[0.16em] text-ivory transition-colors hover:bg-ivory/15 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ivory/70 focus-visible:ring-offset-2 focus-visible:ring-offset-[#5B2E37] sm:self-center lg:self-auto"
            >
              VIEW DETAILS
              <span
                aria-hidden="true"
                className="inline-block transition-transform duration-300 ease-out group-hover/btn:translate-x-1 motion-reduce:transition-none"
              >
                →
              </span>
            </button>
          </div>
        </motion.div>
      </motion.div>

      {/* Lightweight editorial detail modal */}
      <AnimatePresence>
        {modalOpen && (
          <motion.div
            key="recognition-modal"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: prefersReducedMotion ? 0 : 0.2 }}
            onClick={closeModal}
            className="fixed inset-0 z-[80] flex items-center justify-center bg-wine/45 p-4 backdrop-blur-sm sm:p-6"
          >
            <motion.div
              role="dialog"
              aria-modal="true"
              aria-labelledby="recognition-modal-title"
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
              className="relative max-h-[90vh] w-full max-w-4xl overflow-y-auto rounded-2xl border border-[#C5A46D] bg-ivory text-wine shadow-[0_30px_80px_-20px_rgba(20,4,8,0.55)]"
            >
              <div
                aria-hidden="true"
                className="h-[3px] w-full bg-[linear-gradient(90deg,#C5A46D_0%,#8C5D58_100%)]"
              />
              <button
                ref={closeButtonRef}
                type="button"
                onClick={closeModal}
                aria-label="Close details"
                className="absolute right-4 top-5 inline-flex h-8 w-8 items-center justify-center rounded-full border border-hairline bg-[#FBF9F4] text-wine/70 transition-colors hover:border-wine/30 hover:text-wine focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-terracotta/50 sm:right-5"
              >
                <X aria-hidden="true" className="h-4 w-4" />
              </button>

              <div className="p-6 pr-14 sm:p-8 sm:pr-16">
                <div className="flex items-center gap-3">
                  <LaurelWreathIcon className="h-8 w-8 shrink-0 text-[#A9894F]" />
                  <p className="font-mono text-[10px] uppercase leading-none tracking-[0.2em] text-[#8A6C38]">
                    {RECOGNITION.badge}
                  </p>
                </div>
                <h2
                  id="recognition-modal-title"
                  className="mt-4 font-serif text-[24px] font-black leading-[1.12] text-wine sm:text-[30px]"
                >
                  {RECOGNITION.title}
                </h2>
                <p className="mt-3 text-sm leading-snug text-wine/70 sm:text-[15px]">
                  {RECOGNITION.subtitle}
                </p>
                <div
                  aria-hidden="true"
                  className="my-5 h-px w-full bg-hairline"
                />

                {/* Certificate cards: side-by-side on desktop, stacked on mobile */}
                <div className="grid grid-cols-1 gap-4 sm:gap-5 md:grid-cols-2">
                  {RECOGNITION.certificates.map((cert, index) => (
                    <article
                      key={cert.title}
                      className="overflow-hidden rounded-xl border border-[#3E0E17]/15 bg-[#FBF9F4]"
                    >
                      <button
                        type="button"
                        onClick={() => setZoomIndex(index)}
                        aria-label={`Zoom ${cert.title} certificate`}
                        className="relative block aspect-[4/3] w-full cursor-zoom-in bg-white p-2 text-left focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-inset focus-visible:ring-terracotta/50"
                      >
                        <CertificateImage
                          src={cert.previewSrc}
                          alt={cert.title}
                          className="h-full w-full object-contain"
                        />
                      </button>

                      <div className="flex flex-wrap items-start justify-between gap-3 border-t border-[#3E0E17]/10 px-4 py-3">
                        <div className="min-w-0">
                          <h3 className="font-serif text-[15px] font-bold leading-snug text-wine">
                            {cert.title}
                          </h3>
                          <p className="mt-1 font-mono text-[9px] uppercase leading-relaxed tracking-[0.14em] text-wine/50">
                            {cert.meta}
                          </p>
                        </div>
                        <div className="flex shrink-0 flex-wrap items-center gap-1.5">
                          <button
                            type="button"
                            onClick={() => setZoomIndex(index)}
                            className="inline-flex items-center rounded-full border border-hairline bg-white px-3 py-1.5 font-mono text-[9px] font-medium uppercase leading-none tracking-[0.14em] text-wine/75 transition-colors hover:border-wine/30 hover:text-wine focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-terracotta/40"
                          >
                            ZOOM
                          </button>
                          <a
                            href={cert.pdfSrc}
                            target="_blank"
                            rel="noopener noreferrer"
                            className="inline-flex items-center gap-1 rounded-full border border-terracotta/50 px-3 py-1.5 font-mono text-[9px] font-medium uppercase leading-none tracking-[0.14em] text-terracotta transition-colors hover:bg-terracotta hover:text-ivory focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-terracotta/40"
                          >
                            OPEN PDF ↗
                          </a>
                        </div>
                      </div>
                    </article>
                  ))}
                </div>
              </div>
            </motion.div>
          </motion.div>
        )}

        {/* In-modal certificate lightbox: click or Escape returns to the 2-card view */}
        {modalOpen && zoomedCert && (
          <motion.div
            key="certificate-lightbox"
            role="dialog"
            aria-modal="true"
            aria-label={`${zoomedCert.title} enlarged certificate`}
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: prefersReducedMotion ? 0 : 0.18 }}
            onClick={() => setZoomIndex(null)}
            className="fixed inset-0 z-[90] flex items-center justify-center bg-wine/60 p-4 backdrop-blur-sm sm:p-6"
          >
            <motion.div
              initial={{
                opacity: 0,
                scale: prefersReducedMotion ? 1 : 0.97,
              }}
              animate={{ opacity: 1, scale: 1 }}
              exit={{
                opacity: 0,
                scale: prefersReducedMotion ? 1 : 0.98,
              }}
              transition={{
                duration: prefersReducedMotion ? 0 : 0.2,
                ease: [0.22, 1, 0.36, 1],
              }}
              className="flex max-h-[92vh] w-full max-w-4xl flex-col overflow-hidden rounded-2xl border border-[#C5A46D] bg-ivory text-wine shadow-[0_30px_80px_-20px_rgba(20,4,8,0.55)]"
            >
              <div
                className="flex flex-wrap items-center justify-between gap-3 border-b border-hairline px-4 py-3 sm:px-5"
                onClick={(event) => event.stopPropagation()}
              >
                <div className="min-w-0">
                  <p className="font-serif text-[16px] font-bold leading-snug text-wine sm:text-[18px]">
                    {zoomedCert.title}
                  </p>
                  <p className="mt-0.5 font-mono text-[9px] uppercase leading-relaxed tracking-[0.14em] text-wine/50">
                    {zoomedCert.meta}
                  </p>
                </div>
                <div className="flex flex-wrap items-center gap-1.5">
                  {RECOGNITION.certificates.map((cert, index) => (
                    <button
                      key={cert.title}
                      type="button"
                      onClick={() => setZoomIndex(index)}
                      aria-pressed={index === zoomIndex}
                      className={`inline-flex items-center rounded-full border px-3 py-1.5 font-mono text-[9px] font-medium uppercase leading-none tracking-[0.12em] transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-terracotta/40 ${
                        index === zoomIndex
                          ? "border-wine bg-wine text-ivory"
                          : "border-hairline bg-white text-wine/70 hover:border-wine/30 hover:text-wine"
                      }`}
                    >
                      {cert.title}
                    </button>
                  ))}
                  <a
                    href={zoomedCert.pdfSrc}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-1 rounded-full border border-terracotta/50 px-3 py-1.5 font-mono text-[9px] font-medium uppercase leading-none tracking-[0.14em] text-terracotta transition-colors hover:bg-terracotta hover:text-ivory focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-terracotta/40"
                  >
                    OPEN PDF ↗
                  </a>
                </div>
              </div>

              <div className="flex min-h-[240px] min-w-0 flex-1 items-center justify-center overflow-auto bg-white p-3 sm:p-4">
                <CertificateImage
                  src={zoomedCert.previewSrc}
                  alt={zoomedCert.title}
                  className="max-h-[68vh] w-auto max-w-full object-contain"
                />
              </div>

              <p className="border-t border-hairline px-4 py-2.5 text-center font-mono text-[9px] uppercase leading-relaxed tracking-[0.16em] text-wine/45">
                CLICK ANYWHERE OR PRESS ESC TO GO BACK
              </p>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </section>
  );
}
