export type ProjectLink = {
  label: string;
  href: string;
};

export type Project = {
  /** Stable key used for routing, image paths, and React keys. */
  id: string;
  title: string;
  category: string;
  year: string;
  client: string;
  role: string;
  description: string;
  /** Square-ish cover image used on the helix card and as the detail panel hero. */
  cover: string;
  /** Extra in-progress/gallery shots shown as thumbnails in the detail panel. */
  gallery: string[];
  /** External links (repo, live app, write-up, trailer, ...). */
  links: ProjectLink[];
};

/**
 * Real project experience, pulled from the CV. This list is intentionally
 * NOT padded to a fixed count - the helix layout adapts to however many
 * entries exist here (currently 9 => 3 rings of 3), so new projects can
 * just be appended.
 */
export const PROJECTS: Project[] = [
  {
    id: "cloudy",
    title: "Cloudy",
    category: "Cloud Computing",
    year: "2025",
    client: "Personal Project",
    role: "Full-Stack Developer",
    description:
      "A full-stack currency converter built with Next.js, TypeScript, Prisma, and PostgreSQL, pulling live rates from ExchangeRate-API. Deployed to AWS EC2 with RDS PostgreSQL behind Docker and Nginx.",
    cover: "/images/projects/cloudy/cover.png",
    gallery: ["/images/projects/cloudy/1.png", "/images/projects/cloudy/2.png"],
    links: [{ label: "View on GitHub", href: "https://github.com/Kowan-Cloudy/currency-converter" }],
  },
  {
    id: "image-inpainting",
    title: "Image Inpainting & Reconstruction",
    category: "Computer Vision",
    year: "2025",
    client: "University Coursework",
    role: "Machine Learning Engineer",
    description:
      "Built and trained an AI-based image inpainting model for a Computer Vision final project focused on reconstructing damaged or missing regions in images. Collaborated with a team across the full pipeline, contributing the top-performing model instance in the project's final assessment.",
    cover: "/images/projects/image-inpainting/cover.png",
    gallery: ["/images/projects/image-inpainting/1.png", "/images/projects/image-inpainting/2.png"],
    links: [
      {
        label: "Read the report",
        href: "https://docs.google.com/document/d/1_KPTnVGUYu8otWLJmVUaHMcGDlus4_5UEqerHiCbboo/edit?usp=sharing",
      },
    ],
  },
  {
    id: "cloud-scalability",
    title: "Cloud Scalability & Resilience",
    category: "Web Application Architecture",
    year: "2025",
    client: "University Coursework",
    role: "Backend / DevOps Engineer",
    description:
      "A microservices-based marketplace deployed with Docker and Kubernetes on AWS EC2, with per-service RDS instances, rate limiting, and load testing in a cross-team cloud performance challenge.",
    cover: "/images/projects/cloud-scalability/cover.png",
    gallery: ["/images/projects/cloud-scalability/1.png", "/images/projects/cloud-scalability/2.png"],
    links: [
      {
        label: "View on GitHub",
        href: "https://github.com/farrasjay/AAW-Capstone-BingChilling/tree/development",
      },
    ],
  },
  {
    id: "seedling",
    title: "Seedling",
    category: "Software Security",
    year: "2025",
    client: "University Coursework",
    role: "Security Engineer / Backend Developer",
    description:
      "A secure Django marketplace for farmers with preorder and restock flows, deployed via Docker, Kubernetes, and Kaniko with a custom GitLab CI/CD pipeline. Withstood peer penetration testing with zero major vulnerabilities.",
    cover: "/images/projects/seedling/cover.png",
    gallery: ["/images/projects/seedling/1.png", "/images/projects/seedling/2.png"],
    links: [
      {
        label: "Read the report",
        href: "https://docs.google.com/document/d/1vUzQY93U8BWUOGADk-WMxW1yGN7RAu4G/edit?usp=sharing&ouid=115788296824851004768&rtpof=true&sd=true",
      },
    ],
  },
  {
    id: "klitama",
    title: "Klitama",
    category: "Software Quality Assurance",
    year: "2025",
    client: "University Coursework",
    role: "QA Engineer",
    description:
      "Test design and coverage work on a Django application, applying Input Domain Modeling, Control Flow Graphs, and mutation testing, with SonarQube and Cosmic Ray driving quality improvements.",
    cover: "/images/projects/klitama/cover.png",
    gallery: ["/images/projects/klitama/1.png", "/images/projects/klitama/2.png"],
    links: [
      { label: "View on GitLab", href: "https://gitlab.cs.ui.ac.id/pmpl-bingchilling/klitama-pmpl" },
    ],
  },
  {
    id: "something-left-to-lose",
    title: "Something Left To Lose",
    category: "Game Development",
    year: "2024",
    client: "Student Game Team",
    role: "Gameplay Programmer / Level Designer",
    description:
      "A 2.5D gloomy horror game built in Godot Engine with a collaborative team - player movement, interactions, puzzles, and level design, alongside gameplay balancing and debugging.",
    cover: "/images/projects/something-left-to-lose/cover.png",
    gallery: [
      "/images/projects/something-left-to-lose/1.png",
      "/images/projects/something-left-to-lose/2.png",
    ],
    links: [
      { label: "Play the game", href: "https://navisraditya.itch.io/something-left-to-lose" },
      { label: "Watch trailer", href: "https://youtu.be/8BzEJyuztRE?si=n3PrU5zuzyQecfJn" },
    ],
  },
  {
    id: "backlight",
    title: "Backlight",
    category: "Solo Game Development",
    year: "2024",
    client: "Game Jam Project",
    role: "Solo Developer",
    description:
      "A 2D shooter x hack-and-slash hybrid built solo in Godot Engine for a Game Development mid-term game jam, implementing movement, interactions, power-ups, character abilities, and transformations to spec, alongside level design, gameplay balancing, and debugging.",
    cover: "/images/projects/backlight/cover.png",
    gallery: ["/images/projects/backlight/1.png", "/images/projects/backlight/2.png"],
    links: [{ label: "Play on itch.io", href: "https://farrasjay.itch.io/backlight" }],
  },
  {
    id: "konfui",
    title: "KonfUI",
    category: "Software Engineering",
    year: "2024",
    client: "Faculty of Engineering, Universitas Indonesia",
    role: "Full-Stack / Mobile Developer",
    description:
      "A cross-platform academic conference app rebuilt with Flutter, a serverless Node.js/Firebase Functions backend, and a Next.js/TypeScript admin panel for managing speakers, publications, and content.",
    cover: "/images/projects/konfui/cover.png",
    gallery: ["/images/projects/konfui/1.png", "/images/projects/konfui/2.png"],
    links: [{ label: "View case study", href: "https://canva.link/wmc1ewwtntqfsyo" }],
  },
  {
    id: "kivotos-bank",
    title: "Kivotos Bank",
    category: "Advanced Programming",
    year: "2023",
    client: "University Coursework",
    role: "Backend Developer",
    description:
      "A web banking application built with Spring Boot, deployed on Google Cloud, with Mockito-driven unit tests, Swagger API docs, and Prometheus/Grafana monitoring for uptime tracking.",
    cover: "/images/projects/kivotos-bank/cover.png",
    gallery: ["/images/projects/kivotos-bank/1.png", "/images/projects/kivotos-bank/2.png"],
    links: [{ label: "View live app", href: "https://kivotosbank-dev.vercel.app/" }],
  },
];
