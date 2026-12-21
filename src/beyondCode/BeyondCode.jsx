import { Link } from "react-router-dom";
import { BEYOND_SECTIONS } from "../data/beyondCode";
import { ArrowLeft, ArrowUpRight } from "../components/Icons";

export default function BeyondCode() {
  return (
    <div className="relative min-h-screen overflow-hidden bg-[#ecdfab] text-[#09201b]">
      {/* Warm ambient washes */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute left-10 top-16 h-72 w-72 rounded-full bg-[#f9b122]/25 blur-3xl"
      />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute bottom-10 right-16 h-80 w-80 rounded-full bg-[#eb5c37]/20 blur-3xl"
      />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute left-1/2 top-1/2 h-[520px] w-[520px] -translate-x-1/2 -translate-y-1/2 rounded-full bg-[#1b7754]/12 blur-3xl"
      />

      {/* Top return nav */}
      <div className="relative z-20 mx-auto flex max-w-7xl items-center justify-between px-6 py-7">
        <Link
          to="/"
          className="focus-ring group inline-flex items-center gap-2 rounded-full border border-[#09201b]/20 bg-[#ecdfab]/80 px-4 py-2 font-mono text-[11px] uppercase tracking-[0.14em] text-[#09201b] backdrop-blur-md transition-colors hover:bg-[#09201b] hover:text-[#ecdfab]"
        >
          <ArrowLeft className="h-3.5 w-3.5 transition-transform group-hover:-translate-x-0.5" />
          Back to Portfolio
        </Link>
        <span className="hidden font-mono text-[11px] uppercase tracking-[0.18em] text-[#1b7754] sm:inline">
          Personal Archive · 07 Rooms
        </span>
      </div>

      {/* Desktop floating constellation (xl+) / clean responsive grid below xl */}
      <div className="relative mx-auto flex min-h-[calc(100vh-92px)] max-w-7xl flex-col items-center justify-center px-6 pb-20 pt-8 xl:min-h-[780px] xl:py-0">
        {/* Centerpiece editorial header */}
        <div className="relative z-10 mx-auto max-w-xl text-center xl:max-w-[440px]">
          <p className="font-mono text-xs uppercase tracking-[0.28em] text-[#1b7754]">
            Beyond The Code
          </p>

          <h1 className="mt-5 font-display text-5xl font-bold leading-[0.98] text-[#09201b] sm:text-6xl xl:text-7xl">
            The human
            <br />
            <span className="italic font-medium text-[#1b7754]">behind the screen</span>
          </h1>

          <p className="mx-auto mt-6 max-w-md text-base leading-7 text-[#1b7754] sm:text-lg">
            A playful collection of stories, aesthetics, music, creativity, and
            the little rituals that inspire me outside of technology.
          </p>
        </div>

        {/* Cards: responsive grid on mobile/tablet/laptop, scattered constellation on xl+ */}
        <div className="mt-12 grid w-full max-w-4xl gap-4 sm:grid-cols-2 lg:grid-cols-3 xl:pointer-events-none xl:absolute xl:inset-0 xl:mt-0 xl:block xl:max-w-none">
          {BEYOND_SECTIONS.map((section) => (
            <Link
              key={section.path}
              to={section.path}
              data-cursor="Open"
              className={`focus-ring group pointer-events-auto flex flex-col justify-between rounded-[26px] border border-white/15 px-6 py-5 shadow-[0_20px_50px_rgba(9,32,27,0.22)] transition-all duration-500 ease-[cubic-bezier(0.22,1,0.36,1)] hover:z-30 hover:-translate-y-2 hover:scale-[1.06] hover:rotate-0 xl:absolute xl:w-[215px] ${section.bg} ${section.text} ${section.desktopPos} ${section.rotateClass}`}
            >
              <div className="flex items-start justify-between gap-2">
                <span className="text-2xl" aria-hidden="true">
                  {section.emoji}
                </span>
                <ArrowUpRight className="h-4 w-4 opacity-60 transition-all duration-300 group-hover:translate-x-0.5 group-hover:-translate-y-0.5 group-hover:opacity-100" />
              </div>
              <h2 className="mt-4 font-display text-2xl font-semibold leading-tight">
                {section.title}
              </h2>
              <p className="mt-1.5 text-xs leading-5 opacity-80 xl:hidden">
                {section.subtitle}
              </p>
            </Link>
          ))}
        </div>
      </div>
    </div>
  );
}
