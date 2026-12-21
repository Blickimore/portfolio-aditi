/**
 * Bespoke CSS/SVG editorial artwork covers for each project card and case study.
 * Automatically scales seamlessly at any aspect ratio with subtle hover motion.
 */
export default function ProjectArtwork({ theme, className = "", large = false }) {
  if (theme === "gym") {
    return (
      <div
        className={`relative overflow-hidden bg-gradient-to-br from-[#19090D] via-[#2D0E18] to-[#0E0514] ${className}`}
      >
        {/* Ambient ember glow */}
        <div className="absolute -right-12 -top-12 h-56 w-56 rounded-full bg-[#FF6B5B]/25 blur-3xl transition-transform duration-700 group-hover:scale-125" />
        <div className="absolute -bottom-16 -left-10 h-52 w-52 rounded-full bg-[#F0B9CC]/15 blur-3xl" />

        {/* Subtle kinetic grid */}
        <div
          aria-hidden="true"
          className="absolute inset-0 opacity-[0.14]"
          style={{
            backgroundImage:
              "linear-gradient(to right, rgba(249,237,241,0.18) 1px, transparent 1px), linear-gradient(to bottom, rgba(249,237,241,0.18) 1px, transparent 1px)",
            backgroundSize: large ? "44px 44px" : "32px 32px",
          }}
        />

        {/* Diagonal energy stripe */}
        <div className="absolute -right-10 top-1/2 h-[2px] w-72 -translate-y-1/2 -rotate-[22deg] bg-gradient-to-r from-transparent via-[#FF7A6B]/80 to-transparent transition-transform duration-700 group-hover:translate-x-4" />

        {/* Foreground editorial composition */}
        <div className="relative flex h-full flex-col justify-between p-6 sm:p-7">
          <div className="flex items-center justify-between">
            <span className="inline-flex items-center gap-1.5 rounded-full border border-[#FF8F80]/30 bg-[#FF6B5B]/15 px-2.5 py-1 font-mono text-[10px] uppercase tracking-[0.16em] text-[#FFD0CA]">
              <span className="h-1.5 w-1.5 animate-pulse-soft rounded-full bg-[#FF7A6B]" />
              Strength · HIIT
            </span>
            <span className="font-mono text-[10px] uppercase tracking-[0.16em] text-[#F9EDF1]/50">
              Fitness Web
            </span>
          </div>

          <div className="my-auto py-3">
            <p
              className={`font-display font-semibold italic leading-[0.92] tracking-tight text-[#F9EDF1] transition-transform duration-700 group-hover:translate-x-1 ${
                large ? "text-5xl sm:text-7xl" : "text-4xl sm:text-[2.75rem]"
              }`}
            >
              Train
              <span className="block not-italic text-[#FF9B8C]">Beyond.</span>
            </p>
          </div>

          {/* Pulse wave + micro pills */}
          <div className="flex items-end justify-between gap-4">
            <svg
              viewBox="0 0 180 28"
              fill="none"
              aria-hidden="true"
              className="h-7 w-36 text-[#FF9B8C]/80 transition-transform duration-700 group-hover:scale-x-105"
            >
              <path
                d="M0 16h34l10-8 12 16 12-22 12 24 10-10h30l8-6 10 12 8-6h32"
                stroke="currentColor"
                strokeWidth="1.8"
                strokeLinecap="round"
                strokeLinejoin="round"
              />
            </svg>
            <div className="flex gap-1.5 font-mono text-[9px] uppercase tracking-[0.12em] text-[#F9EDF1]/65">
              <span className="rounded border border-[#F9EDF1]/15 bg-[#0E0514]/50 px-2 py-1">
                Plans
              </span>
              <span className="rounded border border-[#F9EDF1]/15 bg-[#0E0514]/50 px-2 py-1">
                Schedule
              </span>
            </div>
          </div>
        </div>
      </div>
    );
  }

  if (theme === "vetaid") {
    return (
      <div
        className={`relative overflow-hidden bg-gradient-to-br from-[#0F1B1D] via-[#1B1330] to-[#0E0514] ${className}`}
      >
        <div className="absolute -left-12 -top-12 h-56 w-56 rounded-full bg-[#77D5C4]/18 blur-3xl transition-transform duration-700 group-hover:scale-125" />
        <div className="absolute -bottom-16 -right-10 h-56 w-56 rounded-full bg-[#9F8AE8]/25 blur-3xl" />

        {/* Orbital reticle */}
        <div className="absolute left-1/2 top-1/2 h-44 w-44 -translate-x-1/2 -translate-y-1/2 rounded-full border border-[#8AE0D0]/20 transition-transform duration-700 group-hover:scale-110">
          <div className="absolute inset-5 rounded-full border border-dashed border-[#9F8AE8]/30 animate-slow-spin" />
        </div>

        <div className="relative flex h-full flex-col justify-between p-6 sm:p-7">
          <div className="flex items-center justify-between">
            <span className="inline-flex items-center gap-1.5 rounded-full border border-[#8AE0D0]/30 bg-[#77D5C4]/12 px-2.5 py-1 font-mono text-[10px] uppercase tracking-[0.16em] text-[#BEEFE6]">
              <span className="h-1.5 w-1.5 animate-pulse-soft rounded-full bg-[#77D5C4]" />
              ML Vision Scan
            </span>
            <span className="font-mono text-[10px] uppercase tracking-[0.16em] text-[#F9EDF1]/50">
              Model Ready
            </span>
          </div>

          <div className="relative my-auto flex flex-col items-center py-4 text-center">
            <div className="relative flex h-16 w-16 items-center justify-center rounded-2xl border border-[#8AE0D0]/35 bg-[#0E181B]/70 backdrop-blur-md transition-transform duration-500 group-hover:scale-105">
              {/* Scan corners */}
              <span className="absolute left-1.5 top-1.5 h-2.5 w-2.5 border-l-2 border-t-2 border-[#8AE0D0]" />
              <span className="absolute right-1.5 top-1.5 h-2.5 w-2.5 border-r-2 border-t-2 border-[#8AE0D0]" />
              <span className="absolute bottom-1.5 left-1.5 h-2.5 w-2.5 border-b-2 border-l-2 border-[#8AE0D0]" />
              <span className="absolute bottom-1.5 right-1.5 h-2.5 w-2.5 border-b-2 border-r-2 border-[#8AE0D0]" />
              <span className="font-display text-2xl font-semibold text-[#F9EDF1]">V</span>
            </div>
            <p
              className={`mt-3 font-display font-medium tracking-wide text-[#F9EDF1] ${
                large ? "text-4xl sm:text-5xl" : "text-3xl"
              }`}
            >
              Vet<span className="italic text-[#8AE0D0]">AId</span>
            </p>
          </div>

          <div className="flex items-center justify-between font-mono text-[10px] text-[#C9AFC0]/80">
            <span>Image → Prediction</span>
            <span className="rounded border border-[#F9EDF1]/15 bg-[#0E0514]/50 px-2 py-0.5 text-[#BEEFE6]">
              Python · React
            </span>
          </div>
        </div>
      </div>
    );
  }

  if (theme === "pcos") {
    return (
      <div
        className={`relative overflow-hidden bg-gradient-to-br from-[#231026] via-[#34162F] to-[#13081C] ${className}`}
      >
        <div className="absolute -right-10 -top-10 h-56 w-56 rounded-full bg-[#F0B9CC]/24 blur-3xl transition-transform duration-700 group-hover:scale-125" />
        <div className="absolute -bottom-14 -left-8 h-52 w-52 rounded-full bg-[#C7A6F5]/20 blur-3xl" />

        <div className="relative flex h-full flex-col justify-between p-6 sm:p-7">
          <div className="flex items-center justify-between">
            <span className="inline-flex items-center gap-1.5 rounded-full border border-[#F0B9CC]/30 bg-[#F0B9CC]/12 px-2.5 py-1 font-mono text-[10px] uppercase tracking-[0.16em] text-[#F7D7E3]">
              Gentle Wellness
            </span>
            <span className="font-mono text-[10px] uppercase tracking-[0.16em] text-[#F9EDF1]/50">
              Figma UX
            </span>
          </div>

          {/* Layered mini planner cards */}
          <div className="relative my-auto flex items-center justify-center py-3">
            <div className="absolute h-28 w-44 -translate-x-5 translate-y-2 -rotate-6 rounded-2xl border border-[#F0B9CC]/20 bg-[#F9EDF1]/[0.06] backdrop-blur-md transition-transform duration-700 group-hover:-rotate-12 group-hover:-translate-x-7" />
            <div className="relative w-52 rounded-2xl border border-[#F0B9CC]/35 bg-[#1D0B24]/85 p-4 shadow-2xl backdrop-blur-xl transition-transform duration-700 group-hover:-translate-y-1">
              <div className="mb-3 flex items-center justify-between">
                <span className="font-display text-lg italic text-[#F9EDF1]">Daily Rhythm</span>
                <span className="h-2.5 w-2.5 rounded-full bg-[#F0B9CC]" />
              </div>
              <div className="space-y-2">
                {["Morning Check-in", "Hydration & Walk", "Evening Notes"].map((row, idx) => (
                  <div
                    key={row}
                    className="flex items-center gap-2 rounded-lg bg-[#F9EDF1]/[0.05] px-2.5 py-1.5 text-[11px] text-[#E6CED9]"
                  >
                    <span
                      className={`h-2 w-2 rounded-full ${
                        idx === 0 ? "bg-[#F0B9CC]" : "border border-[#F0B9CC]/60"
                      }`}
                    />
                    {row}
                  </div>
                ))}
              </div>
            </div>
          </div>

          <div className="flex items-center justify-between font-mono text-[10px] text-[#C9AFC0]/80">
            <span>Cycle · Habits · Mood</span>
            <span className="text-[#F0B9CC]">Prototype</span>
          </div>
        </div>
      </div>
    );
  }

  if (theme === "photobooth") {
    return (
      <div
        className={`relative overflow-hidden bg-gradient-to-br from-[#1C0A1E] via-[#2F1133] to-[#0E0514] ${className}`}
      >
        {/* Warm flash & soft lavender bokeh */}
        <div className="absolute -right-10 -top-10 h-56 w-56 rounded-full bg-[#FFE0B5]/22 blur-3xl transition-transform duration-700 group-hover:scale-125" />
        <div className="absolute -bottom-16 -left-12 h-56 w-56 rounded-full bg-[#F0B9CC]/22 blur-3xl" />

        {/* Viewfinder corner marks */}
        <span aria-hidden="true" className="absolute left-5 top-5 h-4 w-4 border-l border-t border-[#F9EDF1]/35" />
        <span aria-hidden="true" className="absolute right-5 top-5 h-4 w-4 border-r border-t border-[#F9EDF1]/35" />
        <span aria-hidden="true" className="absolute bottom-5 left-5 h-4 w-4 border-b border-l border-[#F9EDF1]/35" />
        <span aria-hidden="true" className="absolute bottom-5 right-5 h-4 w-4 border-b border-r border-[#F9EDF1]/35" />

        <div className="relative flex h-full flex-col justify-between p-6 sm:p-7">
          <div className="flex items-center justify-between">
            <span className="inline-flex items-center gap-1.5 rounded-full border border-[#FFE0B5]/35 bg-[#FFE0B5]/12 px-2.5 py-1 font-mono text-[10px] uppercase tracking-[0.16em] text-[#FFE8C8]">
              <span className="h-1.5 w-1.5 animate-pulse-soft rounded-full bg-[#FF9B8C]" />
              REC · 3 · 2 · 1
            </span>
            <span className="font-mono text-[10px] uppercase tracking-[0.16em] text-[#F9EDF1]/55">
              Strip Studio
            </span>
          </div>

          {/* Tilted polaroid photo strip composition */}
          <div className="relative my-auto flex items-center justify-center py-2">
            {/* Back strip */}
            <div className="absolute h-36 w-20 -translate-x-10 translate-y-2 -rotate-12 rounded-[6px] border border-[#F9EDF1]/20 bg-[#F9EDF1]/12 p-1.5 backdrop-blur-sm transition-transform duration-700 group-hover:-rotate-[16deg] group-hover:-translate-x-12">
              <div className="h-full w-full rounded-[3px] bg-gradient-to-b from-[#9F8AE8]/35 to-[#F0B9CC]/25" />
            </div>

            {/* Primary photo strip */}
            <div className="relative z-10 flex w-[112px] rotate-6 flex-col gap-1.5 rounded-[8px] bg-[#F9EDF1] p-2 pb-5 shadow-[0_22px_50px_rgba(0,0,0,0.55)] transition-transform duration-700 group-hover:rotate-3 group-hover:-translate-y-1">
              <div className="h-11 w-full rounded-[3px] bg-gradient-to-br from-[#F0B9CC] via-[#B477A8] to-[#3B184A]" />
              <div className="h-11 w-full rounded-[3px] bg-gradient-to-br from-[#FFE0B5] via-[#E58E8C] to-[#581E3B]" />
              <div className="h-11 w-full rounded-[3px] bg-gradient-to-br from-[#9F8AE8] via-[#6B4A8E] to-[#1D0B2B]" />
              <div className="flex items-center justify-between pt-0.5 font-mono text-[7px] uppercase tracking-[0.18em] text-[#3B184A]/70">
                <span>Snap</span>
                <span>04·26</span>
              </div>
            </div>

            {/* Shutter ring badge */}
            <div className="absolute bottom-2 right-[18%] z-20 flex h-11 w-11 items-center justify-center rounded-full border-2 border-[#F9EDF1]/70 bg-[#0E0514]/65 backdrop-blur-md transition-transform duration-500 group-hover:scale-110">
              <span className="h-6 w-6 rounded-full bg-[#F9EDF1] transition-transform duration-300 group-hover:scale-90" />
            </div>
          </div>

          <div className="flex items-center justify-between font-mono text-[10px] text-[#E6CED9]/80">
            <span>Filters · Countdown</span>
            <span className="rounded border border-[#FFE0B5]/25 bg-[#0E0514]/50 px-2 py-0.5 text-[#FFE8C8]">
              Web App
            </span>
          </div>
        </div>
      </div>
    );
  }

  // Cosmetic Website
  return (
    <div
      className={`relative overflow-hidden bg-gradient-to-br from-[#23141A] via-[#3A1D2C] to-[#120714] ${className}`}
    >
      <div className="absolute -left-8 bottom-0 h-56 w-56 rounded-full bg-[#E8B8A8]/22 blur-3xl transition-transform duration-700 group-hover:scale-125" />
      <div className="absolute right-0 top-0 h-48 w-48 rounded-full bg-[#F0B9CC]/20 blur-3xl" />

      <div className="relative flex h-full flex-col justify-between p-6 sm:p-7">
        <div className="flex items-center justify-between">
          <span className="inline-flex items-center gap-1.5 rounded-full border border-[#F0D0C4]/30 bg-[#E8B8A8]/12 px-2.5 py-1 font-mono text-[10px] uppercase tracking-[0.16em] text-[#F5DED5]">
            Editorial Beauty
          </span>
          <span className="font-mono text-[10px] uppercase tracking-[0.16em] text-[#F9EDF1]/50">
            E-Commerce
          </span>
        </div>

        {/* Arch silhouette frame */}
        <div className="relative my-auto flex items-center justify-center py-2">
          <div className="relative flex h-36 w-32 flex-col items-center justify-end overflow-hidden rounded-t-full border border-[#F5DED5]/30 bg-gradient-to-b from-[#F5DED5]/16 via-[#C98FA6]/12 to-transparent pb-4 transition-transform duration-700 group-hover:scale-105">
            <div className="absolute top-5 h-10 w-10 rounded-full border border-[#F5DED5]/30 bg-[#F5DED5]/10" />
            <span className="font-display text-2xl italic tracking-wide text-[#F9EDF1]">
              Atelier
            </span>
            <span className="font-mono text-[8px] uppercase tracking-[0.26em] text-[#F5DED5]/75">
              Skin &amp; Glow
            </span>
          </div>
          <div className="absolute bottom-3 right-1/4 h-20 w-14 translate-x-10 rounded-t-full border border-[#F0B9CC]/25 bg-[#F0B9CC]/10 backdrop-blur-sm transition-transform duration-700 group-hover:translate-x-12" />
        </div>

        <div className="flex items-center justify-between font-mono text-[10px] text-[#E6CED9]/75">
          <span>Curated Storefront</span>
          <span className="rounded border border-[#F5DED5]/20 bg-[#0E0514]/45 px-2 py-0.5 text-[#F5DED5]">
            React · Tailwind
          </span>
        </div>
      </div>
    </div>
  );
}
