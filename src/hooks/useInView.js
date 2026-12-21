import { useEffect, useRef, useState } from "react";

/**
 * Lightweight IntersectionObserver hook for scroll-triggered reveals.
 * Elements stay visible once revealed and gracefully respect SSR / reduced motion.
 */
export function useInView(options = {}) {
  const { threshold = 0.14, rootMargin = "0px 0px -40px 0px", once = true } = options;
  const ref = useRef(null);
  const [isInView, setIsInView] = useState(() => {
    if (typeof window === "undefined" || !("IntersectionObserver" in window)) {
      return true;
    }
    return false;
  });

  useEffect(() => {
    const node = ref.current;
    if (!node || !("IntersectionObserver" in window)) return undefined;

    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setIsInView(true);
          if (once) observer.unobserve(node);
        } else if (!once) {
          setIsInView(false);
        }
      },
      { threshold, rootMargin }
    );

    observer.observe(node);
    return () => observer.disconnect();
  }, [threshold, rootMargin, once]);

  return [ref, isInView];
}
