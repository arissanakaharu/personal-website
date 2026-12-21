// Shared client helper for the "filter projects by tech" hook.
// Skills section sets ?tech=<slug> and fires an event; the Projects section
// (built in a later step) can read the URL param or subscribe to the event.

export const TECH_FILTER_PARAM = "tech";
export const TECH_FILTER_EVENT = "portfolio:tech-filter";

export type TechFilterDetail = {
  slug: string | null;
};

/** Read the active tech filter slug from the current URL. */
export function getTechFilterFromUrl(): string | null {
  if (typeof window === "undefined") return null;
  const slug = new URL(window.location.href).searchParams.get(
    TECH_FILTER_PARAM,
  );
  return slug && slug.length > 0 ? slug : null;
}

/** Store the active tech filter in the URL and notify listeners. */
export function setTechFilter(slug: string | null): void {
  if (typeof window === "undefined") return;
  const url = new URL(window.location.href);
  if (slug) {
    url.searchParams.set(TECH_FILTER_PARAM, slug);
  } else {
    url.searchParams.delete(TECH_FILTER_PARAM);
  }
  window.history.replaceState(window.history.state, "", url);
  window.dispatchEvent(
    new CustomEvent<TechFilterDetail>(TECH_FILTER_EVENT, {
      detail: { slug },
    }),
  );
}

/** Subscribe to tech filter changes. Returns an unsubscribe function. */
export function onTechFilterChange(
  handler: (slug: string | null) => void,
): () => void {
  if (typeof window === "undefined") return () => {};
  const onCustom = (event: Event) => {
    handler((event as CustomEvent<TechFilterDetail>).detail.slug);
  };
  const onPopState = () => handler(getTechFilterFromUrl());
  window.addEventListener(TECH_FILTER_EVENT, onCustom);
  window.addEventListener("popstate", onPopState);
  return () => {
    window.removeEventListener(TECH_FILTER_EVENT, onCustom);
    window.removeEventListener("popstate", onPopState);
  };
}
