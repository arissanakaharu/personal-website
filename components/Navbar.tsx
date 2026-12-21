"use client";

import { useEffect, useState } from "react";
import {
  AnimatePresence,
  motion,
  useReducedMotion,
  useScroll,
  useSpring,
  type Transition,
} from "framer-motion";
import { Menu, X } from "lucide-react";
import { GithubIcon, LinkedinIcon } from "@/components/icons";
import {
  CV_URL,
  GITHUB_URL,
  LINKEDIN_URL,
  NAV_LINKS,
  type SectionId,
} from "@/lib/site";

export default function Navbar() {
  const [scrolled, setScrolled] = useState(false);
  const [active, setActive] = useState<SectionId | null>(null);
  const [menuOpen, setMenuOpen] = useState(false);
  const prefersReducedMotion = useReducedMotion();

  // Thin scroll-progress bar along the bottom edge of the navbar.
  const { scrollYProgress } = useScroll();
  const springProgress = useSpring(scrollYProgress, {
    stiffness: 140,
    damping: 28,
    restDelta: 0.001,
  });
  const progress = prefersReducedMotion ? scrollYProgress : springProgress;

  // Frosted cream background + hairline border once scrolled past the top.
  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 8);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  // Active-section scroll spy.
  useEffect(() => {
    const sections = NAV_LINKS.map((link) =>
      document.getElementById(link.id),
    ).filter((el): el is HTMLElement => el !== null);
    if (sections.length === 0) return;

    const visibility = new Map<string, boolean>();
    const observer = new IntersectionObserver(
      (entries) => {
        for (const entry of entries) {
          visibility.set(entry.target.id, entry.isIntersecting);
        }
        const current = NAV_LINKS.find((link) => visibility.get(link.id));
        setActive(current ? current.id : null);
      },
      { rootMargin: "-35% 0px -55% 0px", threshold: 0 },
    );

    sections.forEach((section) => observer.observe(section));
    return () => observer.disconnect();
  }, []);

  // Close the mobile menu on Escape.
  useEffect(() => {
    if (!menuOpen) return;
    const onKeyDown = (event: KeyboardEvent) => {
      if (event.key === "Escape") setMenuOpen(false);
    };
    window.addEventListener("keydown", onKeyDown);
    return () => window.removeEventListener("keydown", onKeyDown);
  }, [menuOpen]);

  // Close the mobile menu when the layout switches to desktop.
  useEffect(() => {
    const query = window.matchMedia("(min-width: 1024px)");
    const onChange = () => {
      if (query.matches) setMenuOpen(false);
    };
    query.addEventListener("change", onChange);
    return () => query.removeEventListener("change", onChange);
  }, []);

  const underlineTransition: Transition = prefersReducedMotion
    ? { duration: 0 }
    : { type: "spring", stiffness: 420, damping: 34 };

  return (
    <header
      className={`fixed inset-x-0 top-0 z-50 border-b transition-[background-color,border-color,backdrop-filter] duration-300 ${
        scrolled
          ? "border-hairline bg-[#F6F3EB]/85 backdrop-blur-md"
          : "border-transparent bg-[#F6F3EB]/0 backdrop-blur-none"
      }`}
    >
      <nav
        aria-label="Primary"
        className="mx-auto flex h-[68px] max-w-7xl items-center justify-between gap-4 px-5 sm:h-[76px] sm:px-8 lg:px-10"
      >
        {/* Brand */}
        <a
          href="#top"
          onClick={() => setMenuOpen(false)}
          className="group flex shrink-0 flex-col justify-center rounded-sm leading-none focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-terracotta/50 focus-visible:ring-offset-4 focus-visible:ring-offset-ivory"
        >
          <span className="font-serif text-[19px] font-black uppercase leading-none tracking-[0.02em] text-wine sm:text-[22px]">
            Hanunnisa <span className="italic">Diar</span>
          </span>
          <span className="mt-1.5 flex items-center gap-1.5 font-mono text-[9px] uppercase leading-none tracking-[0.2em] text-wine/65 transition-colors group-hover:text-wine">
            <span aria-hidden="true" className="relative flex h-1.5 w-1.5">
              <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-sage opacity-60 motion-reduce:animate-none" />
              <span className="relative inline-flex h-1.5 w-1.5 rounded-full bg-sage" />
            </span>
            [CS @ UI]
          </span>
        </a>

        {/* Center links: desktop only */}
        <ul className="hidden items-center gap-5 lg:flex xl:gap-7">
          {NAV_LINKS.map((link, index) => {
            const isActive = active === link.id;
            return (
              <li
                key={link.id}
                className="flex items-center gap-5 xl:gap-7"
              >
                {index > 0 && (
                  <span
                    aria-hidden="true"
                    className="h-1 w-1 rounded-full bg-wine/25"
                  />
                )}
                <a
                  href={`#${link.id}`}
                  aria-current={isActive ? "location" : undefined}
                  className={`relative py-2 font-mono text-[11px] uppercase tracking-[0.18em] transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-terracotta/50 focus-visible:ring-offset-4 focus-visible:ring-offset-ivory ${
                    isActive ? "text-wine" : "text-wine/65 hover:text-wine"
                  }`}
                >
                  {link.label}
                  {isActive && (
                    <motion.span
                      layoutId="nav-active-underline"
                      className="absolute -bottom-0.5 left-0 right-0 h-[1.5px] rounded-full bg-terracotta"
                      transition={underlineTransition}
                    />
                  )}
                </a>
              </li>
            );
          })}
        </ul>

        {/* Right actions: desktop only */}
        <div className="hidden items-center gap-4 lg:flex">
          <a
            href={CV_URL}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center rounded-full bg-wine px-4 py-2.5 font-mono text-[10.5px] font-medium uppercase tracking-[0.14em] text-ivory transition-colors hover:bg-wine/90 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-terracotta/60 focus-visible:ring-offset-2 focus-visible:ring-offset-ivory"
          >
            DOWNLOAD CV
          </a>
          <a
            href={GITHUB_URL}
            target="_blank"
            rel="noopener noreferrer"
            aria-label="GitHub"
            className="rounded-sm p-1 text-wine transition-colors hover:text-terracotta focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-terracotta/50 focus-visible:ring-offset-2 focus-visible:ring-offset-ivory"
          >
            <GithubIcon className="h-[18px] w-[18px]" />
          </a>
          <a
            href={LINKEDIN_URL}
            target="_blank"
            rel="noopener noreferrer"
            aria-label="LinkedIn"
            className="rounded-sm p-1 text-wine transition-colors hover:text-terracotta focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-terracotta/50 focus-visible:ring-offset-2 focus-visible:ring-offset-ivory"
          >
            <LinkedinIcon className="h-[18px] w-[18px]" />
          </a>
        </div>

        {/* Hamburger: mobile / tablet only */}
        <button
          type="button"
          onClick={() => setMenuOpen((open) => !open)}
          aria-label={menuOpen ? "Close menu" : "Open menu"}
          aria-expanded={menuOpen}
          aria-controls="mobile-nav"
          className="inline-flex h-10 w-10 items-center justify-center rounded-full border border-hairline text-wine transition-colors hover:border-wine/35 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-terracotta/50 focus-visible:ring-offset-2 focus-visible:ring-offset-ivory lg:hidden"
        >
          {menuOpen ? (
            <X aria-hidden="true" className="h-5 w-5" />
          ) : (
            <Menu aria-hidden="true" className="h-5 w-5" />
          )}
        </button>
      </nav>

      {/* Mobile menu */}
      <AnimatePresence>
        {menuOpen && (
          <motion.div
            id="mobile-nav"
            initial={{ opacity: 0, y: -8 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -8 }}
            transition={{
              duration: prefersReducedMotion ? 0 : 0.2,
              ease: "easeOut",
            }}
            className="absolute inset-x-0 top-full border-b border-hairline bg-[#F6F3EB]/95 backdrop-blur-md lg:hidden"
          >
            <ul className="flex flex-col px-5 pb-1 pt-1 sm:px-8">
              {NAV_LINKS.map((link) => {
                const isActive = active === link.id;
                return (
                  <li
                    key={link.id}
                    className="border-b border-wine/10 last:border-b-0"
                  >
                    <a
                      href={`#${link.id}`}
                      onClick={() => setMenuOpen(false)}
                      aria-current={isActive ? "location" : undefined}
                      className={`flex items-center justify-between py-3.5 font-mono text-xs uppercase tracking-[0.2em] transition-colors focus-visible:outline-none focus-visible:text-wine ${
                        isActive
                          ? "text-terracotta"
                          : "text-wine/70 hover:text-wine"
                      }`}
                    >
                      {link.label}
                      {isActive && (
                        <span
                          aria-hidden="true"
                          className="h-1.5 w-1.5 rounded-full bg-terracotta"
                        />
                      )}
                    </a>
                  </li>
                );
              })}
            </ul>
            <div className="flex items-center justify-between gap-4 px-5 pb-5 pt-3 sm:px-8">
              <div className="flex items-center gap-4">
                <a
                  href={GITHUB_URL}
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label="GitHub"
                  className="rounded-sm p-1 text-wine transition-colors hover:text-terracotta focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-terracotta/50"
                >
                  <GithubIcon className="h-[18px] w-[18px]" />
                </a>
                <a
                  href={LINKEDIN_URL}
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label="LinkedIn"
                  className="rounded-sm p-1 text-wine transition-colors hover:text-terracotta focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-terracotta/50"
                >
                  <LinkedinIcon className="h-[18px] w-[18px]" />
                </a>
              </div>
              <a
                href={CV_URL}
                target="_blank"
                rel="noopener noreferrer"
                onClick={() => setMenuOpen(false)}
                className="inline-flex items-center rounded-full bg-wine px-4 py-2.5 font-mono text-[10.5px] font-medium uppercase tracking-[0.14em] text-ivory transition-colors hover:bg-wine/90 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-terracotta/60 focus-visible:ring-offset-2 focus-visible:ring-offset-ivory"
              >
                DOWNLOAD CV
              </a>
            </div>
          </motion.div>
        )}
      </AnimatePresence>

      {/* 2px scroll-progress bar: deep wine -> terracotta */}
      <motion.div
        aria-hidden="true"
        style={{ scaleX: progress }}
        className="absolute inset-x-0 bottom-0 h-[2px] origin-left bg-[linear-gradient(90deg,#3E0E17_0%,#C84B31_100%)]"
      />
    </header>
  );
}
