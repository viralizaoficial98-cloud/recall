import { useEffect, useState } from 'react';

/** Runs `onScroll` at most once per animation frame to keep scroll listeners cheap on mobile. */
function useRafScrollListener(onScroll: () => void) {
  useEffect(() => {
    let ticking = false;
    const handler = () => {
      if (ticking) return;
      ticking = true;
      requestAnimationFrame(() => {
        onScroll();
        ticking = false;
      });
    };
    onScroll();
    window.addEventListener('scroll', handler, { passive: true });
    return () => window.removeEventListener('scroll', handler);
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);
}

/** Returns true once the page has scrolled past `threshold` px. */
export function useScrolled(threshold = 40) {
  const [scrolled, setScrolled] = useState(false);

  useRafScrollListener(() => setScrolled(window.scrollY > threshold));

  return scrolled;
}

/** Returns scroll progress of the whole document, from 0 to 100. */
export function useScrollProgress() {
  const [progress, setProgress] = useState(0);

  useRafScrollListener(() => {
    const { scrollTop, scrollHeight, clientHeight } = document.documentElement;
    const max = scrollHeight - clientHeight;
    setProgress(max > 0 ? (scrollTop / max) * 100 : 0);
  });

  return progress;
}
