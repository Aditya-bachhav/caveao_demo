import { useEffect, type RefObject } from "react";

export const reduced = () =>
  window.matchMedia("(prefers-reduced-motion: reduce)").matches;

export function useReveals() {
  useEffect(() => {
    if (reduced()) return;
    const observer = new IntersectionObserver((entries) => {
      for (const { target, isIntersecting } of entries) {
        if (!isIntersecting) continue;
        observer.unobserve(target);
        if (reduced()) continue;
        const image = target.classList.contains("unveil");
        target.animate(
          image
            ? [{ clipPath: "inset(4% 3%)" }, { clipPath: "inset(0%)" }]
            : [
                { transform: "translateY(26px)", opacity: 0.65 },
                { transform: "translateY(0)", opacity: 1 },
              ],
          {
            duration: image ? 1000 : 760,
            easing: "cubic-bezier(.22,.72,.25,1)",
          },
        );
      }
    });
    document
      .querySelectorAll(".reveal, .unveil")
      .forEach((el) => observer.observe(el));
    return () => observer.disconnect();
  }, []);
}

export function useChapters(
  ref: RefObject<HTMLElement | null>,
  select: (index: number) => void,
) {
  useEffect(() => {
    const section = ref.current!;
    const header = document.querySelector("header")!;
    const desktop = matchMedia(
      "(min-width: 701px) and (min-height: 651px) and (prefers-reduced-motion: no-preference)",
    );
    // The stacked layout and reduced-motion mode only need the chapter number.
    // Keep the same behavior while the desktop scroll module is downloading.
    let index = -1;
    const update = (progress: number) => {
      const next = Math.max(0, Math.min(2, Math.floor(progress * 3)));
      if (next !== index) {
        index = next;
        select(next);
      }
    };
    const track = () => {
      const rect = section.getBoundingClientRect();
      const top = header.offsetHeight;
      const end = innerHeight * (innerWidth <= 700 ? 0.7 : 1);
      update((top - rect.top) / Math.max(1, rect.height + top - end));
    };
    const stopTracking = () => {
      window.removeEventListener("scroll", track);
      window.removeEventListener("resize", track);
    };
    let dispose: (() => void) | undefined;
    let generation = 0;
    const sync = () => {
      const current = ++generation;
      dispose?.();
      dispose = undefined;
      window.addEventListener("scroll", track, { passive: true });
      window.addEventListener("resize", track);
      track();
      if (!desktop.matches) return;
      import("./desktopMotion")
        .then(({ startMotion }) => {
          if (current !== generation) return;
          dispose = startMotion(section, header, update);
          stopTracking();
        })
        .catch(() => {
          // A stale or unavailable chunk leaves native scrolling in place.
        });
    };
    sync();
    desktop.addEventListener("change", sync);
    return () => {
      ++generation;
      desktop.removeEventListener("change", sync);
      dispose?.();
      stopTracking();
    };
  }, [ref, select]);
}
