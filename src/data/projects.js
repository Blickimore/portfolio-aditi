export const PROJECT_CATEGORIES = ["All", "ML & Mobile", "Frontend", "UI/UX"];

export const PROJECTS = [
  {
    slug: "vetaid",
    index: "01",
    title: "VetAId",
    tagline: "AI-assisted livestock & animal disease screening",
    category: "ML & Mobile",
    year: "2026",
    status: "In Development",
    role: "Full-Stack & ML Integration",
    summary:
      "A machine-learning powered animal disease prediction system that analyzes uploaded images and surfaces possible conditions to support early veterinary intervention.",
    tech: ["Python", "Machine Learning", "React", "React Native", "Expo"],
    artworkTheme: "vetaid",
    github: "",
    demo: "",
    overview:
      "VetAId bridges accessible mobile-first interfaces with image classification models so caregivers and farmers can screen visible animal symptoms quickly before accessing specialized veterinary care.",
    challenge:
      "Rural and remote animal caretakers often lack immediate diagnostic tools, leading to delayed treatment. The goal was to make an ML prediction workflow feel calm, trustworthy, and effortless for non-technical users on mobile and web.",
    approach:
      "Designed a guided upload-and-scan experience paired with a Python machine-learning pipeline that classifies input images and presents readable prediction summaries alongside confidence context and next-step guidance.",
    highlights: [
      "Guided image upload & capture flow with immediate visual feedback",
      "ML-backed disease prediction pipeline built in Python",
      "Clear result cards prioritizing readability over raw technical jargon",
      "Designed to run across web (React) and mobile (React Native / Expo)",
    ],
    deliverables: ["Model Integration", "Frontend & Mobile UI", "Screening Flow", "Result Architecture"],
    metrics: [
      { label: "Domain", value: "Agri & Health" },
      { label: "Platform", value: "Web + Mobile" },
      { label: "Stage", value: "Active Build" },
    ],
  },
  {
    slug: "gym-website",
    index: "02",
    title: "Gym Website",
    tagline: "High-energy fitness & membership web experience",
    category: "Frontend",
    year: "2026",
    status: "Completed",
    role: "Frontend Developer & UI Designer",
    summary:
      "A modern, responsive gym and fitness website built to showcase training programs, membership tiers, class schedules, and trainer profiles with bold motion and clear conversion paths.",
    tech: ["React", "Tailwind CSS", "JavaScript", "Responsive UI"],
    artworkTheme: "gym",
    github: "",
    demo: "",
    overview:
      "Designed to feel kinetic and focused from the first scroll, this gym website transforms typical cluttered fitness templates into an editorial, high-contrast digital storefront that guides visitors smoothly from discovery to trial booking.",
    challenge:
      "Most local gym websites overwhelm visitors with dense schedules and weak visual hierarchy. The objective was to deliver athletic energy, crisp program discovery, and effortless mobile usability without sacrificing speed.",
    approach:
      "Crafted a strong typographic hierarchy with clear section pacing—hero CTA, structured training programs, interactive membership comparison, weekly schedule highlights, coach spotlights, and a streamlined join/contact section.",
    highlights: [
      "Bold editorial hero with focused call-to-action for memberships and free trials",
      "Structured training program cards (Strength, HIIT, Conditioning, Mobility)",
      "Clean membership tier layout engineered for quick side-by-side comparison",
      "Fully responsive grid and tactile hover interactions across mobile, tablet, and desktop",
    ],
    deliverables: ["Visual Direction", "Responsive Frontend", "Program & Plan UI", "Interactive States"],
    metrics: [
      { label: "Focus", value: "Conversion UX" },
      { label: "Layout", value: "Mobile-First" },
      { label: "Status", value: "Live-Ready" },
    ],
  },
  {
    slug: "pcos-planner",
    index: "03",
    title: "PCOS Planner App",
    tagline: "Compassionate daily wellness & routine companion",
    category: "UI/UX",
    year: "2025",
    status: "Prototype",
    role: "UX Researcher & UI Designer",
    summary:
      "A UX-focused planner application designed specifically for individuals managing PCOS—organizing daily routines, gentle habit tracking, cycle notes, and reminders in a calm interface.",
    tech: ["Figma", "UX Research", "UI Design", "Prototyping"],
    artworkTheme: "pcos",
    github: "",
    demo: "",
    overview:
      "Managing Polycystic Ovary Syndrome involves juggling symptoms, routines, nutrition, and mood across changing energy levels. PCOS Planner App reimagines habit tracking around empathy rather than guilt-driven streaks.",
    challenge:
      "Generic productivity and cycle apps often feel clinical or overly rigid, causing fatigue and abandonment. The design needed warmth, clarity, and low-friction daily check-ins.",
    approach:
      "Mapped user routines and pain points through UX research, defined an accessible typographic and soft tonal system in Figma, and prototyped core daily planning, reflection, and symptom-logging flows.",
    highlights: [
      "Low-friction daily check-in cards adapted to energy and routine changes",
      "Calm visual language minimizing cognitive load and visual clutter",
      "Structured UX research translating real user needs into clear screen flows",
      "Interactive Figma prototype covering onboarding, planner, and reflection views",
    ],
    deliverables: ["User Research", "Information Architecture", "UI System", "Interactive Prototype"],
    metrics: [
      { label: "Focus", value: "Wellness UX" },
      { label: "Tooling", value: "Figma" },
      { label: "Format", value: "Mobile App" },
    ],
  },
  {
    slug: "cosmetic-website",
    index: "04",
    title: "Cosmetic Website",
    tagline: "Editorial beauty e-commerce storefront",
    category: "Frontend",
    year: "2025",
    status: "Completed",
    role: "Frontend Developer",
    summary:
      "A responsive beauty and skincare e-commerce frontend featuring curated product discovery, refined visual cards, and a fluid mobile-friendly shopping layout built with React and Tailwind CSS.",
    tech: ["React", "Tailwind CSS", "JavaScript", "UI Design"],
    artworkTheme: "cosmetic",
    github: "",
    demo: "",
    overview:
      "A modern beauty storefront crafted to balance brand storytelling with intuitive product browsing—pairing spacious layouts, delicate typography, and tactile card interactions across every breakpoint.",
    challenge:
      "E-commerce storefronts can quickly feel crowded and transactional. The aim was to preserve an elevated boutique atmosphere while keeping product details, categories, and CTAs crystal clear.",
    approach:
      "Built modular, reusable React product and collection components styled with Tailwind CSS, ensuring balanced image framing, clean hierarchy, fast rendering, and effortless responsive adaptation.",
    highlights: [
      "Refined product card hierarchy with balanced spacing and clear pricing cues",
      "Modular React component architecture for scalable collections",
      "Smooth responsive layouts tuned for desktop, tablet, and phone browsing",
      "Subtle hover states and boutique-inspired visual polish",
    ],
    deliverables: ["Storefront UI", "Reusable Components", "Responsive Grid", "Micro-interactions"],
    metrics: [
      { label: "Domain", value: "Beauty E-Comm" },
      { label: "Stack", value: "React + TW" },
      { label: "Status", value: "Completed" },
    ],
  },
  {
    slug: "photobooth-app",
    index: "05",
    title: "Photobooth App",
    tagline: "Interactive browser-based photo strip & filter studio",
    category: "Frontend",
    year: "2026",
    status: "Completed",
    role: "Creator & Frontend Developer",
    summary:
      "A playful, interactive photobooth web app for capturing timed camera snaps, applying curated visual filters, assembling classic photo strips, and downloading instant keepsakes.",
    tech: ["React", "JavaScript", "Tailwind CSS", "Canvas API"],
    artworkTheme: "photobooth",
    github: "",
    demo: "",
    overview:
      "Inspired by nostalgic mall photo booths and analog instant strips, this app turns any device camera into a playful creative studio right in the browser—complete with countdown cues, creative filters, and exportable photo strips.",
    challenge:
      "Camera apps in the browser can feel clunky, delayed, or overly technical. The goal was to make capturing a multi-frame strip feel spontaneous, tactile, and joyful across both desktop webcams and mobile screens.",
    approach:
      "Built a smooth capture workflow combining live camera preview, timed multi-shot sequences, real-time CSS/Canvas visual treatments, and one-click strip export wrapped in a clean, minimal interface.",
    highlights: [
      "Live webcam preview with crisp countdown pacing for multi-frame captures",
      "Curated analog-inspired filter presets and instant visual feedback",
      "Classic photo-strip layout composition ready to save and share",
      "Lightweight, responsive browser experience requiring no extra installs",
    ],
    deliverables: ["Capture Flow", "Filter Controls", "Strip Composer", "Responsive UI"],
    metrics: [
      { label: "Type", value: "Interactive App" },
      { label: "Experience", value: "Live Capture" },
      { label: "Status", value: "Completed" },
    ],
  },
];

export function getProjectBySlug(slug) {
  return PROJECTS.find((p) => p.slug === slug);
}
