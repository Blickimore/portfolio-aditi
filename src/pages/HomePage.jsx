import { useState } from "react";
import profilePic from "../assets/Aditi_pfp.jpeg";
import { PROJECT_CATEGORIES, PROJECTS } from "../data/projects";
import { MARQUEE_ITEMS, SKILL_GROUPS } from "../data/skills";
import { usePointerGlow } from "../hooks/usePointerGlow";
import MagneticButton from "../components/MagneticButton";
import ProjectCard from "../components/ProjectCard";
import Reveal from "../components/Reveal";
import {
  ArrowRight,
  ArrowUpRight,
  CheckIcon,
  CopyIcon,
  LinkedinIcon,
  MailIcon,
  MapPinIcon,
  SparkleIcon,
} from "../components/Icons";

const EMAIL = "aditi.gunapal@gmail.com";

export default function HomePage() {
  const [activeCategory, setActiveCategory] = useState("All");
  const [copied, setCopied] = useState(false);
  const [formState, setFormState] = useState({ name: "", email: "", message: "" });
  const [formError, setFormError] = useState("");
  const [submitted, setSubmitted] = useState(false);
  const handleCardGlow = usePointerGlow();

  const filteredProjects =
    activeCategory === "All"
      ? PROJECTS
      : PROJECTS.filter((project) => project.category === activeCategory);

  const handleCopyEmail = async () => {
    try {
      await navigator.clipboard.writeText(EMAIL);
      setCopied(true);
      window.setTimeout(() => setCopied(false), 2600);
    } catch {
      window.location.href = `mailto:${EMAIL}`;
    }
  };

  const handleFormSubmit = (event) => {
    event.preventDefault();
    const trimmedName = formState.name.trim();
    const trimmedEmail = formState.email.trim();
    const trimmedMsg = formState.message.trim();

    if (!trimmedName || !trimmedEmail || !trimmedMsg) {
      setFormError("Please fill out your name, email, and message.");
      return;
    }
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(trimmedEmail)) {
      setFormError("Please enter a valid email address.");
      return;
    }

    setFormError("");
    setSubmitted(true);
  };

  const handleMailtoFallback = () => {
    const subject = encodeURIComponent(`Portfolio inquiry from ${formState.name.trim() || "visitor"}`);
    const body = encodeURIComponent(
      `${formState.message.trim()}\n\n— ${formState.name.trim()} (${formState.email.trim()})`
    );
    window.location.href = `mailto:${EMAIL}?subject=${subject}&body=${body}`;
  };

  return (
    <main id="main-content" className="relative overflow-x-clip">
      {/* Ambient background moonlight auras */}
      <div aria-hidden="true" className="pointer-events-none fixed inset-0 -z-10 overflow-hidden">
        <div className="animate-orb absolute -left-32 -top-24 h-[520px] w-[520px] rounded-full bg-[#642270]/28 blur-[120px]" />
        <div className="animate-orb-delayed absolute -right-40 top-[18%] h-[480px] w-[480px] rounded-full bg-[#4B3A8A]/22 blur-[130px]" />
        <div className="absolute bottom-[-120px] left-[28%] h-[460px] w-[460px] rounded-full bg-[#8D3766]/18 blur-[130px]" />
      </div>

      {/* ================= HERO SECTION ================= */}
      <section className="relative mx-auto max-w-6xl px-5 pb-20 pt-32 sm:px-8 md:pb-28 md:pt-40">
        <div className="grid items-center gap-14 lg:grid-cols-12 lg:gap-12">
          {/* Copy column */}
          <div className="lg:col-span-7">
            <div
              style={{ animationDelay: "60ms" }}
              className="animate-hero-fade mb-7 inline-flex items-center gap-2.5 rounded-full border border-[#F5D5E0]/16 bg-[#F9EDF1]/[0.04] px-4 py-1.5 backdrop-blur-md"
            >
              <span className="h-2 w-2 animate-pulse-soft rounded-full bg-[#8AE0D0]" />
              <span className="font-mono text-[11px] uppercase tracking-[0.15em] text-[#E6CED9]">
                Open to Opportunities · Bangalore
              </span>
            </div>

            <h1 className="font-display text-[clamp(3.15rem,7.2vw,5.75rem)] font-medium leading-[0.98] tracking-[-0.02em] text-[#F9EDF1]">
              <span className="block overflow-hidden">
                <span
                  style={{ animationDelay: "140ms" }}
                  className="animate-hero-line block"
                >
                  Hi, I&apos;m <span className="italic text-[#F0B9CC]">Aditi</span>
                </span>
              </span>
              <span className="block overflow-hidden">
                <span
                  style={{ animationDelay: "260ms" }}
                  className="animate-hero-line block"
                >
                  Gunapal.
                </span>
              </span>
            </h1>

            <p
              style={{ animationDelay: "380ms" }}
              className="animate-hero-fade mt-7 max-w-xl text-base leading-8 text-[#C9AFC0] sm:text-lg"
            >
              Information Science Engineering graduate building{" "}
              <span className="text-[#F9EDF1]">full-stack applications</span>,{" "}
              <span className="text-[#F9EDF1]">responsive frontends</span>, and{" "}
              <span className="text-[#F9EDF1]">thoughtful UI/UX experiences</span>{" "}
              for real-world problems.
            </p>

            <div
              style={{ animationDelay: "480ms" }}
              className="animate-hero-fade mt-10 flex flex-wrap items-center gap-4"
            >
              <MagneticButton href="#projects" variant="primary" data-cursor="Explore">
                View Selected Work
                <ArrowRight className="h-4 w-4 transition-transform duration-300 group-hover:translate-x-0.5" />
              </MagneticButton>

              <MagneticButton href="#contact" variant="secondary">
                Let&apos;s Connect
              </MagneticButton>
            </div>

            {/* Subtle meta strip */}
            <div
              style={{ animationDelay: "580ms" }}
              className="animate-hero-fade mt-12 flex flex-wrap items-center gap-x-8 gap-y-3 border-t border-[#F5D5E0]/12 pt-6 font-mono text-[11px] uppercase tracking-[0.14em] text-[#9B8094]"
            >
              <span className="inline-flex items-center gap-2">
                <MapPinIcon className="h-3.5 w-3.5 text-[#F0B9CC]" />
                Bangalore, Karnataka
              </span>
              <span>B.E. Information Science</span>
              <span>{PROJECTS.length} Featured Projects</span>
            </div>
          </div>

          {/* Portrait column */}
          <div className="relative flex justify-center lg:col-span-5 lg:justify-end">
            <div
              style={{ animationDelay: "280ms" }}
              className="animate-hero-fade relative w-full max-w-[360px]"
            >
              {/* Delicate orbiting hairline ring */}
              <div
                aria-hidden="true"
                className="pointer-events-none absolute -inset-4 rounded-[42px] border border-dashed border-[#F0B9CC]/22"
              />
              <div
                aria-hidden="true"
                className="pointer-events-none absolute -right-6 -top-6 h-28 w-28 rounded-full bg-[#F0B9CC]/20 blur-2xl"
              />

              {/* Portrait Frame */}
              <div className="group relative aspect-[4/5] overflow-hidden rounded-[32px] border border-[#F5D5E0]/20 bg-[#1B0A28] p-2 shadow-[0_32px_90px_rgba(0,0,0,0.6)]">
                <div className="relative h-full w-full overflow-hidden rounded-[26px]">
                  <img
                    src={profilePic}
                    alt="Portrait of Aditi Gunapal"
                    className="h-full w-full object-cover object-[50%_22%] transition-transform duration-700 ease-[cubic-bezier(0.22,1,0.36,1)] group-hover:scale-105"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-[#0E0514]/75 via-transparent to-transparent" />

                  {/* Bottom editorial caption */}
                  <div className="absolute inset-x-4 bottom-4 flex items-center justify-between rounded-2xl border border-[#F5D5E0]/18 bg-[#0E0514]/65 px-4 py-3 backdrop-blur-md">
                    <div>
                      <p className="font-display text-lg font-medium leading-none text-[#F9EDF1]">
                        Aditi Gunapal
                      </p>
                      <p className="mt-1 font-mono text-[10px] uppercase tracking-[0.14em] text-[#C9AFC0]">
                        Developer · Designer
                      </p>
                    </div>
                    <SparkleIcon className="h-4 w-4 text-[#F0B9CC]" />
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* ================= EDITORIAL MARQUEE ================= */}
      <div
        aria-hidden="true"
        className="marquee-wrap relative overflow-hidden border-y border-[#F5D5E0]/10 bg-[#F9EDF1]/[0.02] py-4"
      >
        <div className="animate-marquee flex w-max items-center gap-10 whitespace-nowrap">
          {[...MARQUEE_ITEMS, ...MARQUEE_ITEMS].map((item, idx) => (
            <span
              key={`${item}-${idx}`}
              className="inline-flex items-center gap-10 font-mono text-xs uppercase tracking-[0.22em] text-[#C9AFC0]/80"
            >
              {item}
              <SparkleIcon className="h-2.5 w-2.5 text-[#F0B9CC]/70" />
            </span>
          ))}
        </div>
      </div>

      {/* ================= ABOUT SECTION ================= */}
      <section
        id="about"
        aria-labelledby="about-heading"
        className="mx-auto max-w-6xl px-5 py-24 sm:px-8 md:py-32"
      >
        <div className="grid gap-12 lg:grid-cols-12 lg:gap-16">
          <Reveal className="lg:col-span-4">
            <p className="font-mono text-xs uppercase tracking-[0.2em] text-[#F0B9CC]">
              01 · About Me
            </p>
            <h2
              id="about-heading"
              className="mt-4 font-display text-4xl font-medium leading-[1.08] text-[#F9EDF1] sm:text-5xl"
            >
              Where logic meets <span className="italic text-[#F0B9CC]">visual calm.</span>
            </h2>
          </Reveal>

          <Reveal delay={120} className="lg:col-span-8">
            <div className="space-y-6 text-base leading-8 text-[#C9AFC0] sm:text-lg">
              <p>
                I am an Information Science Engineering graduate based in Bangalore.
                I enjoy creating clean, intuitive user interfaces while building solid
                backend fundamentals that turn ideas into dependable products.
              </p>
              <p>
                My work spans <span className="text-[#F9EDF1]">machine-learning screening tools</span>,{" "}
                <span className="text-[#F9EDF1]">responsive React storefronts</span>,{" "}
                <span className="text-[#F9EDF1]">modern fitness web experiences</span>,{" "}
                <span className="text-[#F9EDF1]">interactive photobooth apps</span>, and{" "}
                <span className="text-[#F9EDF1]">empathetic UX prototypes</span>—always balancing
                clarity, accessibility, and subtle craft.
              </p>
            </div>

            {/* Highlight stats */}
            <div className="mt-12 grid grid-cols-2 gap-4 sm:grid-cols-4">
              {[
                { label: "Qualification", value: "B.E. Graduate" },
                { label: "Based In", value: "Bangalore" },
                { label: "Selected Work", value: `${String(PROJECTS.length).padStart(2, "0")} Projects` },
                { label: "Core Focus", value: "Full-Stack & UX" },
              ].map((stat) => (
                <div
                  key={stat.label}
                  className="flex flex-col justify-between rounded-2xl border border-[#F5D5E0]/12 bg-[#F9EDF1]/[0.03] px-4 py-5"
                >
                  <p className="font-display text-2xl font-semibold leading-tight text-[#F9EDF1] lining-nums tabular-nums">
                    {stat.value}
                  </p>
                  <p className="mt-2 font-mono text-[10px] uppercase tracking-[0.14em] text-[#9B8094]">
                    {stat.label}
                  </p>
                </div>
              ))}
            </div>
          </Reveal>
        </div>
      </section>

      {/* ================= SKILLS SECTION ================= */}
      <section
        id="skills"
        aria-labelledby="skills-heading"
        className="border-t border-[#F5D5E0]/10 bg-[#12061B]/45"
      >
        <div className="mx-auto max-w-6xl px-5 py-24 sm:px-8 md:py-32">
          <Reveal className="mb-14 flex flex-col justify-between gap-6 md:flex-row md:items-end">
            <div>
              <p className="font-mono text-xs uppercase tracking-[0.2em] text-[#F0B9CC]">
                02 · Capabilities
              </p>
              <h2
                id="skills-heading"
                className="mt-4 font-display text-4xl font-medium leading-[1.08] text-[#F9EDF1] sm:text-5xl"
              >
                Tools &amp; <span className="italic text-[#F0B9CC]">technologies</span>
              </h2>
            </div>
            <p className="max-w-md text-sm leading-6 text-[#C9AFC0]">
              A focused toolkit spanning core programming languages, modern frontend
              craft, backend services, and UI/UX design.
            </p>
          </Reveal>

          <div className="grid gap-5 md:grid-cols-2">
            {SKILL_GROUPS.map((group, idx) => (
              <Reveal key={group.id} delay={idx * 90}>
                <div
                  onPointerMove={handleCardGlow}
                  className={`spotlight-card h-full rounded-[26px] border border-[#F5D5E0]/12 bg-gradient-to-br ${group.accent} p-7 backdrop-blur-xl transition-colors duration-300 hover:border-[#F0B9CC]/32`}
                >
                  <div className="flex items-start justify-between gap-4">
                    <div>
                      <span className="font-mono text-xs text-[#9B8094]">{group.index}</span>
                      <h3 className="mt-2 font-display text-3xl font-medium text-[#F9EDF1]">
                        {group.title}
                      </h3>
                    </div>
                    <span className="rounded-full border border-[#F5D5E0]/12 px-2.5 py-1 font-mono text-[10px] text-[#C9AFC0]">
                      {group.skills.length} tools
                    </span>
                  </div>

                  <p className="mt-3 text-sm leading-6 text-[#C9AFC0]">{group.caption}</p>

                  <div className="mt-6 flex flex-wrap gap-2.5">
                    {group.skills.map((skill) => (
                      <span
                        key={skill}
                        className="rounded-full border border-[#F5D5E0]/16 bg-[#0E0514]/55 px-4 py-2 text-sm font-medium text-[#F9EDF1] transition-all duration-300 hover:-translate-y-0.5 hover:border-[#F0B9CC]/60 hover:bg-[#F0B9CC]/12"
                      >
                        {skill}
                      </span>
                    ))}
                  </div>
                </div>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      {/* ================= PROJECTS SECTION ================= */}
      <section
        id="projects"
        aria-labelledby="projects-heading"
        className="mx-auto max-w-6xl border-t border-[#F5D5E0]/10 px-5 py-24 sm:px-8 md:py-32"
      >
        <Reveal className="mb-12 flex flex-col justify-between gap-8 lg:flex-row lg:items-end">
          <div>
            <p className="font-mono text-xs uppercase tracking-[0.2em] text-[#F0B9CC]">
              03 · Selected Work
            </p>
            <h2
              id="projects-heading"
              className="mt-4 font-display text-4xl font-medium leading-[1.08] text-[#F9EDF1] sm:text-5xl"
            >
              Featured <span className="italic text-[#F0B9CC]">projects</span>
            </h2>
          </div>

          {/* Interactive Category Filter */}
          <div
            role="tablist"
            aria-label="Filter projects by category"
            className="flex flex-wrap gap-2"
          >
            {PROJECT_CATEGORIES.map((category) => {
              const active = activeCategory === category;
              return (
                <button
                  key={category}
                  type="button"
                  role="tab"
                  aria-selected={active}
                  onClick={() => setActiveCategory(category)}
                  className={`focus-ring rounded-full px-4 py-2 font-mono text-[11px] uppercase tracking-[0.13em] transition-all duration-300 ${
                    active
                      ? "bg-[#F9EDF1] text-[#160620] shadow-[0_8px_28px_rgba(249,237,241,0.16)]"
                      : "border border-[#F5D5E0]/16 bg-[#F9EDF1]/[0.03] text-[#C9AFC0] hover:border-[#F0B9CC]/45 hover:text-[#F9EDF1]"
                  }`}
                >
                  {category}
                </button>
              );
            })}
          </div>
        </Reveal>

        <div className="grid gap-6 md:grid-cols-2">
          {filteredProjects.map((project, idx) => {
            const isOddLast =
              filteredProjects.length % 2 === 1 &&
              idx === filteredProjects.length - 1;
            return (
              <Reveal
                key={project.slug}
                delay={idx * 80}
                className={`h-full ${isOddLast ? "md:col-span-2" : ""}`}
              >
                <ProjectCard project={project} featured={isOddLast} />
              </Reveal>
            );
          })}
        </div>
      </section>

      {/* ================= EDUCATION SECTION ================= */}
      <section
        aria-labelledby="education-heading"
        className="border-t border-[#F5D5E0]/10 bg-[#12061B]/38"
      >
        <div className="mx-auto max-w-6xl px-5 py-24 sm:px-8 md:py-28">
          <div className="grid gap-10 lg:grid-cols-12 lg:items-center">
            <Reveal className="lg:col-span-4">
              <p className="font-mono text-xs uppercase tracking-[0.2em] text-[#F0B9CC]">
                04 · Education
              </p>
              <h2
                id="education-heading"
                className="mt-4 font-display text-4xl font-medium leading-[1.08] text-[#F9EDF1] sm:text-5xl"
              >
                Academic <span className="italic text-[#F0B9CC]">foundation</span>
              </h2>
            </Reveal>

            <Reveal delay={100} className="lg:col-span-8">
              <div
                onPointerMove={handleCardGlow}
                className="spotlight-card rounded-[28px] border border-[#F5D5E0]/14 bg-[#160820]/70 p-8 backdrop-blur-xl sm:p-10"
              >
                <div className="flex flex-wrap items-center justify-between gap-4">
                  <span className="rounded-full border border-[#F0B9CC]/30 bg-[#F0B9CC]/10 px-3.5 py-1 font-mono text-[11px] uppercase tracking-[0.14em] text-[#F0B9CC]">
                    Graduated
                  </span>
                  <span className="inline-flex items-center gap-1.5 font-mono text-xs text-[#9B8094]">
                    <MapPinIcon className="h-3.5 w-3.5 text-[#F0B9CC]" />
                    Bangalore, Karnataka
                  </span>
                </div>

                <h3 className="mt-6 font-display text-3xl font-semibold text-[#F9EDF1] sm:text-4xl">
                  Bachelor of Engineering — Information Science
                </h3>

                <p className="mt-2 font-mono text-xs uppercase tracking-[0.14em] text-[#F0B9CC]">
                  AMC Engineering College
                </p>

                <p className="mt-4 max-w-2xl text-sm leading-7 text-[#C9AFC0] sm:text-base">
                  Focused on full-stack web engineering, software design principles,
                  database systems, machine-learning applications, and human-centered
                  interface design.
                </p>
              </div>
            </Reveal>
          </div>
        </div>
      </section>

      {/* ================= CONTACT SECTION ================= */}
      <section
        id="contact"
        aria-labelledby="contact-heading"
        className="mx-auto max-w-6xl border-t border-[#F5D5E0]/10 px-5 py-24 sm:px-8 md:py-32"
      >
        <div className="grid gap-12 lg:grid-cols-12 lg:gap-14">
          {/* Left column */}
          <Reveal className="lg:col-span-5">
            <p className="font-mono text-xs uppercase tracking-[0.2em] text-[#F0B9CC]">
              05 · Contact
            </p>
            <h2
              id="contact-heading"
              className="mt-4 font-display text-5xl font-medium leading-[1.02] text-[#F9EDF1] sm:text-6xl"
            >
              Let&apos;s build something <span className="italic text-[#F0B9CC]">thoughtful.</span>
            </h2>
            <p className="mt-6 text-base leading-8 text-[#C9AFC0]">
              I&apos;m open to software developer roles, UI/UX opportunities, collaborations,
              and conversations about web development, UI/UX, or creative projects.
            </p>

            {/* Quick contact channels */}
            <div className="mt-9 space-y-3.5">
              <div className="flex items-center justify-between gap-3 rounded-2xl border border-[#F5D5E0]/14 bg-[#160820]/65 px-5 py-4 backdrop-blur-xl">
                <a
                  href={`mailto:${EMAIL}`}
                  className="focus-ring flex min-w-0 items-center gap-3.5 rounded-lg text-[#F9EDF1] transition-colors hover:text-[#F0B9CC]"
                >
                  <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-full bg-[#F0B9CC]/12 text-[#F0B9CC]">
                    <MailIcon className="h-4 w-4" />
                  </span>
                  <span className="min-w-0">
                    <span className="block font-mono text-[10px] uppercase tracking-[0.14em] text-[#9B8094]">
                      Email
                    </span>
                    <span className="block truncate text-sm font-medium">{EMAIL}</span>
                  </span>
                </a>
                <button
                  type="button"
                  onClick={handleCopyEmail}
                  aria-label="Copy email address"
                  className="focus-ring inline-flex shrink-0 items-center gap-1.5 rounded-full border border-[#F5D5E0]/16 px-3 py-1.5 font-mono text-[10px] uppercase tracking-[0.12em] text-[#E6CED9] transition-colors hover:border-[#F0B9CC]/60 hover:bg-[#F0B9CC]/10"
                >
                  {copied ? (
                    <>
                      <CheckIcon className="h-3.5 w-3.5 text-[#8AE0D0]" />
                      Copied
                    </>
                  ) : (
                    <>
                      <CopyIcon className="h-3.5 w-3.5" />
                      Copy
                    </>
                  )}
                </button>
              </div>

              <a
                href="https://www.linkedin.com/in/aditi-gunapal"
                target="_blank"
                rel="noopener noreferrer"
                className="focus-ring group flex items-center justify-between rounded-2xl border border-[#F5D5E0]/14 bg-[#160820]/65 px-5 py-4 backdrop-blur-xl transition-colors hover:border-[#F0B9CC]/40"
              >
                <span className="flex items-center gap-3.5">
                  <span className="flex h-10 w-10 items-center justify-center rounded-full bg-[#9F8AE8]/14 text-[#DDD4FF]">
                    <LinkedinIcon className="h-4 w-4" />
                  </span>
                  <span>
                    <span className="block font-mono text-[10px] uppercase tracking-[0.14em] text-[#9B8094]">
                      LinkedIn
                    </span>
                    <span className="block text-sm font-medium text-[#F9EDF1]">
                      linkedin.com/in/aditi-gunapal
                    </span>
                  </span>
                </span>
                <ArrowUpRight className="h-4 w-4 text-[#9B8094] transition-transform duration-300 group-hover:translate-x-0.5 group-hover:-translate-y-0.5 group-hover:text-[#F0B9CC]" />
              </a>
            </div>
          </Reveal>

          {/* Right column: interactive inquiry form */}
          <Reveal delay={120} className="lg:col-span-7">
            <div className="rounded-[28px] border border-[#F5D5E0]/14 bg-[#160820]/70 p-7 backdrop-blur-xl sm:p-9">
              {submitted ? (
                <div className="flex min-h-[340px] flex-col items-center justify-center text-center">
                  <span className="flex h-14 w-14 items-center justify-center rounded-full border border-[#8AE0D0]/35 bg-[#77D5C4]/12 text-[#8AE0D0]">
                    <CheckIcon className="h-6 w-6" />
                  </span>
                  <h3 className="mt-6 font-display text-3xl font-medium text-[#F9EDF1]">
                    Message prepared, {formState.name}.
                  </h3>
                  <p className="mt-3 max-w-md text-sm leading-7 text-[#C9AFC0]">
                    Click below to open your email client with this message ready to
                    send to <span className="text-[#F9EDF1]">{EMAIL}</span>.
                  </p>
                  <div className="mt-8 flex flex-wrap justify-center gap-3">
                    <MagneticButton variant="primary" onClick={handleMailtoFallback}>
                      Open in Mail App
                      <ArrowUpRight className="h-4 w-4" />
                    </MagneticButton>
                    <MagneticButton
                      variant="secondary"
                      onClick={() => {
                        setSubmitted(false);
                        setFormState({ name: "", email: "", message: "" });
                      }}
                    >
                      Write Another
                    </MagneticButton>
                  </div>
                </div>
              ) : (
                <form onSubmit={handleFormSubmit} noValidate className="space-y-5">
                  <div>
                    <h3 className="font-display text-3xl font-medium text-[#F9EDF1]">
                      Send a note
                    </h3>
                    <p className="mt-1 text-sm text-[#9B8094]">
                      Share a role, project idea, or just say hello.
                    </p>
                  </div>

                  <div className="grid gap-5 sm:grid-cols-2">
                    <div>
                      <label
                        htmlFor="contact-name"
                        className="mb-2 block font-mono text-[11px] uppercase tracking-[0.14em] text-[#C9AFC0]"
                      >
                        Name
                      </label>
                      <input
                        id="contact-name"
                        type="text"
                        placeholder="Your name"
                        value={formState.name}
                        onChange={(e) =>
                          setFormState((prev) => ({ ...prev, name: e.target.value }))
                        }
                        className="focus-ring w-full rounded-2xl border border-[#F5D5E0]/15 bg-[#0E0514]/65 px-4 py-3.5 text-sm text-[#F9EDF1] placeholder:text-[#7F6779] transition-colors focus:border-[#F0B9CC]/60"
                      />
                    </div>

                    <div>
                      <label
                        htmlFor="contact-email"
                        className="mb-2 block font-mono text-[11px] uppercase tracking-[0.14em] text-[#C9AFC0]"
                      >
                        Email
                      </label>
                      <input
                        id="contact-email"
                        type="email"
                        placeholder="you@example.com"
                        value={formState.email}
                        onChange={(e) =>
                          setFormState((prev) => ({ ...prev, email: e.target.value }))
                        }
                        className="focus-ring w-full rounded-2xl border border-[#F5D5E0]/15 bg-[#0E0514]/65 px-4 py-3.5 text-sm text-[#F9EDF1] placeholder:text-[#7F6779] transition-colors focus:border-[#F0B9CC]/60"
                      />
                    </div>
                  </div>

                  <div>
                    <label
                      htmlFor="contact-message"
                      className="mb-2 block font-mono text-[11px] uppercase tracking-[0.14em] text-[#C9AFC0]"
                    >
                      Message
                    </label>
                    <textarea
                      id="contact-message"
                      rows={5}
                      placeholder="Tell me a little about what you're building..."
                      value={formState.message}
                      onChange={(e) =>
                        setFormState((prev) => ({ ...prev, message: e.target.value }))
                      }
                      className="focus-ring w-full resize-none rounded-2xl border border-[#F5D5E0]/15 bg-[#0E0514]/65 px-4 py-3.5 text-sm leading-6 text-[#F9EDF1] placeholder:text-[#7F6779] transition-colors focus:border-[#F0B9CC]/60"
                    />
                  </div>

                  {formError && (
                    <p role="alert" className="text-sm text-[#FF9B8C]">
                      {formError}
                    </p>
                  )}

                  <MagneticButton type="submit" variant="primary" className="w-full sm:w-auto">
                    Send Message
                    <ArrowRight className="h-4 w-4 transition-transform duration-300 group-hover:translate-x-0.5" />
                  </MagneticButton>
                </form>
              )}
            </div>
          </Reveal>
        </div>
      </section>

      {/* ================= BEYOND THE CODE GATEWAY ================= */}
      <section className="mx-auto max-w-6xl px-5 pb-28 sm:px-8">
        <Reveal>
          <div className="group relative overflow-hidden rounded-[36px] border border-[#F5D5E0]/16 bg-gradient-to-br from-[#230B31] via-[#170922] to-[#1A1328] px-7 py-20 text-center sm:px-12 md:py-24">
            <div
              aria-hidden="true"
              className="absolute -left-16 -top-16 h-64 w-64 rounded-full bg-[#F0B9CC]/15 blur-3xl transition-transform duration-700 group-hover:scale-125"
            />
            <div
              aria-hidden="true"
              className="absolute -bottom-20 -right-16 h-72 w-72 rounded-full bg-[#9F8AE8]/18 blur-3xl transition-transform duration-700 group-hover:scale-125"
            />

            <div className="relative z-10 mx-auto max-w-2xl">
              <p className="inline-flex items-center gap-2 font-mono text-xs uppercase tracking-[0.22em] text-[#F0B9CC]">
                <SparkleIcon className="h-3 w-3" />
                Beyond The Portfolio
              </p>

              <h2 className="mt-5 font-display text-5xl font-medium leading-[1.02] text-[#F9EDF1] sm:text-6xl">
                Beyond The <span className="italic text-[#F0B9CC]">Code</span>
              </h2>

              <p className="mt-6 text-base leading-8 text-[#C9AFC0] sm:text-lg">
                A quiet corner for the things I love outside of tech—books that
                stayed with me, late-night playlists, aesthetics, and the little
                details that keep me inspired.
              </p>

              <div className="mt-10 flex justify-center">
                <MagneticButton to="/beyond-code" variant="primary" data-cursor="Enter">
                  Step Inside
                  <SparkleIcon className="h-3.5 w-3.5 transition-transform duration-500 group-hover:rotate-90" />
                </MagneticButton>
              </div>
            </div>
          </div>
        </Reveal>
      </section>

      {/* Copy toast notification */}
      {copied && (
        <div
          role="status"
          className="animate-toast fixed bottom-6 left-1/2 z-50 inline-flex items-center gap-2 rounded-full border border-[#8AE0D0]/35 bg-[#160820]/95 px-5 py-2.5 text-sm font-medium text-[#F9EDF1] shadow-2xl backdrop-blur-xl"
        >
          <CheckIcon className="h-4 w-4 text-[#8AE0D0]" />
          Email copied to clipboard
        </div>
      )}
    </main>
  );
}
