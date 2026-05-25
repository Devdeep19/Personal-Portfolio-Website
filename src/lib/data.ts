// ============================================================
// PORTFOLIO DATA — Devdeep Banerjee
// ============================================================

export const personal = {
  name: "Devdeep Banerjee",
  title: "Full-Stack Developer",
  tagline: "Full-Stack Developer & MCA Graduate",
  location: "Mohali, Punjab, India",
  email: "devdeepbanerjee7@gmail.com",
  phone: "+91 9368285494",
  linkedin: "https://www.linkedin.com/in/devdeep-banerjee-823484214/",
  github: "https://github.com/Devdeep19",
  bio: "MCA graduate from Chandigarh University with hands-on experience in full-stack web development, database management, and data analytics. I build functional, scalable systems — from responsive web apps to efficient SQL architectures. Open to Web Developer, Software Developer, DBA, and Data Analyst roles.",
  openTo: ["Web Developer", "Software Developer", "DBA", "Data Analyst", "Tech Roles"],
};

export const education = [
  {
    degree: "Master of Computer Applications (MCA)",
    institution: "Chandigarh University",
    location: "Chandigarh, Punjab",
    score: "7.54 CGPA",
    period: "2024 – 2026",
    highlight: "Graduated",
  },
  {
    degree: "B.Sc. Computer Science",
    institution: "J.V. Jain College, MSU Saharanpur",
    location: "Saharanpur, UP",
    score: "70.73%",
    period: "2021 – 2024",
    highlight: "Graduated",
  },
  {
    degree: "Class XII",
    institution: "Asha Modern School",
    location: "Saharanpur, UP",
    score: "78.2%",
    period: "2021",
    highlight: "PCM + CS",
  },
  {
    degree: "Class X",
    institution: "Asha Modern School",
    location: "Saharanpur, UP",
    score: "83.2%",
    period: "2019",
    highlight: "Science",
  },
];

export const skills = [
  {
    category: "Languages",
    icon: "⌨️",
    color: "#6366f1",
    items: ["Python", "Java", "JavaScript"],
  },
  {
    category: "Frontend",
    icon: "🎨",
    color: "#22d3ee",
    items: ["HTML5", "CSS3", "React.js"],
  },
  {
    category: "Backend",
    icon: "⚙️",
    color: "#a78bfa",
    items: ["Node.js", "Express.js"],
  },
  {
    category: "Database",
    icon: "🗄️",
    color: "#f59e0b",
    items: ["SQL", "MySQL", "RDBMS"],
  },
  {
    category: "Analytics & BI",
    icon: "📊",
    color: "#10b981",
    items: ["Tableau", "Power BI", "Big Data Concepts"],
  },
  {
    category: "DevOps & Tools",
    icon: "🔧",
    color: "#f43f5e",
    items: ["Git", "GitHub", "VS Code"],
  },
];

export const projects = [
  {
    id: 1,
    title: "Query Management System",
    category: "Full-Stack",
    shortDesc: "Web-based dual-role query ticketing system with admin dashboard",
    description:
      "A full-stack web application featuring separate login portals for Users and Admins. Users submit queries while admins manage and respond through a secure dashboard. Features complete role-based authentication, real-time MySQL data management, and a clean UI built from scratch.",
    tech: ["HTML", "CSS", "JavaScript", "Java", "MySQL"],
    color: "#6366f1",
    gradient: "from-indigo-600/20 to-violet-600/10",
    highlights: [
      "Dual-role authentication (User + Admin)",
      "Secure MySQL database backend",
      "Full development lifecycle — solo build",
      "Admin response dashboard",
    ],
    github: "https://github.com/devdeepbanerjee",
    live: null,
    year: "2024",
  },
  {
    id: 2,
    title: "Tetris Browser Game",
    category: "Game Dev",
    shortDesc: "Fully playable Tetris in the browser — pure vanilla JavaScript",
    description:
      "A feature-complete browser-based Tetris game built entirely with vanilla HTML, CSS, and JavaScript — no libraries, no frameworks. Includes real-time score tracking, collision detection, piece rotation logic, audio playback, next-block preview, and responsive touch controls for mobile.",
    tech: ["HTML", "CSS", "JavaScript"],
    color: "#22d3ee",
    gradient: "from-cyan-600/20 to-sky-600/10",
    highlights: [
      "Real-time collision detection engine",
      "Piece rotation & game-state logic",
      "Audio + touch-friendly controls",
      "Score tracking & next-block preview",
    ],
    github: "https://github.com/devdeepbanerjee",
    live: null,
    year: "2024",
  },
  {
    id: 3,
    title: "Lyrics Generator & Music Sync",
    category: "Python / Desktop",
    shortDesc: "Desktop app syncing animated lyrics with live music playback",
    description:
      "A Python desktop application that displays lyrics dynamically synced with background music. Built with Tkinter for GUI and Pygame for audio playback. Features smooth lyric transition animations, a clean user-friendly interface, and real-time sync between audio and text display.",
    tech: ["Python", "Tkinter", "Pygame"],
    color: "#a78bfa",
    gradient: "from-violet-600/20 to-purple-600/10",
    highlights: [
      "Real-time lyric-audio synchronization",
      "Animated lyric transitions",
      "Pygame audio engine integration",
      "Clean Tkinter GUI design",
    ],
    github: "https://github.com/devdeepbanerjee",
    live: null,
    year: "2023",
  },
];

export const stats = [
  { label: "Projects Built", value: "3+", suffix: "" },
  { label: "CGPA (MCA)", value: "7.54", suffix: "" },
  { label: "Technologies", value: "15+", suffix: "" },
  { label: "Open To", value: "5+", suffix: " Roles" },
];

export const interests = [
  { icon: "🎮", label: "Competitive Gaming", desc: "Strategic thinking & quick decisions" },
  { icon: "💪", label: "Fitness", desc: "Discipline, consistency, mental resilience" },
  { icon: "📡", label: "Data Engineering", desc: "Exploring analytics & data systems" },
  { icon: "🌐", label: "Web Technologies", desc: "Tracking the latest in web dev" },
];

export const navLinks = [
  { label: "Home", href: "#hero" },
  { label: "About", href: "#about" },
  { label: "Projects", href: "#projects" },
  { label: "Skills", href: "#skills" },
  { label: "Education", href: "#education" },
  { label: "Contact", href: "#contact" },
];
