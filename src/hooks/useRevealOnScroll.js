import { useEffect, useRef, useState } from 'react';

/**
 * Observes element visibility once to trigger CSS reveal transitions cleanly.
 * Respects reduced-motion users by rendering content immediately.
 */
export function useRevealOnScroll(threshold = 0.01) {
  const ref = useRef(null);
  const [isVisible, setIsVisible] = useState(() => {
    if (typeof window === 'undefined' || !('IntersectionObserver' in window)) {
      return true;
    }
    return window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  });

  useEffect(() => {
    if (isVisible) return undefined;
    const node = ref.current;
    if (!node) return undefined;

    const markVisible = () => {
      setIsVisible(true);
    };

    const checkPassedOrVisible = () => {
      const rect = node.getBoundingClientRect();
      if (rect.top <= window.innerHeight + 80) {
        markVisible();
        return true;
      }
      return false;
    };

    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting || entry.boundingClientRect.top <= window.innerHeight) {
          markVisible();
          observer.disconnect();
        }
      },
      { threshold, rootMargin: '80px 0px' }
    );

    observer.observe(node);

    const handleScrollOrHash = () => {
      if (checkPassedOrVisible()) {
        observer.disconnect();
        window.removeEventListener('scroll', handleScrollOrHash);
        window.removeEventListener('hashchange', handleScrollOrHash);
      }
    };

    window.addEventListener('scroll', handleScrollOrHash, { passive: true });
    window.addEventListener('hashchange', handleScrollOrHash);

    return () => {
      observer.disconnect();
      window.removeEventListener('scroll', handleScrollOrHash);
      window.removeEventListener('hashchange', handleScrollOrHash);
    };
  }, [isVisible, threshold]);

  return [ref, isVisible];
}
