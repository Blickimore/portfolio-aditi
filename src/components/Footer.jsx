import { Link, useLocation } from "react-router-dom";
import { ArrowUp, LinkedinIcon, MailIcon, MoonIcon } from "./Icons";

export default function Footer() {
  const { pathname } = useLocation();
  const isHome = pathname === "/";

  const scrollTop = () => {
    window.scrollTo({ top: 0, behavior: "smooth" });
  };

  return (
    <footer className="relative border-t border-[#F5D5E0]/12 bg-[#0B0410]">
      <div className="mx-auto max-w-6xl px-5 py-14 sm:px-8">
        <div className="grid gap-10 md:grid-cols-12 md:items-end">
          <div className="md:col-span-6">
            <Link
              to="/"
              className="focus-ring inline-flex items-center gap-2.5 rounded-full"
            >
              <span className="flex h-8 w-8 items-center justify-center rounded-full border border-[#F0B9CC]/30 bg-[#F0B9CC]/10 text-[#F0B9CC]">
                <MoonIcon className="h-3.5 w-3.5" />
              </span>
              <span className="font-display text-2xl font-semibold text-[#F9EDF1]">
                Aditi Gunapal
              </span>
            </Link>
            <p className="mt-4 max-w-sm text-sm leading-6 text-[#9B8094]">
              Information Science Engineering graduate in Bangalore crafting clean,
              human-centered web, mobile, and UI/UX experiences.
            </p>
          </div>

          <div className="flex flex-wrap gap-x-6 gap-y-3 text-sm text-[#C9AFC0] md:col-span-4 md:justify-end">
            {["about", "skills", "projects", "contact"].map((id) =>
              isHome ? (
                <a
                  key={id}
                  href={`#${id}`}
                  className="focus-ring capitalize transition-colors hover:text-[#F0B9CC]"
                >
                  {id}
                </a>
              ) : (
                <Link
                  key={id}
                  to={`/#${id}`}
                  className="focus-ring capitalize transition-colors hover:text-[#F0B9CC]"
                >
                  {id}
                </Link>
              )
            )}
            <Link
              to="/beyond-code"
              className="focus-ring transition-colors hover:text-[#F0B9CC]"
            >
              Beyond Code
            </Link>
          </div>

          <div className="flex items-center gap-3 md:col-span-2 md:justify-end">
            <a
              href="mailto:aditi.gunapal@gmail.com"
              aria-label="Email Aditi"
              className="focus-ring flex h-10 w-10 items-center justify-center rounded-full border border-[#F5D5E0]/15 text-[#C9AFC0] transition-all hover:border-[#F0B9CC]/60 hover:bg-[#F0B9CC]/10 hover:text-[#F9EDF1]"
            >
              <MailIcon className="h-4 w-4" />
            </a>
            <a
              href="https://www.linkedin.com/in/aditi-gunapal"
              target="_blank"
              rel="noopener noreferrer"
              aria-label="LinkedIn"
              className="focus-ring flex h-10 w-10 items-center justify-center rounded-full border border-[#F5D5E0]/15 text-[#C9AFC0] transition-all hover:border-[#F0B9CC]/60 hover:bg-[#F0B9CC]/10 hover:text-[#F9EDF1]"
            >
              <LinkedinIcon className="h-4 w-4" />
            </a>
          </div>
        </div>

        <div className="mt-12 flex flex-col items-start justify-between gap-4 border-t border-[#F5D5E0]/10 pt-6 text-xs text-[#9B8094] sm:flex-row sm:items-center">
          <p className="font-mono tracking-wide">
            © {new Date().getFullYear()} Aditi Gunapal · Crafted with React &amp; Tailwind CSS
          </p>

          <button
            type="button"
            onClick={scrollTop}
            className="focus-ring group inline-flex items-center gap-2 rounded-full border border-[#F5D5E0]/15 px-4 py-1.5 font-mono text-[11px] uppercase tracking-[0.14em] text-[#C9AFC0] transition-all hover:border-[#F0B9CC]/50 hover:text-[#F9EDF1]"
          >
            Back to top
            <ArrowUp className="h-3.5 w-3.5 transition-transform duration-300 group-hover:-translate-y-0.5" />
          </button>
        </div>
      </div>
    </footer>
  );
}
