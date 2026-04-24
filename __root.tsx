import { useEffect } from "react";

/**
 * Single shared IntersectionObserver. Adds `.in` to any `.reveal` element when
 * it enters the viewport, then unobserves it. Pure CSS handles the animation,
 * so the main thread stays clean.
 */
let observer: IntersectionObserver | null = null;

function getObserver() {
  if (observer) return observer;
  if (typeof window === "undefined" || !("IntersectionObserver" in window)) return null;
  observer = new IntersectionObserver(
    (entries) => {
      for (const entry of entries) {
        if (entry.isIntersecting) {
          entry.target.classList.add("in");
          observer!.unobserve(entry.target);
        }
      }
    },
    { rootMargin: "0px 0px -10% 0px", threshold: 0.05 }
  );
  return observer;
}

export function useReveal(deps: ReadonlyArray<unknown> = []) {
  useEffect(() => {
    const obs = getObserver();
    if (!obs) {
      // SSR / no IO — show everything
      document.querySelectorAll<HTMLElement>(".reveal").forEach((el) => el.classList.add("in"));
      return;
    }
    const els = document.querySelectorAll<HTMLElement>(".reveal:not(.in)");
    els.forEach((el) => obs.observe(el));
    return () => {
      els.forEach((el) => obs.unobserve(el));
    };
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, deps);
}
