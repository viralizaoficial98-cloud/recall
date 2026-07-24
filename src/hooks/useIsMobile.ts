import { useEffect, useState } from 'react';

const QUERY = '(max-width: 768px)';

/** Tracks the `max-width: 768px` breakpoint so heavy effects (parallax, Ken Burns) can be toned down on mobile. */
export function useIsMobile() {
  const [isMobile, setIsMobile] = useState(
    () => typeof window !== 'undefined' && window.matchMedia(QUERY).matches
  );

  useEffect(() => {
    const mql = window.matchMedia(QUERY);
    const onChange = () => setIsMobile(mql.matches);
    onChange();
    mql.addEventListener('change', onChange);
    return () => mql.removeEventListener('change', onChange);
  }, []);

  return isMobile;
}
