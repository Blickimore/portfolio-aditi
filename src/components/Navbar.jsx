import { useEffect, useState } from "react";
import { Link, useLocation } from "react-router-dom";
import { CloseIcon, MenuIcon, MoonIcon, SparkleIcon } from "./Icons";

const NAV_LINKS = [
  { label: "About", id: "about" },
  { label: "Skills", id: "skills" },
  { label: "Projects", id: "projects" },
  { label: "Contact", id: "contact" },
];

export default function Navbar() {
  const { pathname } = useLocation();
  const isHome = pathname === "/";
  const [scrolled, setScrolled] = useState(false);
  const [menuPath, setMenuPath] = useState(null);
  const mobileOpen = menuPath === pathname;
  const setMobileOpen = (next) => {
    setMenuPath((prev) => {
      const currentOpen = prev === pathname;
      const shouldOpen = typeof next === "function" ? next(currentOpen) : next;
      return shouldOpen ? pathname : null;
    });
  };
  const [activeId, setActiveId] = useState("");

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 24);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  useEffect(() => {
    if (!isHome) return undefined;

    const sections = NAV_LINKS.map((item) => document.getElementById(item.id)).filter(Boolean);
    if (!sections.length || !("IntersectionObserver" in window)) return undefined;

    const observer = new IntersectionObserver(
      (entries) => {
        const visible = entries
          .filter((e) => e.isIntersecting)
          .sort((a, b) => b.intersectionRatio - a.intersectionRatio);
        if (visible[0]?.target?.id) {
          setActiveId(visible[0].target.id);
        }
      },
      { rootMargin: "-35% 0px -45% 0px", threshold: [0.1, 0.35, 0.6] }
    );

    sections.forEach((sec) => observer.observe(sec));
    return () => observer.disconnect();
  }, [isHome]);

  useEffect(() => {
    if (!mobileOpen) return undefined;
    const onKey = (e) => {
      if (e.key === "Escape") setMenuPath(null);
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [mobileOpen]);

  const handleAnchorClick = (id) => {
    setMobileOpen(false);
    if (isHome) {
      const target = document.getElementById(id);
      if (target) {
        target.scrollIntoView({ behavior: "smooth", block: "start" });
      }
    }
  };

  return (
    <header
      className={`fixed inset-x-0 top-0 z-40 transition-all duration-500 ${
        scrolled
          ? "border-b border-[#F5D5E0]/10 bg-[#0E0514]/78 backdrop-blur-xl"
          : "bg-transparent"
      }`}
    >
      <a
        href="#main-content"
        className="focus-ring sr-only focus:not-sr-only focus:fixed focus:left-4 focus:top-4 focus:z-[80] focus:rounded-full focus:bg-[#F9EDF1] focus:px-5 focus:py-2.5 focus:text-sm focus:font-semibold focus:text-[#160620]"
      >
        Skip to main content
      </a>

      <nav
        aria-label="Primary navigation"
        className="mx-auto flex h-20 max-w-6xl items-center justify-between px-5 sm:px-8"
      >
        {/* Wordmark */}
        <Link
          to="/"
          className="focus-ring group flex items-center gap-2.5 rounded-full py-1 pr-2"
        >
          <span className="flex h-8 w-8 items-center justify-center rounded-full border border-[#F0B9CC]/30 bg-[#F0B9CC]/10 text-[#F0B9CC] transition-transform duration-500 group-hover:-rotate-12 group-hover:scale-105">
            <MoonIcon className="h-3.5 w-3.5" />
          </span>
          <span className="font-display text-xl font-semibold tracking-wide text-[#F9EDF1]">
            Aditi<span className="text-[#F0B9CC]">.</span>
          </span>
        </Link>

        {/* Desktop Links */}
        <div className="hidden items-center gap-1 rounded-full border border-[#F5D5E0]/12 bg-[#160820]/65 px-2 py-1.5 backdrop-blur-xl md:flex">
          {NAV_LINKS.map((item) => {
            const isActive = isHome && activeId === item.id;
            const classes = `focus-ring relative rounded-full px-4 py-1.5 text-sm transition-colors duration-300 ${
              isActive
                ? "bg-[#F9EDF1]/12 text-[#F9EDF1]"
                : "text-[#C9AFC0] hover:text-[#F9EDF1]"
            }`;

            return isHome ? (
              <a
                key={item.id}
                href={`#${item.id}`}
                onClick={(e) => {
                  e.preventDefault();
                  handleAnchorClick(item.id);
                }}
                className={classes}
              >
                {item.label}
              </a>
            ) : (
              <Link key={item.id} to={`/#${item.id}`} className={classes}>
                {item.label}
              </Link>
            );
          })}
        </div>

        {/* Right CTA */}
        <div className="hidden items-center gap-3 md:flex">
          <Link
            to="/beyond-code"
            className="focus-ring group inline-flex items-center gap-2 rounded-full border border-[#F0B9CC]/30 bg-[#F0B9CC]/8 px-4 py-2 text-xs font-medium uppercase tracking-[0.14em] text-[#F9EDF1] backdrop-blur-md transition-all duration-300 hover:border-[#F0B9CC]/70 hover:bg-[#F0B9CC] hover:text-[#160620]"
          >
            <SparkleIcon className="h-3 w-3 text-[#F0B9CC] transition-transform duration-500 group-hover:rotate-90 group-hover:text-[#160620]" />
            Beyond Code
          </Link>
        </div>

        {/* Mobile Menu Toggle */}
        <button
          type="button"
          aria-expanded={mobileOpen}
          aria-controls="mobile-nav-drawer"
          aria-label={mobileOpen ? "Close navigation menu" : "Open navigation menu"}
          onClick={() => setMobileOpen((prev) => !prev)}
          className="focus-ring inline-flex h-10 w-10 items-center justify-center rounded-full border border-[#F5D5E0]/18 bg-[#170921]/75 text-[#F9EDF1] backdrop-blur-md md:hidden"
        >
          {mobileOpen ? <CloseIcon className="h-5 w-5" /> : <MenuIcon className="h-5 w-5" />}
        </button>
      </nav>

      {/* Mobile Drawer */}
      <div
        id="mobile-nav-drawer"
        className={`overflow-hidden border-b border-[#F5D5E0]/12 bg-[#0E0514]/95 backdrop-blur-2xl transition-[max-height,opacity] duration-400 ease-[cubic-bezier(0.22,1,0.36,1)] md:hidden ${
          mobileOpen ? "max-h-96 opacity-100" : "pointer-events-none max-h-0 opacity-0"
        }`}
      >
        <div className="mx-auto flex max-w-6xl flex-col gap-1 px-6 pb-6 pt-2">
          {NAV_LINKS.map((item, idx) =>
            isHome ? (
              <a
                key={item.id}
                href={`#${item.id}`}
                onClick={(e) => {
                  e.preventDefault();
                  handleAnchorClick(item.id);
                }}
                className="focus-ring flex items-center justify-between rounded-2xl px-4 py-3 text-base text-[#F9EDF1] transition-colors hover:bg-[#F9EDF1]/[0.06]"
              >
                <span>{item.label}</span>
                <span className="font-mono text-xs text-[#9B8094]">0{idx + 1}</span>
              </a>
            ) : (
              <Link
                key={item.id}
                to={`/#${item.id}`}
                onClick={() => setMobileOpen(false)}
                className="focus-ring flex items-center justify-between rounded-2xl px-4 py-3 text-base text-[#F9EDF1] transition-colors hover:bg-[#F9EDF1]/[0.06]"
              >
                <span>{item.label}</span>
                <span className="font-mono text-xs text-[#9B8094]">0{idx + 1}</span>
              </Link>
            )
          )}

          <Link
            to="/beyond-code"
            onClick={() => setMobileOpen(false)}
            className="focus-ring mt-3 inline-flex items-center justify-center gap-2 rounded-full bg-[#F0B9CC] px-5 py-3 text-sm font-semibold text-[#160620]"
          >
            <SparkleIcon className="h-3.5 w-3.5" />
            Beyond The Code
          </Link>
        </div>
      </div>
    </header>
  );
}
