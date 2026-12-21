import { useEffect } from "react";
import { useLocation } from "react-router-dom";

const ROUTE_TITLES = {
  "/": "Aditi Gunapal — Developer & UI/UX Designer",
  "/beyond-code": "Beyond The Code — Aditi Gunapal",
  "/reader": "The Reader In Me — Beyond The Code",
  "/creative": "Creative Side — Beyond The Code",
  "/obsessions": "Current Obsessions — Beyond The Code",
  "/music": "My Music — Beyond The Code",
  "/comfort-zone": "Comfort Zone — Beyond The Code",
  "/fun-facts": "Tiny Fun Facts — Beyond The Code",
  "/moodboard": "Moodboard — Beyond The Code",
};

/**
 * Handles smooth route entrance animations, scroll-to-top / hash scrolling,
 * and document title updates on navigation.
 */
export default function PageTransition({ children }) {
  const { pathname, hash } = useLocation();

  useEffect(() => {
    if (hash) {
      const target = document.getElementById(hash.slice(1));
      if (target) {
        window.requestAnimationFrame(() => {
          target.scrollIntoView({ behavior: "smooth", block: "start" });
        });
      }
    } else {
      window.scrollTo({ top: 0, behavior: "auto" });
    }

    if (ROUTE_TITLES[pathname]) {
      document.title = ROUTE_TITLES[pathname];
    }
  }, [pathname, hash]);

  return (
    <div key={pathname} className="animate-page-enter">
      {children}
    </div>
  );
}
