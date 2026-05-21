"use client";

import { useState, useEffect, RefObject } from 'react';

/**
 * Returns a 0→1 progress value representing how far the user has scrolled
 * through the referenced element. The element should be min-h-[200vh] or taller,
 * with sticky inner content, so there is scrollable distance inside it.
 */
export function useScrollProgress(ref: RefObject<HTMLElement | null>): number {
  const [progress, setProgress] = useState(0);

  useEffect(() => {
    const compute = () => {
      const el = ref.current;
      if (!el) return;

      const rect = el.getBoundingClientRect();
      const sectionHeight = el.offsetHeight;
      const viewportHeight = window.innerHeight;
      const scrollable = sectionHeight - viewportHeight;

      if (scrollable <= 0) {
        setProgress(0);
        return;
      }

      // -rect.top = how many pixels the user has scrolled past the section top
      const scrolled = -rect.top;
      const p = Math.max(0, Math.min(1, scrolled / scrollable));
      setProgress(p);
    };

    compute();
    window.addEventListener('scroll', compute, { passive: true });
    window.addEventListener('resize', compute);

    return () => {
      window.removeEventListener('scroll', compute);
      window.removeEventListener('resize', compute);
    };
  }, [ref]);

  return progress;
}
