import profilePic from "./assets/Aditi_pfp.jpeg";

export default function Portfolio() {
  const projects = [
    {
      title: "VetAid",
      description:
        "A machine-learning livestock health prediction application that analyzes animal images and predicts possible diseases.",
      tech: ["React Native", "Expo", "Python", "Machine Learning"],
      status: "In development",
      visualClass:
        "from-[#6667AB] via-[#7B337E] to-[#420D4B]",
      github: "https://github.com/yourusername/vetaid",
      demo: "",
    },
    {
      title: "PCOS Planner App",
      description:
        "A UX-focused planner application designed to help individuals organize routines and manage PCOS-related activities.",
      tech: ["Figma", "UX Research", "UI Design"],
      status: "Prototype",
      visualClass:
        "from-[#7B337E] via-[#6667AB] to-[#420D4B]",
      github: "",
      demo: "https://www.behance.net/yourusername",
    },
    {
      title: "Cosmetic Website",
      description:
        "A responsive e-commerce frontend with product browsing, modern UI components, and a mobile-friendly layout.",
      tech: ["React", "Tailwind CSS", "JavaScript"],
      status: "Completed",
      visualClass:
        "from-[#420D4B] via-[#7B337E] to-[#6667AB]",
      github: "https://github.com/yourusername/cosmetic-website",
      demo: "https://your-cosmetic-demo.vercel.app",
    },
  ];

  const skillGroups = {
    Languages: ["Java", "JavaScript", "SQL"],
    Frontend: ["React", "HTML", "CSS", "Tailwind CSS"],
    Backend: ["Node.js", "Express.js"],
    Tools: ["Git", "Figma"],
  };

  const focusStyle =
    "focus-visible:outline focus-visible:outline-2 " +
    "focus-visible:outline-[#F5D5E0] focus-visible:outline-offset-4";

  const motionStyle =
    "motion-reduce:transition-none motion-reduce:transform-none";

  return (
    <div className="min-h-screen bg-gradient-to-br from-[#210635] via-[#420D4B] to-[#7B337E] px-5 py-6 font-sans text-[#F5D5E0] sm:px-8 sm:py-8">
      <a
        href="#main-content"
        className={`absolute left-4 top-4 z-50 -translate-y-20 rounded-lg bg-[#F5D5E0] px-4 py-3 font-semibold text-[#420D4B] transition focus:translate-y-0 ${focusStyle}`}
      >
        Skip to main content
      </a>

      <header className="mx-auto max-w-6xl">
        <nav
          aria-label="Main navigation"
          className="flex items-center justify-between border-b border-[#ffffff15] pb-5"
        >
          <a
            href="/"
            className={`text-xl font-bold tracking-wide ${focusStyle}`}
          >
            Aditi Gunapal
          </a>

          <div className="hidden items-center gap-6 text-sm sm:flex">
            <a
              href="#about"
              className={`text-[#d8bfd2] transition hover:text-[#F5D5E0] ${focusStyle}`}
            >
              About
            </a>

            <a
              href="#skills"
              className={`text-[#d8bfd2] transition hover:text-[#F5D5E0] ${focusStyle}`}
            >
              Skills
            </a>

            <a
              href="#projects"
              className={`text-[#d8bfd2] transition hover:text-[#F5D5E0] ${focusStyle}`}
            >
              Projects
            </a>

            <a
              href="#contact"
              className={`text-[#d8bfd2] transition hover:text-[#F5D5E0] ${focusStyle}`}
            >
              Contact
            </a>
          </div>
        </nav>
      </header>

      <main id="main-content" className="mx-auto max-w-6xl">
        {/* Hero Section */}
        <section
          aria-labelledby="hero-title"
          className="grid items-center gap-10 py-14 md:grid-cols-2 md:py-20"
        >
          <div>
            <p className="mb-3 text-sm uppercase tracking-[5px] text-[#d8bfd2]">
              Developer Portfolio
            </p>

            <h1
              id="hero-title"
              className="mb-5 text-4xl font-bold leading-tight sm:text-5xl md:text-6xl"
            >
              Hi, I&apos;m{" "}
              <span className="text-[#F5D5E0]">Aditi Gunapal</span>
            </h1>

            <p className="max-w-xl text-lg leading-8 text-[#d8bfd2]">
              I&apos;m a final-year Information Science Engineering student and
              developer building React, React Native, and machine-learning
              applications for real-world problems.
            </p>

            <div className="mt-8 flex flex-wrap gap-4">
              <a
                href="#projects"
                className={`rounded-2xl bg-[#F5D5E0] px-6 py-3 font-semibold text-[#420D4B] shadow-xl transition duration-300 hover:scale-105 hover:bg-[#e8bfd0] ${motionStyle} ${focusStyle}`}
              >
                View Projects
              </a>

              <a
                href="#contact"
                className={`rounded-2xl border border-[#F5D5E0] px-6 py-3 font-semibold text-[#F5D5E0] transition duration-300 hover:bg-[#F5D5E0] hover:text-[#420D4B] ${motionStyle} ${focusStyle}`}
              >
                Contact Me
              </a>

              <a
                href="/Aditi-Gunapal-Resume.pdf"
                download
                className={`rounded-2xl border border-[#6667AB] px-6 py-3 font-semibold text-[#F5D5E0] transition duration-300 hover:border-[#F5D5E0] hover:bg-[#ffffff10] ${motionStyle} ${focusStyle}`}
              >
                Download Resume
              </a>
            </div>
          </div>

          <div className="flex justify-center">
            <div className="h-60 w-60 rounded-[30px] border border-[#ffffff20] bg-gradient-to-br from-[#6667AB] to-[#7B337E] p-1 shadow-[0_10px_50px_rgba(0,0,0,0.4)] sm:h-72 sm:w-72">
              <img
                src={profilePic}
                alt="Portrait of Aditi Gunapal"
                className="h-full w-full rounded-[27px] object-cover"
              />
            </div>
          </div>
        </section>

        {/* About Section */}
        <section
          id="about"
          aria-labelledby="about-title"
          className="border-t border-[#ffffff15] py-16"
        >
          <h2 id="about-title" className="mb-6 text-3xl font-bold">
            About Me
          </h2>

          <div className="max-w-4xl space-y-5 text-lg leading-8 text-[#d8bfd2]">
            <p>
              I am currently pursuing a Bachelor of Engineering in Information
              Science in Bangalore. I enjoy creating clean user interfaces,
              developing practical applications, and learning backend
              technologies.
            </p>

            <p>
              My current interests include full-stack development, mobile
              application development, UI/UX design, and machine learning for
              agriculture and healthcare-related solutions.
            </p>
          </div>
        </section>

        {/* Skills Section */}
        <section
          id="skills"
          aria-labelledby="skills-title"
          className="border-t border-[#ffffff15] py-16"
        >
          <h2 id="skills-title" className="mb-8 text-3xl font-bold">
            Skills
          </h2>

          <div className="grid gap-6 sm:grid-cols-2">
            {Object.entries(skillGroups).map(([groupName, groupSkills]) => (
              <div
                key={groupName}
                className="rounded-3xl border border-[#ffffff15] bg-[#ffffff10] p-6 shadow-xl backdrop-blur-lg"
              >
                <h3 className="mb-4 text-xl font-semibold">{groupName}</h3>

                <div className="flex flex-wrap gap-3">
                  {groupSkills.map((skill) => (
                    <span
                      key={skill}
                      className="rounded-2xl border border-[#ffffff15] bg-[#ffffff10] px-4 py-2 text-sm text-[#F5D5E0]"
                    >
                      {skill}
                    </span>
                  ))}
                </div>
              </div>
            ))}
          </div>
        </section>

        {/* Projects Section */}
        <section
          id="projects"
          aria-labelledby="projects-title"
          className="border-t border-[#ffffff15] py-16"
        >
          <div className="mb-10">
            <p className="mb-2 text-sm uppercase tracking-[4px] text-[#d8bfd2]">
              Selected Work
            </p>

            <h2 id="projects-title" className="text-3xl font-bold">
              Projects
            </h2>
          </div>

          <div className="grid gap-6 md:grid-cols-3">
            {projects.map((project) => (
              <article
                key={project.title}
                className={`rounded-3xl border border-[#ffffff15] bg-[#ffffff10] p-6 shadow-xl backdrop-blur-lg transition duration-300 hover:-translate-y-2 ${motionStyle}`}
              >
                <div
                  role="img"
                  aria-label={`${project.title} project preview`}
                  className={`mb-6 flex h-40 items-center justify-center rounded-2xl bg-gradient-to-br ${project.visualClass}`}
                >
                  <span className="px-4 text-center text-xl font-bold text-[#F5D5E0]">
                    {project.title}
                  </span>
                </div>

                <div className="mb-3 flex items-start justify-between gap-3">
                  <h3 className="text-2xl font-semibold">
                    {project.title}
                  </h3>

                  <span className="rounded-full border border-[#F5D5E0] px-2 py-1 text-xs text-[#F5D5E0]">
                    {project.status}
                  </span>
                </div>

                <p className="mb-5 leading-7 text-[#d8bfd2]">
                  {project.description}
                </p>

                <div className="mb-6 flex flex-wrap gap-2">
                  {project.tech.map((tech) => (
                    <span
                      key={tech}
                      className="rounded-full border border-[#ffffff15] bg-[#ffffff10] px-3 py-1 text-sm text-[#F5D5E0]"
                    >
                      {tech}
                    </span>
                  ))}
                </div>

                <div className="flex flex-wrap gap-4">
                  {project.github && (
                    <a
                      href={project.github}
                      target="_blank"
                      rel="noreferrer"
                      className={`font-semibold underline underline-offset-4 ${focusStyle}`}
                    >
                      GitHub
                    </a>
                  )}

                  {project.demo && (
                    <a
                      href={project.demo}
                      target="_blank"
                      rel="noreferrer"
                      className={`font-semibold underline underline-offset-4 ${focusStyle}`}
                    >
                      Live Demo
                    </a>
                  )}

                  {!project.github && !project.demo && (
                    <span className="text-sm text-[#d8bfd2]">
                      Case study coming soon
                    </span>
                  )}
                </div>
              </article>
            ))}
          </div>
        </section>

        {/* Education Section */}
        <section
          aria-labelledby="education-title"
          className="border-t border-[#ffffff15] py-16"
        >
          <h2 id="education-title" className="mb-8 text-3xl font-bold">
            Education
          </h2>

          <div className="rounded-3xl border border-[#ffffff15] bg-[#ffffff10] p-8 shadow-xl backdrop-blur-lg">
            <h3 className="mb-2 text-2xl font-semibold">
              Bachelor of Engineering – Information Science
            </h3>

            <p className="text-lg text-[#d8bfd2]">
              Final Year Student • Bangalore, Karnataka
            </p>
          </div>
        </section>

        {/* Contact Section */}
        <section
          id="contact"
          aria-labelledby="contact-title"
          className="border-t border-[#ffffff15] py-16"
        >
          <p className="mb-2 text-sm uppercase tracking-[4px] text-[#d8bfd2]">
            Let&apos;s Connect
          </p>

          <h2 id="contact-title" className="mb-4 text-3xl font-bold">
            Contact Me
          </h2>

          <p className="mb-8 max-w-2xl text-lg leading-8 text-[#d8bfd2]">
            I&apos;m open to internships, junior developer opportunities,
            collaborations, and conversations about technology.
          </p>

          <div className="grid gap-6 md:grid-cols-3">
            <div className="rounded-3xl border border-[#ffffff15] bg-[#ffffff10] p-6 shadow-xl backdrop-blur-lg">
              <p className="mb-2 text-[#d8bfd2]">Email</p>

              <a
                href="mailto:yourmail@gmail.com"
                className={`break-words text-lg underline underline-offset-4 ${focusStyle}`}
              >
                yourmail@gmail.com
              </a>
            </div>

            <div className="rounded-3xl border border-[#ffffff15] bg-[#ffffff10] p-6 shadow-xl backdrop-blur-lg">
              <p className="mb-2 text-[#d8bfd2]">LinkedIn</p>

              <a
                href="https://www.linkedin.com/in/yourname"
                target="_blank"
                rel="noreferrer"
                className={`break-words text-lg underline underline-offset-4 ${focusStyle}`}
              >
                LinkedIn Profile
              </a>
            </div>

            <div className="rounded-3xl border border-[#ffffff15] bg-[#ffffff10] p-6 shadow-xl backdrop-blur-lg">
              <p className="mb-2 text-[#d8bfd2]">GitHub</p>

              <a
                href="https://github.com/yourname"
                target="_blank"
                rel="noreferrer"
                className={`break-words text-lg underline underline-offset-4 ${focusStyle}`}
              >
                GitHub Profile
              </a>
            </div>
          </div>
        </section>
      </main>

      {/* Footer */}
      <footer className="mx-auto max-w-6xl border-t border-[#ffffff15] pt-8">
        <div className="flex flex-col justify-between gap-3 text-sm text-[#d8bfd2] sm:flex-row">
          <p>© {new Date().getFullYear()} Aditi Gunapal</p>

          <p>Built with React and Tailwind CSS</p>
        </div>
      </footer>
    </div>
  );
}