"use client";

import type { MouseEvent } from "react";
import { motion, useReducedMotion, type Variants } from "framer-motion";
import { ArrowUpRight, Mail, MapPin } from "lucide-react";
import { GithubIcon, LinkedinIcon } from "@/components/icons";
import {
  EMAIL_ADDRESS,
  GITHUB_URL,
  LINKEDIN_URL,
  LOCATION_LABEL,
  MAILTO_HREF,
} from "@/lib/contact";

const FOOTER_LINKS = [
  { id: "skills", label: "SKILLS" },
  { id: "experience", label: "EXPERIENCE" },
  { id: "projects", label: "PROJECTS" },
] as const;

const PILL_BASE =
  "inline-flex items-center gap-2 rounded-full px-5 py-2.5 text-[13px] font-medium leading-none transition-[border-color,box-shadow,background-color,filter] duration-300 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-offset-2 focus-visible:ring-offset-[#F6F3EB] sm:text-sm";

const FOOTER_LINK_CLASS =
  "inline-flex items-center gap-1 rounded-sm transition-colors hover:text-wine focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-wine/30 focus-visible:ring-offset-2 focus-visible:ring-offset-[#F6F3EB]";

export default function Contact() {
  const prefersReducedMotion = useReducedMotion();
  const reduced = prefersReducedMotion === true;
  // Widen to string so the "#" placeholder check stays valid if the URL is swapped.
  const linkedinHref: string = LINKEDIN_URL;
  const linkedinIsPlaceholder = linkedinHref === "#";

  const container: Variants = {
    hidden: {},
    show: {
      transition: {
        staggerChildren: reduced ? 0 : 0.09,
      },
    },
  };

  const item: Variants = {
    hidden: { opacity: 0, y: reduced ? 0 : 18 },
    show: {
      opacity: 1,
      y: 0,
      transition: {
        duration: reduced ? 0 : 0.6,
        ease: [0.22, 1, 0.36, 1],
      },
    },
  };

  const lift = reduced ? undefined : { y: -2 };

  const scrollToTop = (event: MouseEvent<HTMLAnchorElement>) => {
    event.preventDefault();
    window.scrollTo({ top: 0, behavior: reduced ? "auto" : "smooth" });
  };

  return (
    <section
      id="contact"
      aria-labelledby="contact-heading"
      className="relative w-full bg-[#F6F3EB] text-wine"
    >
      <motion.div
        variants={container}
        initial="hidden"
        whileInView="show"
        viewport={{ once: true, amount: 0.25 }}
        className="mx-auto w-full max-w-4xl px-6 py-24 text-center sm:py-28 lg:py-32"
      >
        {/* Eyebrow */}
        <motion.p
          variants={item}
          className="font-mono text-[10px] uppercase leading-none tracking-[0.2em] text-wine/55 sm:text-[11px]"
        >
          · HANUNNISA DIAR · CONTACT
        </motion.p>

        {/* Headline */}
        <motion.h2
          id="contact-heading"
          variants={item}
          className="mt-5 font-serif text-[clamp(2.25rem,5.5vw,4.25rem)] font-black leading-[1.08] tracking-[-0.01em] text-wine"
        >
          Let&apos;s build something
          <br />
          <em className="font-medium italic text-[#C84B31]">meaningful</em>{" "}
          together
        </motion.h2>

        {/* Subtitle */}
        <motion.p
          variants={item}
          className="mx-auto mt-5 max-w-xl text-sm text-[#3E0E17]/75 sm:text-base"
        >
          Open to internships, collaborations, and interesting software
          projects.
        </motion.p>

        {/* Contact pills */}
        <motion.div
          variants={item}
          className="mt-9 flex flex-wrap items-center justify-center gap-3 sm:gap-3.5"
        >
          {/* Primary email pill: native mailto link, never intercepted */}
          <motion.a
            href={MAILTO_HREF}
            whileHover={lift}
            transition={{ duration: 0.2, ease: "easeOut" }}
            className={`group ${PILL_BASE} border-[1.5px] border-[#C5A46D] bg-[#3E0E17] text-[#F6F3EB] shadow-[0_10px_28px_-14px_rgba(62,14,23,0.65)] hover:shadow-[0_0_0_1px_rgba(197,164,109,0.35),0_14px_34px_-14px_rgba(197,164,109,0.85)] hover:brightness-110 focus-visible:ring-[#C5A46D]`}
          >
            <Mail
              aria-hidden="true"
              strokeWidth={1.75}
              className="h-4 w-4 shrink-0 text-[#C5A46D]"
            />
            <span>{EMAIL_ADDRESS}</span>
            <ArrowUpRight
              aria-hidden="true"
              strokeWidth={1.75}
              className="h-4 w-4 shrink-0 text-[#C5A46D] transition-transform duration-300 ease-out group-hover:-translate-y-0.5 group-hover:translate-x-0.5 motion-reduce:transition-none motion-reduce:group-hover:translate-x-0 motion-reduce:group-hover:translate-y-0"
            />
          </motion.a>

          {/* GitHub pill */}
          <motion.a
            href={GITHUB_URL}
            target="_blank"
            rel="noopener noreferrer"
            whileHover={lift}
            transition={{ duration: 0.2, ease: "easeOut" }}
            className={`${PILL_BASE} border border-[#3B5A45]/60 bg-[#FBF9F4] text-wine hover:border-[#3B5A45] hover:shadow-[0_10px_24px_-16px_rgba(59,90,69,0.6)] focus-visible:ring-[#3B5A45]/40`}
          >
            <GithubIcon className="h-4 w-4 shrink-0 text-[#3B5A45]" />
            <span>GitHub</span>
          </motion.a>

          {/* LinkedIn pill: open a new tab only when the URL is real */}
          <motion.a
            href={linkedinHref}
            {...(linkedinIsPlaceholder
              ? {}
              : { target: "_blank", rel: "noopener noreferrer" })}
            whileHover={lift}
            transition={{ duration: 0.2, ease: "easeOut" }}
            className={`${PILL_BASE} border border-[#C84B31]/60 bg-[#FBF9F4] text-wine hover:border-[#C84B31] hover:shadow-[0_10px_24px_-16px_rgba(200,75,49,0.6)] focus-visible:ring-[#C84B31]/40`}
          >
            <LinkedinIcon className="h-4 w-4 shrink-0 text-[#C84B31]" />
            <span>LinkedIn</span>
          </motion.a>

          {/* Location chip: static, not clickable */}
          <div
            className={`${PILL_BASE} cursor-default border border-[#3E0E17]/15 bg-[#FBF9F4] text-wine/85`}
          >
            <MapPin
              aria-hidden="true"
              strokeWidth={1.75}
              className="h-4 w-4 shrink-0 text-[#3E0E17]/55"
            />
            <span>{LOCATION_LABEL}</span>
          </div>
        </motion.div>
      </motion.div>

      {/* Footer bar */}
      <footer className="w-full px-6">
        <div className="mx-auto max-w-6xl border-t border-[#3E0E17]/15 py-7">
          <div className="flex flex-col items-center justify-between gap-4 text-center md:flex-row md:text-left">
            {/* Left: brand */}
            <div className="flex items-center gap-2.5">
              <span className="font-serif text-[15px] font-black uppercase leading-none tracking-[0.02em] text-[#3E0E17]">
                HANUNNISA DIAR
              </span>
            </div>

            {/* Center: footer navigation */}
            <nav
              aria-label="Footer"
              className="flex flex-col items-center gap-y-2 font-mono text-[10px] uppercase leading-none tracking-[0.16em] text-wine/55 sm:flex-row sm:gap-x-2"
            >
              <ul className="flex flex-wrap items-center justify-center gap-x-2 gap-y-2">
                {FOOTER_LINKS.map((link, index) => (
                  <li key={link.id} className="flex items-center gap-2">
                    {index > 0 && (
                      <span aria-hidden="true" className="text-wine/30">
                        ·
                      </span>
                    )}
                    <a href={`#${link.id}`} className={FOOTER_LINK_CLASS}>
                      {link.label}
                    </a>
                  </li>
                ))}
              </ul>
              <span
                aria-hidden="true"
                className="hidden text-wine/30 sm:inline"
              >
                ·
              </span>
              <a
                href="#top"
                onClick={scrollToTop}
                className={`group ${FOOTER_LINK_CLASS}`}
              >
                BACK TO TOP
                <span
                  aria-hidden="true"
                  className="inline-block transition-transform duration-300 ease-out group-hover:-translate-y-0.5 motion-reduce:transition-none motion-reduce:group-hover:translate-y-0"
                >
                  ↑
                </span>
              </a>
            </nav>

            {/* Right: copyright */}
            <p className="font-mono text-[10px] uppercase leading-none tracking-[0.12em] text-wine/55">
              © 2026 Hanunnisa Nurzahra Putri Diar
            </p>
          </div>
        </div>
      </footer>
    </section>
  );
}
