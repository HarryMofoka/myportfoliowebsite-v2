/**
 * Portfolio content & window registry for Harry Mofoka's macOS Portfolio.
 */

const navLinks = [
  { id: 1, name: "Projects", type: "finder" },
  { id: 3, name: "Contact", type: "contact" },
  { id: 4, name: "Resume", type: "resume" },
];

const navIcons = [
  { id: 1, img: "/icons/wifi.svg" },
  { id: 2, img: "/icons/search.svg" },
  { id: 3, img: "/icons/user.svg" },
  { id: 4, img: "/icons/mode.svg" },
];

const dockApps = [
  { id: "finder", name: "Portfolio", icon: "finder.png", canOpen: true },
  { id: "safari", name: "Articles", icon: "safari.png", canOpen: true },
  { id: "photos", name: "Gallery", icon: "photos.png", canOpen: true },
  { id: "contact", name: "Contact", icon: "contact.png", canOpen: true },
  { id: "terminal", name: "Skills", icon: "terminal.png", canOpen: true },
  { id: "resume", name: "Resume", icon: "pdf.png", canOpen: true },
];

const blogPosts = [
  {
    id: 1,
    date: "2026",
    title: "NextOS — Building a Browser-Based Desktop OS in React",
    summary: "Window z-index management, draggable bounds, and hardening client-side apps.",
    link: "https://github.com/HarryMofoka/NextOS",
  },
  {
    id: 2,
    date: "2026",
    title: "CryptoWave — Non-Custodial Web3 Wallet & Sandbox Architecture",
    summary: "EIP-1193 provider detection, slippage-guarded swaps, and 100% self-hosted SVG assets.",
    link: "https://github.com/HarryMofoka/CryptoWave",
  },
  {
    id: 3,
    date: "2026",
    title: "Kalm-LMS — Designing a Zero-Dependency Python Curriculum Runner",
    summary: "Subprocess test isolation, AST complexity checks, and checkpoint-driven learning.",
    link: "https://github.com/HarryMofoka/Kalm-LMS",
  },
];

const techStack = [
  { category: "Frontend", items: ["React 19", "TypeScript", "TanStack Start", "Vite"] },
  { category: "Styling & Motion", items: ["Tailwind CSS v4", "GSAP", "Framer Motion", "CSS Modules"] },
  { category: "Backend", items: ["Node.js", "Python", "REST APIs", "Supabase / Postgres"] },
  { category: "Tooling & QA", items: ["ESLint", "GitHub Actions CI", "Node Test Runner", "Git"] },
];

const socials = [
  {
    id: 1,
    text: "GitHub",
    icon: "/icons/github.svg",
    bg: "#181717",
    link: "https://github.com/HarryMofoka",
  },
  {
    id: 2,
    text: "LinkedIn",
    icon: "/icons/linkedin.svg",
    bg: "#0a66c2",
    link: "https://www.linkedin.com/in/HarryMofoka",
  },
  {
    id: 3,
    text: "Instagram",
    icon: "/icons/atom.svg",
    bg: "#d62976",
    link: "https://www.instagram.com/kalm.harry/",
  },
  {
    id: 4,
    text: "Email",
    icon: "/icons/info.svg",
    bg: "#2563eb",
    link: "mailto:mofokaharry@gmail.com",
  },
];

const photosLinks = [
  { id: 1, icon: "/icons/gicon1.svg", title: "Featured" },
  { id: 2, icon: "/icons/gicon2.svg", title: "Projects" },
];

const gallery = [
  { id: 1, title: "macOS Portfolio Wallpaper", img: "/images/wallpaper.png" },
  { id: 2, title: "Desktop Environment Concept", img: "/macbook.png" },
];

const WORK_LOCATION = {
  id: 1,
  type: "work",
  name: "Projects",
  icon: "/icons/work.svg",
  kind: "folder",
  children: [
    {
      id: 101,
      name: "NextOS Desktop",
      icon: "/images/folder.png",
      kind: "folder",
      children: [
        {
          id: 1011,
          name: "README.txt",
          icon: "/images/txt.png",
          kind: "file",
          fileType: "txt",
          subtitle: "Browser-based interactive OS simulation",
          description: [
            "NextOS is a desktop-inspired React web application with multi-window management, custom dock interactions, and built-in utilities.",
            "Hardened with modern dependency updates, XSS-safe rendering, and responsive layout fallbacks.",
          ],
        },
        {
          id: 1012,
          name: "GitHub Repository",
          icon: "/images/safari.png",
          kind: "file",
          fileType: "url",
          href: "https://github.com/HarryMofoka/NextOS",
        },
      ],
    },
    {
      id: 102,
      name: "CryptoWave Sandbox",
      icon: "/images/folder.png",
      kind: "folder",
      children: [
        {
          id: 1021,
          name: "Overview.txt",
          icon: "/images/txt.png",
          kind: "file",
          fileType: "txt",
          subtitle: "TanStack Start + React 19 Web3 Wallet Sandbox",
          description: [
            "Non-custodial Web3 wallet and swap interface supporting EIP-1193 browser wallets with an offline localStorage sandbox fallback.",
            "Includes slippage-guarded swaps, dynamic runtime security audit, and 100% self-hosted SVG assets.",
          ],
        },
        {
          id: 1022,
          name: "GitHub Repository",
          icon: "/images/safari.png",
          kind: "file",
          fileType: "url",
          href: "https://github.com/HarryMofoka/CryptoWave",
        },
      ],
    },
    {
      id: 103,
      name: "Kalm-LMS Python",
      icon: "/images/folder.png",
      kind: "folder",
      children: [
        {
          id: 1031,
          name: "Curriculum.txt",
          icon: "/images/txt.png",
          kind: "file",
          fileType: "txt",
          subtitle: "132 Activities · 20 Master Checkpoints · 20 Refactors",
          description: [
            "Zero-dependency Python mastery LMS with an isolated subprocess test runner, checkpoint-aware CLI recommendations, and 336+ automated tests.",
          ],
        },
        {
          id: 1032,
          name: "GitHub Repository",
          icon: "/images/safari.png",
          kind: "file",
          fileType: "url",
          href: "https://github.com/HarryMofoka/Kalm-LMS",
        },
      ],
    },
  ],
};

const ABOUT_LOCATION = {
  id: 2,
  type: "about",
  name: "About Harry",
  icon: "/icons/info.svg",
  kind: "folder",
  children: [
    {
      id: 201,
      name: "about-harry.txt",
      icon: "/images/txt.png",
      kind: "file",
      fileType: "txt",
      subtitle: "Harry Mofoka — Full-Stack & Creative Software Engineer",
      description: [
        "Hi! I'm Harry Mofoka, a software developer from De Deur, South Africa.",
        "I build interactive web applications, developer tools, and creative interfaces using React, TypeScript, Node.js, and Python.",
        "Explore my open-source projects on GitHub at github.com/HarryMofoka or reach out via the Contact window.",
      ],
    },
  ],
};

const RESUME_LOCATION = {
  id: 3,
  type: "resume",
  name: "Resume",
  icon: "/icons/file.svg",
  kind: "folder",
  children: [
    {
      id: 301,
      name: "Resume.pdf",
      icon: "/images/pdf.png",
      kind: "file",
      fileType: "pdf",
      href: "/files/resume.pdf",
    },
  ],
};

const locations = {
  work: WORK_LOCATION,
  about: ABOUT_LOCATION,
  resume: RESUME_LOCATION,
};

const INITIAL_Z_INDEX = 1000;

const WINDOW_CONFIG = {
  finder: { isOpen: false, zIndex: INITIAL_Z_INDEX, data: null },
  contact: { isOpen: false, zIndex: INITIAL_Z_INDEX, data: null },
  resume: { isOpen: false, zIndex: INITIAL_Z_INDEX, data: null },
  safari: { isOpen: false, zIndex: INITIAL_Z_INDEX, data: null },
  photos: { isOpen: false, zIndex: INITIAL_Z_INDEX, data: null },
  terminal: { isOpen: false, zIndex: INITIAL_Z_INDEX, data: null },
  txtfile: { isOpen: false, zIndex: INITIAL_Z_INDEX, data: null },
  imgfile: { isOpen: false, zIndex: INITIAL_Z_INDEX, data: null },
};

export {
  navLinks,
  navIcons,
  dockApps,
  blogPosts,
  techStack,
  socials,
  photosLinks,
  gallery,
  locations,
  INITIAL_Z_INDEX,
  WINDOW_CONFIG,
};
