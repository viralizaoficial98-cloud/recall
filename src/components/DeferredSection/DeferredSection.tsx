import { useEffect, useRef, useState, type ReactNode } from 'react';
import SectionSkeleton from '../SectionSkeleton/SectionSkeleton';

interface DeferredSectionProps {
  children: ReactNode;
  height?: number;
  /** How far ahead of the viewport to start fetching, so the chunk is ready before the user scrolls there. */
  rootMargin?: string;
  /**
   * Matches the `id` the real section uses internally. Applied to this wrapper
   * (not the lazy section itself) so header nav links can still find and
   * scroll to the target before its chunk has loaded.
   */
  id?: string;
}

/**
 * Gates a lazy-loaded section behind an IntersectionObserver so its chunk
 * (and any images it renders) is only requested once the section is about
 * to enter the viewport, instead of all at once on page load.
 */
export default function DeferredSection({ children, height = 480, rootMargin = '400px 0px', id }: DeferredSectionProps) {
  const ref = useRef<HTMLDivElement>(null);
  const [visible, setVisible] = useState(false);

  useEffect(() => {
    if (visible) return;
    const el = ref.current;
    if (!el) return;

    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setVisible(true);
          observer.disconnect();
        }
      },
      { rootMargin }
    );
    observer.observe(el);
    return () => observer.disconnect();
  }, [visible, rootMargin]);

  return (
    <div ref={ref} id={id}>
      {visible ? children : <SectionSkeleton height={height} />}
    </div>
  );
}
