"use client";

import { useState } from "react";
import { useReducedMotion } from "framer-motion";
import { ImageIcon } from "lucide-react";
import type { ProjectFrameType } from "@/lib/projects";

type ProjectPreviewFrameProps = {
  src: string;
  alt: string;
  frameType: ProjectFrameType;
  placeholderHint: string;
  /** "cover" fills the frame (cards). "contain" shows the whole image (modal gallery). */
  fit?: "cover" | "contain";
  className?: string;
};

const VIDEO_PATTERN = /\.(mp4|webm)(?:[?#].*)?$/i;

/**
 * Swappable preview media inside a minimal outline frame.
 * - Empty src or a load error renders a clean placeholder (never a broken image).
 * - Video sources autoplay muted and loop, unless the user prefers reduced motion
 *   (then playback controls are shown instead of autoplay).
 */
export default function ProjectPreviewFrame({
  src,
  alt,
  frameType,
  placeholderHint,
  fit = "cover",
  className = "",
}: ProjectPreviewFrameProps) {
  const prefersReducedMotion = useReducedMotion();
  // Remember which source failed so a new src clears the fallback automatically.
  const [failedSrc, setFailedSrc] = useState<string | null>(null);

  const hasMedia = src !== "" && failedSrc !== src;
  const isVideo = VIDEO_PATTERN.test(src);
  const objectFitClass = fit === "contain" ? "object-contain" : "object-cover object-top";
  const mediaMotionClass =
    "transition-transform duration-500 ease-out group-hover:scale-[1.03] motion-reduce:transition-none motion-reduce:group-hover:scale-100";

  const media = hasMedia ? (
    isVideo ? (
      <video
        key={src}
        src={src}
        autoPlay={!prefersReducedMotion}
        controls={prefersReducedMotion === true}
        loop
        muted
        playsInline
        onError={() => setFailedSrc(src)}
        className={`h-full w-full ${objectFitClass} ${mediaMotionClass}`}
      />
    ) : (
      // eslint-disable-next-line @next/next/no-img-element
      <img
        key={src}
        src={src}
        alt={alt}
        onError={() => setFailedSrc(src)}
        draggable={false}
        className={`h-full w-full ${objectFitClass} ${mediaMotionClass}`}
      />
    )
  ) : null;

  return (
    <div
      className={`relative flex items-center justify-center overflow-hidden rounded-xl border border-[#3E0E17]/10 bg-[#F2ECE0] ${className}`}
    >
      {frameType === "phone" && (
        <div className="relative z-10 aspect-[9/19] h-[86%] overflow-hidden rounded-[14px] border-[1.5px] border-[#3E0E17]/20 bg-[#FBF8F2]/70 p-[3px]">
          <div className="relative h-full w-full overflow-hidden rounded-[10px] bg-[#F7F2E9]">
            {media}
          </div>
          <span
            aria-hidden="true"
            className="absolute left-1/2 top-[6px] z-20 h-[3px] w-[28%] -translate-x-1/2 rounded-full bg-[#3E0E17]/20"
          />
        </div>
      )}

      {frameType === "laptop" && (
        <div className="relative z-10 flex h-[86%] items-center justify-center">
          <div className="relative flex h-full flex-col items-center justify-center">
            <div className="relative h-[calc(100%-9px)] aspect-[16/10] overflow-hidden rounded-t-[8px] rounded-b-[3px] border-[1.5px] border-[#3E0E17]/20 bg-[#FBF8F2]/70 p-[5px]">
              <div className="h-full w-full overflow-hidden rounded-[3px] bg-[#F7F2E9]">
                {media}
              </div>
            </div>
            <div
              aria-hidden="true"
              className="absolute bottom-0 left-1/2 h-[9px] w-[112%] -translate-x-1/2 rounded-b-[9px] border-[1.5px] border-t-0 border-[#3E0E17]/20 bg-[#F8F3EA]"
            >
              <span className="absolute left-1/2 top-0 h-[3px] w-[13%] -translate-x-1/2 rounded-b-full border border-t-0 border-[#3E0E17]/20" />
            </div>
          </div>
        </div>
      )}

      {frameType === "desktop" && (
        <div className="relative z-10 flex h-[80%] w-[86%] flex-col overflow-hidden rounded-[10px] border-[1.5px] border-[#3E0E17]/20 bg-[#FBF8F2]/70">
          <div className="flex h-[16px] shrink-0 items-center gap-[5px] border-b-[1.5px] border-[#3E0E17]/15 px-[9px] sm:h-[18px]">
            {[0, 1, 2].map((dot) => (
              <span
                key={dot}
                aria-hidden="true"
                className="h-[5px] w-[5px] rounded-full border border-[#3E0E17]/25"
              />
            ))}
          </div>
          <div className="min-h-0 flex-1 overflow-hidden bg-[#F7F2E9] p-[4px]">
            <div className="h-full w-full overflow-hidden rounded-[4px]">
              {media}
            </div>
          </div>
        </div>
      )}

      {!hasMedia && (
        <div className="pointer-events-none absolute inset-0 z-20 flex flex-col items-center justify-center gap-1.5 px-3 text-center">
          <ImageIcon
            aria-hidden="true"
            strokeWidth={1.5}
            className="h-7 w-7 text-[#3E0E17]/25 sm:h-8 sm:w-8"
          />
          <span className="whitespace-nowrap font-mono text-[10px] leading-none tracking-[0.02em] text-[#3E0E17]/40 sm:text-[11px]">
            {placeholderHint}
          </span>
        </div>
      )}
    </div>
  );
}
