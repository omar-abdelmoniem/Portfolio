"use client";
import { motion, AnimatePresence, useScroll, useTransform, MotionValue } from "framer-motion";
import { useState, useEffect, ChangeEvent, FormEvent, useRef } from "react";
import { 
  FaGithub, 
  FaLinkedin, 
  FaEnvelope, 
  FaHtml5, 
  FaCss3Alt, 
  FaJs, 
  FaReact, 
  FaGitAlt, 
  FaPaperPlane, 
  FaCode,
  FaLightbulb,
  FaMobileAlt,
  FaNodeJs,
  FaServer,
  FaPython,
  FaBrain,
  FaDatabase,
  FaCogs,
  FaTerminal,
  FaLayerGroup,
  FaArrowDown,
  FaDownload,
  FaGraduationCap
} from "react-icons/fa";
import { FiArrowUpRight, FiPlus, FiMinus, FiAward, FiCalendar, FiArrowUp, FiCopy, FiCheck, FiBriefcase, FiCheckCircle } from "react-icons/fi";
import { 
  SiNextdotjs, 
  SiTailwindcss, 
  SiRedux, 
  SiTypescript,
  SiExpress,
  SiMongodb,
  SiPostgresql,
  SiDocker,
  SiPostman,
  SiNpm,
  SiCplusplus,
  SiOpenai
} from "react-icons/si";
import emailjs from "emailjs-com";

// Typewriter Component for cycling technical roles
function Typewriter({ words }: { words: string[] }) {
  const [index, setIndex] = useState(0);
  const [subIndex, setSubIndex] = useState(0);
  const [reverse, setReverse] = useState(false);
  const [text, setText] = useState("");

  useEffect(() => {
    if (subIndex === words[index].length + 1 && !reverse) {
      const timeout = setTimeout(() => setReverse(true), 2000);
      return () => clearTimeout(timeout);
    }

    if (subIndex === 0 && reverse) {
      setReverse(false);
      setIndex((prev) => (prev + 1) % words.length);
      return;
    }

    const timeout = setTimeout(() => {
      setSubIndex((prev) => prev + (reverse ? -1 : 1));
    }, reverse ? 45 : 85);

    return () => clearTimeout(timeout);
  }, [subIndex, reverse, index, words]);

  useEffect(() => {
    setText(words[index].substring(0, subIndex));
  }, [subIndex, index, words]);

  return (
    <span className="text-blue-400 font-mono-tech font-medium inline-flex items-center min-h-[1.4em]">
      <span>{text}</span>
      <span className="inline-block w-[2px] h-[1.05em] bg-blue-400 ml-1 animate-pulse" />
    </span>
  );
}

// Live Typing Hero Headline (prevents layout shift with hidden placeholder)
function HeadlineTypewriter() {
  const prefix = "Engineering scalable web systems & ";
  const accent = "refined digital products.";
  const fullText = prefix + accent;
  const [charCount, setCharCount] = useState(0);

  useEffect(() => {
    if (charCount >= fullText.length) return;
    const nextChar = fullText[charCount];
    const delay = nextChar === " " ? 18 : 28;
    const timeout = setTimeout(() => {
      setCharCount((prev) => prev + 1);
    }, delay);
    return () => clearTimeout(timeout);
  }, [charCount, fullText]);

  const typedPrefix = fullText.slice(0, Math.min(charCount, prefix.length));
  const typedAccent =
    charCount > prefix.length ? fullText.slice(prefix.length, charCount) : "";
  const isDone = charCount >= fullText.length;

  return (
    <h1 className="relative font-display text-3xl sm:text-5xl lg:text-[3.35rem] font-bold tracking-[-0.03em] leading-[1.08] text-[#FAFAFA]">
      <span className="invisible block select-none" aria-hidden="true">
        {fullText}
      </span>
      <span className="absolute inset-0 block">
        <span>{typedPrefix}</span>
        <span className="bg-gradient-to-r from-[#FAFAFA] via-zinc-100 to-blue-400 bg-clip-text text-transparent">
          {typedAccent}
        </span>
        <span
          className={`inline-block w-[3px] sm:w-[4px] h-[0.82em] bg-blue-500 ml-1.5 align-baseline translate-y-[2px] ${
            isDone ? "animate-pulse" : ""
          }`}
        />
      </span>
    </h1>
  );
}

// Grouped Skills Data
const skillsData = {
  frontend: [
    { name: "HTML5", icon: FaHtml5, color: "text-orange-500" },
    { name: "CSS3", icon: FaCss3Alt, color: "text-blue-500" },
    { name: "JavaScript", icon: FaJs, color: "text-yellow-400" },
    { name: "TypeScript", icon: SiTypescript, color: "text-blue-400" },
    { name: "React", icon: FaReact, color: "text-cyan-400" },
    { name: "Next.js", icon: SiNextdotjs, color: "text-white" },
    { name: "Tailwind CSS", icon: SiTailwindcss, color: "text-cyan-400" },
    { name: "Redux Toolkit", icon: SiRedux, color: "text-purple-500" }
  ],
  backend: [
    { name: "Node.js", icon: FaNodeJs, color: "text-green-500" },
    { name: "Express.js", icon: SiExpress, color: "text-white" },
    { name: "MongoDB", icon: SiMongodb, color: "text-green-400" },
    { name: "PostgreSQL", icon: SiPostgresql, color: "text-blue-400" },
    { name: "REST APIs", icon: FaServer, color: "text-indigo-400" }
  ],
  tools: [
    { name: "Git & GitHub", icon: FaGitAlt, color: "text-red-500" },
    { name: "Docker", icon: SiDocker, color: "text-sky-400" },
    { name: "Postman", icon: SiPostman, color: "text-orange-400" },
    { name: "npm", icon: SiNpm, color: "text-red-500" }
  ],
  cs: [
    { name: "Python", icon: FaPython, color: "text-yellow-400" },
    { name: "C++", icon: SiCplusplus, color: "text-blue-500" },
    { name: "Java", icon: FaCode, color: "text-orange-500" },
    { name: "DSA", icon: FaLayerGroup, color: "text-purple-400" },
    { name: "DBMS", icon: FaDatabase, color: "text-green-400" },
    { name: "OOP", icon: FaCogs, color: "text-gray-300" },
    { name: "System Design", icon: FaServer, color: "text-indigo-400" },
    { name: "Operating Systems", icon: FaTerminal, color: "text-rose-400" }
  ],
  ai: [
    { name: "Generative AI", icon: SiOpenai, color: "text-emerald-400" },
    { name: "LLM Integration", icon: FaBrain, color: "text-violet-400" },
    { name: "Prompt Engineering", icon: FaLightbulb, color: "text-yellow-300" },
    { name: "Responsive Design", icon: FaMobileAlt, color: "text-cyan-400" }
  ]
};

// Project Data
const projects = [
  {
    title: "Gym Management System – Club Operations Suite",
    description: "A bilingual (AR/EN) full-stack gym operations platform with live revenue analytics, member check-ins, subscriptions, POS & Store, and staff management.",
    detailedDescription: "A modern full-stack Gym Management System (Club Operations Suite) built for fitness clubs. It features a bilingual (Arabic/English) interface, live membership and revenue growth charts, member check-in workflows, expiring subscription alerts, coaches and plans management, an integrated POS & Store module, finance and expenses tracking, WhatsApp linking, and staff account administration.",
    image: "/gym-system.png",
    github: "https://github.com/omar-abdelmoniem",
    demo: "https://system-gym-murex.vercel.app/",
    category: "Next.js/React",
    tags: ["Next.js", "React.js", "Tailwind CSS", "TypeScript", "Bilingual (AR/EN)", "POS & Finance", "Analytics Charts", "RESTful APIs", "Role-Based Auth"]
  },
  {
    title: "Plantify – Smart Plant Care App",
    description: "An e-commerce and smart plant health platform. Shop 500+ plant species, track care schedules, and diagnose plant diseases instantly.",
    detailedDescription: "Plantify is a full-featured plant care assistant and retail shop. It combines an optimized e-commerce checkout loop (featuring Redux cart synchronization) with smart care scheduling features (e.g. customized watering timers, lighting notifications). It also incorporates a client-side leaf-scanning AI model powered by TensorFlow.js, enabling users to diagnose crop and houseplant leaf diseases instantly via their device camera.",
    image: "/plantify.png",
    github: "https://github.com/omar-abdelmoniem",
    demo: "https://plantfiy-zk64.vercel.app/",
    category: "Next.js/React",
    tags: ["Next.js", "React.js", "Tailwind CSS", "TensorFlow.js (AI)", "Redux Toolkit", "Local Storage", "E-commerce"]
  },
  {
    title: "CimaVerse – Cinema Booking App",
    description: "A premium movie discovery and booking platform featuring trailer playback, seat reservation, and dynamic schedules.",
    detailedDescription: "CimaVerse is a complete full-stack cinema booking experience. It features interactive seat maps (with real-time occupancy selection), custom trailer streaming overlay windows, automated booking confirmation records, and responsive schedule filtering. The server manages secure scheduling systems, MongoDB transactions to lock chosen seats during checkout, and REST endpoints for cinema management.",
    image: "/cimaverse.png",
    github: "https://github.com/omar-abdelmoniem",
    demo: "https://cinema-booking-app-frontend.vercel.app/",
    category: "Next.js/React",
    tags: ["Next.js", "React.js", "Tailwind CSS", "Node.js", "MongoDB", "Express", "REST API", "Booking Logic"]
  },
  {
    title: "Odoratus – Haute Parfumerie & Luxury E-Commerce",
    description: "An artisanal luxury perfume e-commerce web platform featuring an AI fragrance quiz, sensory archetypes, wishlist, and bespoke catalog.",
    detailedDescription: "Odoratus is a high-end luxury e-commerce web application dedicated to artisanal extraits de parfum. It features an interactive AI Quiz to guide shoppers to their signature scent, olfactory archetype browsing, curated fragrance archives, responsive cart and wishlist state management, dark/light luxury theme options, and an executive admin panel.",
    image: "/odoratus-perfume.png",
    github: "https://github.com/omar-abdelmoniem/E-Commerce_Perfume",
    demo: "https://e-commerce-perfume-eight.vercel.app/",
    category: "Next.js/React",
    tags: ["Next.js", "React.js", "Tailwind CSS", "TypeScript", "AI Quiz", "E-commerce", "Framer Motion", "Responsive Design"]
  },
  {
    title: "Al Badr Supply & Trading – Industrial Supplies & Services",
    description: "A corporate bilingual web platform for a leading Egyptian industrial supplier in the energy, petroleum, and petrochemical sectors.",
    detailedDescription: "A bilingual (Arabic & English) corporate web application built for Al Badr Supply & Trading. The platform presents extensive industrial supply catalogs, technical oil & gas engineering services, corporate milestones, client partnerships across Egypt, and quick communication channels including WhatsApp & quote requests.",
    image: "/albadr-supply.png",
    github: "https://github.com/omar-abdelmoniem",
    demo: "https://www.albadrsupplytrading.com/",
    category: "Vite/React",
    tags: ["React.js", "Vite", "Tailwind CSS", "TypeScript", "Bilingual (AR/EN)", "Corporate Portal", "Responsive Design"]
  },
  {
    title: "E-commerce App",
    description: "A high-performance online store with product browsing, shopping cart, secure checkout, and user authentication.",
    detailedDescription: "A fully realized full-stack e-commerce environment. It includes secure JSON Web Token (JWT) user authentication, dynamic categorization and filtering engines, a centralized Redux state cart, and integrated sandbox Stripe API payments. A comprehensive admin dashboard allows owners to track orders, manage active inventories, and inspect sales charts.",
    image: "/Ecommerce.jpg.jpg",
    github: "https://github.com/omar-abdelmoniem",
    demo: "https://web-ecommerce-ruby.vercel.app/",
    category: "Next.js/React",
    tags: ["Next.js", "React.js", "Tailwind CSS", "Redux Toolkit", "Node.js", "Express", "JWT Auth", "Stripe API"]
  },
  {
    title: "Doctor App – Appointment Booking",
    description: "A medical scheduling platform connecting patients with specialists, including a full-featured admin management panel.",
    detailedDescription: "Doctor App is a scheduling hub for healthcare specialists. Patients can filter registered doctors by medical specialty, inspect slot availabilities, and request direct bookings. An advanced administrative control portal allows clinics to approve appointment times, manage doctor registers, and update working hours.",
    image: "/Screenshot 2025-11-09 103155.png",
    github: "https://github.com/omar-abdelmoniem",
    demo: "https://doctor-app-sepia.vercel.app/",
    category: "Next.js/React",
    tags: ["React.js", "Next.js", "Tailwind CSS", "Admin Dashboard", "Context API", "REST APIs"]
  },
  {
    title: "Real Estate Platform",
    description: "An interactive real estate website allowing users to browse and filter property listings by price, location, and type.",
    detailedDescription: "A clean listings client built for real estate brokerages. It features high-fidelity map integration, multi-factor filtering (such as location radius, building type, price, and rooms), agent communication portals, and support for high-resolution photo galleries.",
    image: "/Screenshot 2025-11-09 101403.png",
    github: "https://github.com/omar-abdelmoniem",
    demo: "https://real-state-one-ashy.vercel.app/",
    category: "Next.js/React",
    tags: ["React.js", "Next.js", "Tailwind CSS", "Map APIs", "Search Filters", "Responsive Design"]
  },
  {
    title: "Social App (Linkpost)",
    description: "Linkpost is a social web app built with Vite & React that lets users create profiles, share links, and connect with others easily.",
    detailedDescription: "Linkpost is a micro-profile creator similar to Linktree but with social timelines. Users can sign up, choose custom layouts, add social URLs, and broadcast posts. It focuses on clean reactive layouts and fast local data handling.",
    image: "/SocialApp.jpg.jpg",
    github: "https://github.com/omar-abdelmoniem",
    demo: "https://linkpost-iota.vercel.app/",
    category: "Vite/React",
    tags: ["Vite", "React.js", "Tailwind CSS", "User Profiles", "Interactive Grid"]
  },
  {
    title: "Weather App",
    description: "A clean web application providing real-time weather details and forecasts by city.",
    detailedDescription: "Weather App retrieves current coordinates and weather data (including humidity, wind vector, UV values, and a 7-day forecast) using OpenWeatherMap REST endpoints. Includes dynamic UI animations where the background shifts matching the search city's actual time and climate conditions.",
    image: "/weather.jpg.jpg",
    github: "https://github.com/omar-abdelmoniem",
    demo: "https://omar-saleh1.github.io/Weather/",
    category: "Vanilla JS",
    tags: ["HTML5", "CSS3", "JavaScript", "Weather API", "Dynamic Backgrounds"]
  },
  {
    title: "Bookmarker App",
    description: "A streamlined web client for managing, organizing, and saving favorite website URLs.",
    detailedDescription: "A lightweight URL bookmarker designed for organizing websites. It features URL validation checks, real-time catalog search filtering, favicon retrieval, and persistent browser storage.",
    image: "/BookMark.jpg.jpg",
    github: "https://github.com/omar-abdelmoniem",
    demo: "https://omar-saleh1.github.io/bookmark/",
    category: "Vanilla JS",
    tags: ["HTML5", "CSS3", "JavaScript", "Local Storage", "Regex Validation"]
  },
  {
    title: "Smart Login System",
    description: "A front-end authentication simulation demonstrating secure login, sign up, session management, and routing validations.",
    detailedDescription: "A client-side security demo showcasing login validations, signup credential constraints, session states, and protected client-side routes.",
    image: "/SmartSystem.jpg.jpg",
    github: "https://github.com/omar-abdelmoniem",
    demo: "https://omar-saleh1.github.io/Smart-System/",
    category: "Vanilla JS",
    tags: ["HTML5", "CSS3", "JavaScript", "Validation", "Local Storage"]
  },
];

// Professional Experience Data
const professionalExperience = [
  {
    role: "Software Developer",
    company: "Cairo Petroleum Refining Company (CORC)",
    credentialBadge: "Experience Certificate Available",
    highlights: [
      "Developed and maintained internal web applications for the company, working across frontend interfaces and backend services.",
      "Built frontend features and integrated backend services, developing and consuming REST APIs.",
      "Translated business requirements into working software.",
      "Debugged and improved application functionality.",
      "Supported frontend and backend development across the application stack.",
    ],
  },
];

// Education & Certifications Data
type EducationCredential = {
  num: string;
  categoryLabel: string;
  kind: "academic" | "training" | "bootcamp";
  institution: string;
  program: string;
  year?: string;
  grade?: string;
  partner?: string;
  technologies?: string[];
};

const educationCredentials: EducationCredential[] = [
  {
    num: "01",
    categoryLabel: "Academic Education",
    kind: "academic",
    institution: "El Shorouk Academy",
    program: "Bachelor's Degree in Business Information Systems (BIS)",
    year: "2026",
    grade: "Good",
  },
  {
    num: "02",
    categoryLabel: "Technical Training",
    kind: "training",
    institution: "Route IT Training Center",
    program: "Full-Stack Development Diploma",
    technologies: ["HTML", "CSS", "JavaScript", "React"],
  },
  {
    num: "03",
    categoryLabel: "Professional Bootcamp",
    kind: "bootcamp",
    institution: "Digitera Bootcamp",
    program: "Front-End Development Track",
    partner: "EraaSoft × iCareer",
    year: "2026",
  },
];

// Sticky Stacking Project Card (pins while scrolling and smoothly stacks)
function StickyProjectCard({
  project,
  index,
  total,
  containerProgress,
  isLast,
  onSelect,
}: {
  project: typeof projects[number];
  index: number;
  total: number;
  containerProgress: MotionValue<number>;
  isLast: boolean;
  onSelect: () => void;
}) {
  const targetScale = Math.max(0.88, 1 - Math.max(0, total - 1 - index) * 0.02);
  const rangeStart = index / Math.max(total, 1);
  const scale = useTransform(containerProgress, [rangeStart, 1], [1, targetScale]);

  const [mainTitle, subTitle] = project.title.includes(" – ")
    ? project.title.split(" – ")
    : [project.title, ""];
  const numLabel = String(index + 1).padStart(2, "0");
  const totalLabel = String(total).padStart(2, "0");
  const stickyTop = 88 + Math.min(index, 6) * 10;

  return (
    <div
      className={`sticky ${isLast ? "mb-0" : "mb-16 sm:mb-24"}`}
      style={{ top: `${stickyTop}px`, zIndex: index + 1 }}
    >
      <motion.div
        style={{ scale, transformOrigin: "top center" }}
        onClick={onSelect}
        className="group bg-[#111114] border border-[#232329] hover:border-[#34343d] rounded-3xl overflow-hidden grid grid-cols-1 lg:grid-cols-12 cursor-pointer shadow-[0_-18px_50px_-12px_rgba(0,0,0,0.95)] transition-colors duration-300"
      >
        {/* Left Browser-Mockup Preview */}
        <div className="lg:col-span-6 bg-[#0C0C0F] border-b lg:border-b-0 lg:border-r border-[#232329] flex flex-col">
          <div className="px-4 py-3 border-b border-[#232329]/80 flex items-center justify-between gap-3">
            <div className="flex items-center gap-2.5 min-w-0">
              <div className="flex items-center gap-1.5 shrink-0">
                <span className="w-2 h-2 rounded-full bg-zinc-700" />
                <span className="w-2 h-2 rounded-full bg-zinc-700" />
                <span className="w-2 h-2 rounded-full bg-zinc-700" />
              </div>
              <span className="font-mono-tech text-[10px] text-zinc-500 truncate">
                {mainTitle.toLowerCase()} / preview
              </span>
            </div>
            <span className="font-mono-tech text-[9px] tracking-widest text-zinc-500 uppercase shrink-0">
              {project.category}
            </span>
          </div>

          <div className="relative h-48 sm:h-64 lg:h-[310px] w-full overflow-hidden bg-[#09090B]">
            <img
              src={project.image}
              alt={project.title}
              className="w-full h-full object-cover object-top transition-transform duration-700 group-hover:scale-[1.03]"
            />
            <div className="pointer-events-none absolute inset-0 bg-gradient-to-t from-[#0C0C0F]/60 via-transparent to-transparent" />
          </div>

          <div className="px-4 py-2.5 border-t border-[#232329]/60 flex items-center justify-between font-mono-tech text-[9px] tracking-[0.15em] text-zinc-500 uppercase">
            <span>PROJECT_{numLabel}.PREVIEW</span>
            <span className="text-zinc-400">LIVE DEPLOYMENT</span>
          </div>
        </div>

        {/* Right Editorial Case Study Details */}
        <div className="lg:col-span-6 p-6 sm:p-8 lg:p-10 flex flex-col justify-between gap-5 text-left bg-[#111114]">
          <div className="space-y-3.5">
            <div className="flex items-center justify-between gap-2">
              <span className="font-mono-tech text-[10px] tracking-[0.18em] text-blue-400 uppercase">
                {numLabel} / {totalLabel} — {project.category.toUpperCase()}
              </span>
              <span className="font-mono-tech text-[9px] tracking-[0.15em] text-zinc-600 uppercase hidden sm:inline">
                PINNED SCROLL
              </span>
            </div>

            <div>
              <h3 className="font-display text-2xl sm:text-3xl font-bold tracking-tight text-[#FAFAFA] group-hover:text-blue-400 transition-colors leading-snug">
                {mainTitle}
              </h3>
              {subTitle && (
                <p className="text-xs sm:text-sm font-medium text-zinc-300 mt-1">
                  {subTitle}
                </p>
              )}
            </div>

            <p className="text-xs sm:text-sm text-[#A1A1AA] leading-relaxed line-clamp-3">
              {project.description}
            </p>

            {/* Tech Stack Chips */}
            <div className="flex flex-wrap gap-1.5 pt-1">
              {project.tags.slice(0, 4).map((tag) => (
                <span
                  key={tag}
                  className="font-mono-tech text-[10px] sm:text-[11px] text-zinc-300 bg-[#18181C] border border-[#232329] px-2.5 py-1 rounded-lg"
                >
                  {tag}
                </span>
              ))}
              {project.tags.length > 4 && (
                <span className="font-mono-tech text-[10px] sm:text-[11px] text-blue-400 bg-blue-500/10 border border-blue-500/20 px-2.5 py-1 rounded-lg">
                  +{project.tags.length - 4}
                </span>
              )}
            </div>
          </div>

          {/* Card Footer Actions */}
          <div
            className="pt-4 border-t border-[#232329]/80 flex flex-wrap items-center justify-between gap-3"
            onClick={(e) => e.stopPropagation()}
          >
            <button
              type="button"
              onClick={onSelect}
              className="bg-[#FAFAFA] hover:bg-zinc-200 text-[#09090B] font-semibold text-xs px-5 py-2.5 rounded-xl transition cursor-pointer shadow-sm"
            >
              View Case Study
            </button>

            <div className="flex items-center gap-4">
              <a
                href={project.github}
                target="_blank"
                rel="noopener noreferrer"
                className="text-xs font-medium text-zinc-400 hover:text-white inline-flex items-center gap-1.5 transition-colors"
              >
                <FaGithub className="text-sm" />
                <span>GitHub</span>
              </a>
              <a
                href={project.demo}
                target="_blank"
                rel="noopener noreferrer"
                className="text-xs font-medium text-zinc-200 hover:text-blue-400 inline-flex items-center gap-1 transition-colors"
              >
                <span>Live Demo</span>
                <FiArrowUpRight className="text-sm" />
              </a>
            </div>
          </div>
        </div>
      </motion.div>
    </div>
  );
}

// Wrapper component ensures useScroll target mounts cleanly with relative container
function ProjectsStickyDeck({
  items,
  onSelectProject,
}: {
  items: typeof projects;
  onSelectProject: (project: typeof projects[number]) => void;
}) {
  const containerRef = useRef<HTMLDivElement>(null);
  const { scrollYProgress } = useScroll({
    target: containerRef,
    offset: ["start start", "end end"],
  });

  return (
    <div ref={containerRef} style={{ position: "relative" }} className="relative">
      {items.map((project, idx) => (
        <StickyProjectCard
          key={project.title}
          project={project}
          index={idx}
          total={items.length}
          containerProgress={scrollYProgress}
          isLast={idx === items.length - 1}
          onSelect={() => onSelectProject(project)}
        />
      ))}
    </div>
  );
}

export default function Portfolio() {
  const [isOpen, setIsOpen] = useState(false);
  const [activeTab, setActiveTab] = useState("All");
  const [showAllProjects, setShowAllProjects] = useState(false);
  const [openToolkit, setOpenToolkit] = useState<string | null>(null);
  const [selectedProject, setSelectedProject] = useState<typeof projects[number] | null>(null);
  
  // Floating Header Scrolled State
  const [scrolled, setScrolled] = useState(false);
  
  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 20);
    };
    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  const [showContactForm, setShowContactForm] = useState(false);
  const [copiedEmail, setCopiedEmail] = useState(false);

  const handleCopyEmail = () => {
    if (typeof navigator !== "undefined" && navigator.clipboard) {
      navigator.clipboard.writeText("omar.abdelmoniem.amin@gmail.com");
      setCopiedEmail(true);
      setTimeout(() => setCopiedEmail(false), 2000);
    }
  };

  // contact form state
  const [formData, setFormData] = useState({
    name: "",
    email: "",
    message: "",
  });
  const [status, setStatus] = useState<"" | "success" | "error" | "sending">("");

  const handleChange = (
    e: ChangeEvent<HTMLInputElement | HTMLTextAreaElement>
  ) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  const sendEmail = (e: FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    const serviceId = process.env.NEXT_PUBLIC_EMAILJS_SERVICE_ID;
    const templateId = process.env.NEXT_PUBLIC_EMAILJS_TEMPLATE_ID;
    const publicKey = process.env.NEXT_PUBLIC_EMAILJS_PUBLIC_KEY;

    // Graceful mailto fallback if EmailJS environment keys are not configured
    if (!serviceId || !templateId || !publicKey || serviceId === "YOUR_SERVICE_ID") {
      const subject = encodeURIComponent(`Portfolio Inquiry from ${formData.name}`);
      const body = encodeURIComponent(
        `Name: ${formData.name}\nEmail: ${formData.email}\n\n${formData.message}`
      );
      window.location.href = `mailto:omar.abdelmoniem.amin@gmail.com?subject=${subject}&body=${body}`;
      setStatus("success");
      setFormData({ name: "", email: "", message: "" });
      setTimeout(() => setStatus(""), 5000);
      return;
    }

    setStatus("sending");
    emailjs
      .send(
        serviceId,
        templateId,
        {
          from_name: formData.name,
          from_email: formData.email,
          message: formData.message,
        },
        publicKey
      )
      .then(
        () => {
          setStatus("success");
          setFormData({ name: "", email: "", message: "" });
          setTimeout(() => setStatus(""), 5000);
        },
        () => {
          setStatus("error");
          setTimeout(() => setStatus(""), 5000);
        }
      );
  };

  // Unique Categories
  const categories = ["All", "Next.js/React", "Vite/React", "Vanilla JS"];
  
  const filteredProjects = activeTab === "All"
    ? projects
    : projects.filter(p => p.category === activeTab);

  const displayedProjects =
    activeTab === "All" && !showAllProjects
      ? filteredProjects.slice(0, 6)
      : filteredProjects;

  return (
    <div className="relative min-h-screen bg-[#09090B] text-[#FAFAFA] bg-grid-pattern selection:bg-blue-500/20 selection:text-blue-200">
      {/* Minimalist Top Bar */}
      <motion.nav
        initial={{ y: -24, opacity: 0 }}
        animate={{ y: 0, opacity: 1 }}
        transition={{ duration: 0.5 }}
        className={`sticky top-0 left-0 w-full z-50 transition-all duration-300 ${
          scrolled
            ? "bg-[#09090B]/90 backdrop-blur-md border-b border-[#232329]"
            : "bg-[#09090B]/70 backdrop-blur-sm border-b border-[#232329]/50"
        }`}
      >
        <div className="max-w-6xl mx-auto px-4 sm:px-6 h-16 md:h-[72px] flex justify-between items-center">
          {/* Brand Wordmark */}
          <a href="#home" className="flex items-center gap-2.5 group">
            <span className="font-display text-xl md:text-2xl font-extrabold tracking-tight text-[#FAFAFA] group-hover:text-blue-400 transition-colors">
              OMAR.
            </span>
            <span className="hidden sm:inline-block font-mono-tech text-[10px] tracking-[0.16em] text-zinc-500 uppercase">
              [FULL-STACK ENGINEER]
            </span>
          </a>

          {/* Desktop Center Navigation */}
          <ul className="hidden md:flex items-center gap-8 text-xs font-medium text-zinc-400">
            {[
              { label: "Work", href: "#projects" },
              { label: "About", href: "#about" },
              { label: "Stack", href: "#skills" },
              { label: "Experience", href: "#experience" },
              { label: "Education", href: "#education" },
              { label: "Contact", href: "#contact" },
            ].map((item) => (
              <li key={item.label}>
                <a
                  href={item.href}
                  className="hover:text-[#FAFAFA] transition-colors duration-200 tracking-wide"
                >
                  {item.label}
                </a>
              </li>
            ))}
          </ul>

          {/* Right CTA + Mobile Toggle */}
          <div className="flex items-center gap-3">
            <a
              href="#contact"
              className="hidden md:inline-flex items-center gap-1.5 bg-[#FAFAFA] hover:bg-zinc-200 text-[#09090B] px-5 py-2.5 rounded-full text-xs font-semibold transition-all shadow-sm"
            >
              <span>Let&apos;s Talk</span>
              <FiArrowUpRight className="text-sm" />
            </a>

            <button
              onClick={() => setIsOpen(!isOpen)}
              aria-label="Toggle Menu"
              className="md:hidden flex items-center justify-center w-9 h-9 rounded-xl border border-[#232329] bg-[#111114] text-zinc-300 hover:text-white transition"
            >
              {isOpen ? "✕" : "☰"}
            </button>
          </div>
        </div>

        {/* Mobile Menu Drawer */}
        <AnimatePresence>
          {isOpen && (
            <motion.div
              initial={{ opacity: 0, height: 0 }}
              animate={{ opacity: 1, height: "auto" }}
              exit={{ opacity: 0, height: 0 }}
              className="md:hidden border-t border-[#232329] bg-[#09090B]/95 backdrop-blur-xl px-6 py-5 flex flex-col gap-4"
            >
              {[
                { label: "Work", href: "#projects" },
                { label: "About", href: "#about" },
                { label: "Stack", href: "#skills" },
                { label: "Contact", href: "#contact" },
              ].map((item) => (
                <a
                  key={item.label}
                  href={item.href}
                  onClick={() => setIsOpen(false)}
                  className="text-sm font-medium text-zinc-300 hover:text-white py-1 transition"
                >
                  {item.label}
                </a>
              ))}
              <div className="h-px bg-[#232329] my-1" />
              <div className="flex items-center justify-between">
                <div className="flex gap-5 text-lg text-zinc-400">
                  <a href="https://github.com/omar-abdelmoniem" target="_blank" rel="noopener noreferrer" className="hover:text-white"><FaGithub /></a>
                  <a href="https://www.linkedin.com/in/omar-abdelmoniam-30313b349" target="_blank" rel="noopener noreferrer" className="hover:text-white"><FaLinkedin /></a>
                  <a href="mailto:omar.abdelmoniem.amin@gmail.com" className="hover:text-white"><FaEnvelope /></a>
                </div>
                <a
                  href="#contact"
                  onClick={() => setIsOpen(false)}
                  className="inline-flex items-center gap-1.5 bg-[#FAFAFA] text-[#09090B] px-4 py-2 rounded-full text-xs font-semibold"
                >
                  <span>Let&apos;s Talk</span>
                  <FiArrowUpRight className="text-sm" />
                </a>
              </div>
            </motion.div>
          )}
        </AnimatePresence>
      </motion.nav>

      {/* Asymmetric Bento Hero Section */}
      <section id="home" className="relative pt-8 sm:pt-10 pb-6 px-4 sm:px-6">
        <div className="max-w-6xl mx-auto space-y-4 md:space-y-5">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-4 md:gap-5 items-stretch">
            {/* Main Left Bento Card (8 Columns) */}
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6 }}
              className="lg:col-span-8 bento-card rounded-3xl p-7 sm:p-10 md:p-12 flex flex-col justify-between relative overflow-hidden"
            >
              {/* Subtle architectural corner sheen */}
              <div className="pointer-events-none absolute -top-24 -right-24 w-72 h-72 rounded-full bg-blue-500/[0.06] blur-3xl" />

              <div className="space-y-6 relative z-10">
                {/* Availability Eyebrow */}
                <div className="inline-flex items-center gap-2.5">
                  <span className="relative flex h-2 w-2">
                    <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-emerald-400 opacity-75" />
                    <span className="relative inline-flex rounded-full h-2 w-2 bg-emerald-500" />
                  </span>
                  <span className="font-mono-tech text-[10px] sm:text-[11px] tracking-[0.18em] text-zinc-400 uppercase">
                    AVAILABLE FOR NEW PROJECTS • CAIRO, EG
                  </span>
                </div>

                {/* Striking Display Headline with Live Typing */}
                <HeadlineTypewriter />

                {/* Continuous Role Typewriter */}
                <div className="flex items-center gap-2 text-xs sm:text-sm font-mono-tech text-zinc-400">
                  <span className="text-zinc-600">&gt;_</span>
                  <Typewriter
                    words={[
                      "Full-Stack Developer",
                      "Next.js & React Specialist",
                      "Node.js & Database Architect",
                    ]}
                  />
                </div>

                {/* Bio Subtitle */}
                <p className="text-sm sm:text-base text-[#A1A1AA] max-w-xl leading-relaxed">
                  Omar Abd-Almoniem Amin Mahdy — Full-Stack Developer specializing in Next.js, React, Node.js &amp; Databases.
                </p>

                {/* Primary & Secondary CTAs */}
                <div className="flex flex-wrap items-center gap-3 pt-1">
                  <a
                    href="#projects"
                    className="bg-[#FAFAFA] hover:bg-zinc-200 text-[#09090B] font-semibold text-xs sm:text-sm px-5 sm:px-6 py-3 rounded-xl transition-all inline-flex items-center gap-2 group shadow-sm"
                  >
                    <span>Explore Selected Work</span>
                    <FaArrowDown className="text-[11px] group-hover:translate-y-0.5 transition-transform" />
                  </a>
                  <a
                    href="/Omar_Abdelmoneim_Full_Stack_Developer_resume.pdf"
                    download
                    className="bg-[#09090B]/60 hover:bg-[#18181C] text-[#FAFAFA] border border-[#232329] hover:border-[#34343d] font-medium text-xs sm:text-sm px-5 sm:px-6 py-3 rounded-xl transition-all inline-flex items-center gap-2"
                  >
                    <FaDownload className="text-[11px] text-zinc-400" />
                    <span>Download Resume (PDF)</span>
                  </a>
                </div>
              </div>

              {/* Bottom Social Links Bar */}
              <div className="relative z-10 flex items-center gap-5 pt-8 mt-8 border-t border-[#232329]/70">
                <div className="flex items-center gap-4 text-base text-zinc-400">
                  <a
                    href="https://github.com/omar-abdelmoniem"
                    target="_blank"
                    rel="noopener noreferrer"
                    aria-label="GitHub"
                    className="hover:text-white transition-colors"
                  >
                    <FaGithub />
                  </a>
                  <a
                    href="https://www.linkedin.com/in/omar-abdelmoniam-30313b349"
                    target="_blank"
                    rel="noopener noreferrer"
                    aria-label="LinkedIn"
                    className="hover:text-white transition-colors"
                  >
                    <FaLinkedin />
                  </a>
                  <a
                    href="mailto:omar.abdelmoniem.amin@gmail.com"
                    aria-label="Email"
                    className="hover:text-white transition-colors"
                  >
                    <FaEnvelope />
                  </a>
                </div>
                <span className="font-mono-tech text-[10px] tracking-[0.18em] text-zinc-600 uppercase">
                  LINKS TO MY WORK
                </span>
              </div>
            </motion.div>

            {/* Right Bento Stack (4 Columns) */}
            <div className="lg:col-span-4 flex flex-col gap-4 md:gap-5">
              {/* Portrait Bento Card */}
              <motion.div
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.6, delay: 0.1 }}
                className="group bento-card rounded-3xl p-6 sm:p-7 flex flex-col justify-between relative overflow-hidden min-h-[290px] sm:min-h-[320px] flex-1"
              >
                {/* Top Eyebrow */}
                <span className="relative z-20 font-mono-tech text-[10px] tracking-[0.18em] text-zinc-500 uppercase">
                  PORTRAIT // 01
                </span>

                {/* Studio Portrait Background */}
                <div className="absolute right-[-10%] bottom-0 w-[72%] h-[92%] pointer-events-none select-none z-0">
                  <img
                    src="/omar.jpg.png"
                    alt="Omar Abd-Almoniem Amin Mahdy"
                    className="w-full h-full object-contain object-bottom opacity-80 grayscale contrast-115 group-hover:grayscale-0 group-hover:opacity-95 group-hover:scale-[1.03] transition-all duration-700"
                  />
                  <div className="absolute inset-0 bg-gradient-to-r from-[#111114] via-[#111114]/45 to-transparent" />
                  <div className="absolute inset-0 bg-gradient-to-t from-[#111114] via-transparent to-transparent" />
                </div>

                {/* Editorial Foreground Text */}
                <div className="relative z-20 my-auto py-4 max-w-[65%]">
                  <h2 className="font-display text-3xl sm:text-[2.15rem] font-bold leading-[1.05] tracking-tight text-[#FAFAFA]">
                    Omar.
                    <br />
                    In focus.
                  </h2>
                  <p className="text-xs text-[#A1A1AA] mt-2.5 leading-relaxed">
                    Building clean interfaces &amp; resilient backends.
                  </p>
                </div>

                {/* Bottom Location / Timezone */}
                <span className="relative z-20 font-mono-tech text-[10px] tracking-[0.16em] text-blue-400 uppercase">
                  CAIRO, EGYPT / UTC+2
                </span>
              </motion.div>

              {/* Bottom Mini-Bento Stats Row */}
              <motion.div
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.6, delay: 0.18 }}
                className="grid grid-cols-2 gap-4 md:gap-5"
              >
                <div className="bento-card rounded-3xl p-6 flex flex-col justify-between min-h-[140px]">
                  <span className="font-display text-3xl sm:text-4xl font-bold tracking-tight text-[#FAFAFA]">
                    15+
                  </span>
                  <span className="text-xs text-[#A1A1AA] font-medium">
                    Shipped Projects
                  </span>
                </div>
                <div className="bento-card rounded-3xl p-6 flex flex-col justify-between min-h-[140px]">
                  <span className="font-display text-3xl sm:text-4xl font-bold tracking-tight text-[#FAFAFA]">
                    2+ YRS
                  </span>
                  <span className="text-xs text-[#A1A1AA] font-medium">
                    Production Exp.
                  </span>
                </div>
              </motion.div>
            </div>
          </div>

          {/* Full-Width Horizontal Metrics Bar */}
          <motion.div
            initial={{ opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.25 }}
            className="bento-card rounded-2xl px-6 py-4 flex flex-wrap items-center justify-between gap-4 text-xs text-[#A1A1AA]"
          >
            <div className="flex items-center gap-2">
              <span className="font-mono-tech font-semibold text-[#FAFAFA]">15+</span>
              <span>Projects Completed</span>
            </div>
            <span className="hidden sm:inline-block w-1 h-1 rounded-full bg-blue-500" />
            <div className="flex items-center gap-2">
              <span className="font-mono-tech font-semibold text-[#FAFAFA]">2+</span>
              <span>Years Experience</span>
            </div>
            <span className="hidden sm:inline-block w-1 h-1 rounded-full bg-blue-500" />
            <div className="flex items-center gap-2">
              <span className="font-mono-tech font-semibold text-[#FAFAFA]">100%</span>
              <span>Responsive Architecture</span>
            </div>
            <span className="hidden sm:inline-block w-1 h-1 rounded-full bg-blue-500" />
            <div className="flex items-center gap-2">
              <span className="font-mono-tech font-semibold text-[#FAFAFA]">12+</span>
              <span>Core Technologies</span>
            </div>
          </motion.div>
        </div>
      </section>

      {/* Projects Section (Sticky Stacking Scroll Deck) */}
      <section id="projects" className="relative py-20 sm:py-24 px-4 sm:px-6">
        <div className="max-w-6xl mx-auto">
          {/* Header Row with Filter Pills */}
          <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-10 sm:mb-14">
            <div>
              <span className="font-mono-tech text-[10px] sm:text-[11px] tracking-[0.18em] text-blue-400 uppercase block mb-2">
                01 // SELECTED WORK
              </span>
              <h2 className="font-display text-3xl sm:text-4xl md:text-[2.75rem] font-bold tracking-[-0.03em] text-[#FAFAFA]">
                Featured Projects
              </h2>
              <p className="text-xs sm:text-sm text-[#A1A1AA] mt-2">
                Scroll down to flip through each pinned project card. Click any card for full technical details.
              </p>
            </div>

            {/* Filter Tabs */}
            <div className="inline-flex items-center flex-wrap gap-1 bg-[#111114] border border-[#232329] rounded-full p-1.5 self-start md:self-auto">
              {categories.map((cat) => (
                <button
                  key={cat}
                  onClick={() => setActiveTab(cat)}
                  className={`px-3.5 sm:px-4 py-1.5 rounded-full text-xs font-medium transition-all duration-200 cursor-pointer ${
                    activeTab === cat
                      ? "bg-[#FAFAFA] text-[#09090B] font-semibold shadow-sm"
                      : "text-zinc-400 hover:text-[#FAFAFA]"
                  }`}
                >
                  {cat}
                </button>
              ))}
            </div>
          </div>

          {/* Sticky Stacking Deck Container */}
          <ProjectsStickyDeck
            key={`${activeTab}-${showAllProjects}`}
            items={displayedProjects}
            onSelectProject={setSelectedProject}
          />

          {/* Show All / Collapse Toggle + Quick Skip */}
          <div className="mt-10 flex flex-wrap items-center justify-between gap-4 pt-6 border-t border-[#232329]/70">
            {activeTab === "All" && filteredProjects.length > 6 ? (
              <button
                type="button"
                onClick={() => setShowAllProjects((prev) => !prev)}
                className="inline-flex items-center gap-2 bg-[#111114] hover:bg-[#18181C] border border-[#232329] hover:border-zinc-500 text-[#FAFAFA] font-mono-tech text-xs px-5 py-2.5 rounded-full transition cursor-pointer"
              >
                <span>
                  {showAllProjects
                    ? "Show Top 6 Featured"
                    : `Show All ${filteredProjects.length} Projects (+${filteredProjects.length - 6} archive)`}
                </span>
              </button>
            ) : (
              <span className="font-mono-tech text-[10px] tracking-[0.16em] text-zinc-500 uppercase">
                SHOWING {displayedProjects.length} PROJECT{displayedProjects.length === 1 ? "" : "S"}
              </span>
            )}

            <a
              href="#experience"
              className="inline-flex items-center gap-1.5 font-mono-tech text-[11px] tracking-[0.14em] text-zinc-400 hover:text-blue-400 uppercase transition-colors"
            >
              <span>Skip to Experience</span>
              <FaArrowDown className="text-[10px]" />
            </a>
          </div>
        </div>
      </section>

      {/* About Section (02 // THE ENGINEER) */}
      <section id="about" className="relative py-20 sm:py-28 px-4 sm:px-6">
        <div className="max-w-6xl mx-auto grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-16 items-start">
          {/* Left Editorial Narrative */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.55 }}
            className="lg:col-span-6 space-y-5 text-left"
          >
            <span className="font-mono-tech text-[10px] sm:text-[11px] tracking-[0.18em] text-blue-400 uppercase block">
              02 // THE ENGINEER
            </span>

            <h2 className="font-display text-3xl sm:text-4xl lg:text-[3rem] font-bold tracking-[-0.03em] leading-[1.08] text-[#FAFAFA]">
              Clarity at every layer.
            </h2>

            <p className="text-lg sm:text-xl font-semibold text-zinc-200 leading-snug max-w-md pt-1">
              Good software should feel simple. The work behind it rarely is.
            </p>

            <p className="text-sm text-[#A1A1AA] leading-relaxed max-w-lg">
              I care about the space where interface decisions meet system decisions. Clear boundaries. Thoughtful interactions. Software that makes sense to the people who use it—and the people who maintain it.
            </p>
          </motion.div>

          {/* Right Numbered Principles */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.55, delay: 0.1 }}
            className="lg:col-span-6 space-y-7 lg:pt-8 text-left"
          >
            {[
              {
                num: "01",
                title: "Start with the problem",
                desc: "Understand the constraints before choosing the tools.",
              },
              {
                num: "02",
                title: "Make the complex clear",
                desc: "Build explicit contracts and considered interfaces.",
              },
              {
                num: "03",
                title: "Leave it better",
                desc: "Favor readable systems over clever shortcuts.",
              },
            ].map((item) => (
              <div key={item.num} className="flex items-start gap-5 group">
                <span className="font-mono-tech text-xs text-blue-400 pt-1 shrink-0">
                  {item.num}
                </span>
                <div className="space-y-1">
                  <h3 className="font-display text-base sm:text-lg font-semibold text-[#FAFAFA] group-hover:text-blue-400 transition-colors">
                    {item.title}
                  </h3>
                  <p className="text-xs sm:text-sm text-[#A1A1AA] leading-relaxed">
                    {item.desc}
                  </p>
                </div>
              </div>
            ))}
          </motion.div>
        </div>
      </section>

      {/* Toolkit / Skills Section (03 // TOOLKIT) */}
      <section id="skills" className="relative py-20 sm:py-24 px-4 sm:px-6">
        <div className="max-w-6xl mx-auto">
          {/* Header Row */}
          <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4 mb-10 sm:mb-12">
            <div>
              <span className="font-mono-tech text-[10px] sm:text-[11px] tracking-[0.18em] text-blue-400 uppercase block mb-2">
                03 // TOOLKIT
              </span>
              <h2 className="font-display text-3xl sm:text-4xl lg:text-[2.75rem] font-bold tracking-[-0.03em] text-[#FAFAFA]">
                The right tool. Not every tool.
              </h2>
            </div>

            <p className="text-xs sm:text-sm text-[#A1A1AA]">
              A focused, end-to-end toolkit.
            </p>
          </div>

          {/* 3 Expandable Pillar Cards */}
          <div className="grid grid-cols-1 md:grid-cols-3 gap-5 items-start">
            {[
              {
                id: "interface",
                num: "01",
                title: "Interface",
                stackLine: "React · Next.js · TypeScript",
                desc: "Accessible, responsive product experiences.",
                items: [
                  ...skillsData.frontend,
                  skillsData.ai[3],
                ],
              },
              {
                id: "application",
                num: "02",
                title: "Application",
                stackLine: "Node.js · Express · REST APIs",
                desc: "Clear contracts and maintainable services.",
                items: [
                  skillsData.backend[0],
                  skillsData.backend[1],
                  skillsData.backend[4],
                  skillsData.ai[0],
                  skillsData.ai[1],
                  skillsData.ai[2],
                ],
              },
              {
                id: "infrastructure",
                num: "03",
                title: "Infrastructure",
                stackLine: "MongoDB · PostgreSQL · Docker",
                desc: "Data, delivery, and CS foundations.",
                items: [
                  skillsData.backend[2],
                  skillsData.backend[3],
                  ...skillsData.tools,
                  ...skillsData.cs,
                ],
              },
            ].map((pillar, idx) => {
              const isExpanded = openToolkit === pillar.id;
              return (
                <motion.div
                  initial={{ opacity: 0, y: 16 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ duration: 0.4, delay: idx * 0.08 }}
                  key={pillar.id}
                  onClick={() => setOpenToolkit(isExpanded ? null : pillar.id)}
                  className={`bento-card rounded-2xl p-6 sm:p-7 text-left cursor-pointer transition-all ${
                    isExpanded ? "border-blue-500/40 bg-[#141418]" : ""
                  }`}
                >
                  {/* Top Row: Number + Expand Icon */}
                  <div className="flex items-center justify-between mb-6">
                    <span className="font-mono-tech text-[11px] text-blue-400">
                      {pillar.num}
                    </span>
                    <button
                      type="button"
                      aria-label={`Toggle ${pillar.title} stack`}
                      className="text-zinc-500 hover:text-white transition-colors"
                    >
                      {isExpanded ? (
                        <FiMinus className="text-sm" />
                      ) : (
                        <FiPlus className="text-sm" />
                      )}
                    </button>
                  </div>

                  {/* Pillar Title & Summary */}
                  <h3 className="font-display text-xl sm:text-2xl font-bold text-[#FAFAFA] mb-2.5">
                    {pillar.title}
                  </h3>
                  <p className="font-mono-tech text-xs text-zinc-300 mb-3">
                    {pillar.stackLine}
                  </p>
                  <p className="text-xs text-[#A1A1AA] leading-relaxed">
                    {pillar.desc}
                  </p>

                  {/* Expandable Full Skill Badges */}
                  <AnimatePresence>
                    {isExpanded && (
                      <motion.div
                        initial={{ opacity: 0, height: 0 }}
                        animate={{ opacity: 1, height: "auto" }}
                        exit={{ opacity: 0, height: 0 }}
                        transition={{ duration: 0.25 }}
                        className="overflow-hidden"
                      >
                        <div className="pt-5 mt-5 border-t border-[#232329] flex flex-wrap gap-2">
                          {pillar.items.map((skill) => {
                            const IconComp = skill.icon;
                            return (
                              <span
                                key={skill.name}
                                className="inline-flex items-center gap-1.5 bg-[#09090B] border border-[#232329] px-2.5 py-1 rounded-lg text-[11px] font-mono-tech text-zinc-200"
                              >
                                <IconComp className={`text-xs ${skill.color}`} />
                                <span>{skill.name}</span>
                              </span>
                            );
                          })}
                        </div>
                      </motion.div>
                    )}
                  </AnimatePresence>
                </motion.div>
              );
            })}
          </div>

          <p className="mt-5 font-mono-tech text-[10px] tracking-[0.16em] text-zinc-600 uppercase">
            END-TO-END STACK — CLICK (+) TO INSPECT ALL TECHNOLOGIES
          </p>
        </div>
      </section>

      {/* Section 04 — Professional Experience */}
      <section id="experience" className="relative py-20 sm:py-24 px-4 sm:px-6">
        <div className="max-w-6xl mx-auto">
          {/* Header Row */}
          <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4 mb-10 sm:mb-12">
            <div>
              <span className="font-mono-tech text-[10px] sm:text-[11px] tracking-[0.18em] text-blue-400 uppercase block mb-2">
                04 // PROFESSIONAL EXPERIENCE
              </span>
              <h2 className="font-display text-3xl sm:text-4xl lg:text-[2.75rem] font-bold tracking-[-0.03em] text-[#FAFAFA]">
                Industry Experience.
              </h2>
            </div>

            <p className="text-xs sm:text-sm text-[#A1A1AA]">
              Building production internal systems end-to-end.
            </p>
          </div>

          {/* Experience Cards */}
          <div className="space-y-6">
            {professionalExperience.map((exp, idx) => (
              <motion.div
                key={exp.company}
                initial={{ opacity: 0, y: 18 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.45, delay: idx * 0.08 }}
                className="bento-card rounded-3xl p-6 sm:p-8 lg:p-10 text-left"
              >
                {/* Top Header */}
                <div className="flex flex-col md:flex-row md:items-center justify-between gap-4 pb-6 border-b border-[#232329]">
                  <div className="flex items-start gap-4">
                    <div className="w-11 h-11 rounded-xl bg-[#09090B] border border-[#232329] flex items-center justify-center text-blue-400 shrink-0 mt-0.5">
                      <FiBriefcase className="text-lg" />
                    </div>
                    <div>
                      <h3 className="font-display text-2xl sm:text-3xl font-bold text-[#FAFAFA] tracking-tight">
                        {exp.role}
                      </h3>
                      <p className="text-sm sm:text-base font-medium text-blue-400 mt-1">
                        {exp.company}
                      </p>
                    </div>
                  </div>

                  <span className="inline-flex items-center gap-2 self-start md:self-auto font-mono-tech text-[10px] tracking-[0.14em] uppercase px-3.5 py-1.5 rounded-full bg-emerald-500/10 border border-emerald-500/25 text-emerald-400 shrink-0">
                    <FiCheckCircle className="text-xs" />
                    <span>{exp.credentialBadge}</span>
                  </span>
                </div>

                {/* Highlights List */}
                <ul className="pt-6 space-y-3.5">
                  {exp.highlights.map((point, pIdx) => (
                    <li key={pIdx} className="flex items-start gap-4">
                      <span className="font-mono-tech text-xs text-blue-400 pt-1 shrink-0">
                        {String(pIdx + 1).padStart(2, "0")}
                      </span>
                      <p className="text-xs sm:text-sm text-zinc-300 leading-relaxed">
                        {point}
                      </p>
                    </li>
                  ))}
                </ul>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Section 05 — Education & Certifications */}
      <section id="education" className="relative py-20 sm:py-24 px-4 sm:px-6">
        <div className="max-w-6xl mx-auto">
          {/* Header Row */}
          <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-4 mb-12">
            <div>
              <span className="font-mono-tech text-[10px] sm:text-[11px] tracking-[0.18em] text-blue-400 uppercase block mb-2">
                05 // EDUCATION &amp; CERTIFICATIONS
              </span>
              <h2 className="font-display text-3xl sm:text-4xl lg:text-[2.75rem] font-bold tracking-[-0.03em] text-[#FAFAFA]">
                Academic Foundation &amp; Training.
              </h2>
            </div>

            <p className="text-xs sm:text-sm text-[#A1A1AA] max-w-md leading-relaxed">
              2026 Business Information Systems graduate with practical Full-Stack Development training and a strong interest in Full-Stack Software Engineering.
            </p>
          </div>

          {/* Editorial Vertical Timeline */}
          <div className="relative pl-6 sm:pl-9 space-y-5 before:content-[''] before:absolute before:left-[9px] sm:before:left-[11px] before:top-4 before:bottom-4 before:w-px before:bg-[#232329]">
            {educationCredentials.map((item, idx) => {
              const IconComp =
                item.kind === "academic"
                  ? FaGraduationCap
                  : item.kind === "training"
                  ? FaCode
                  : FiAward;

              const badgeStyle =
                item.kind === "academic"
                  ? "bg-emerald-500/10 border-emerald-500/25 text-emerald-400"
                  : item.kind === "training"
                  ? "bg-blue-500/10 border-blue-500/25 text-blue-400"
                  : "bg-[#18181C] border-[#2A2A32] text-zinc-300";

              const dotStyle =
                item.kind === "academic"
                  ? "bg-emerald-500 ring-4 ring-emerald-500/15"
                  : "bg-blue-500 ring-4 ring-blue-500/15";

              return (
                <motion.div
                  key={item.num}
                  initial={{ opacity: 0, y: 18 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ duration: 0.4, delay: idx * 0.08 }}
                  className="relative"
                >
                  {/* Timeline Rail Node */}
                  <span
                    className={`absolute -left-6 sm:-left-9 top-8 w-2.5 h-2.5 rounded-full ${dotStyle} translate-x-[4.5px] sm:translate-x-[6.5px]`}
                  />

                  {/* Clean Editorial Credential Card */}
                  <div className="bento-card rounded-2xl p-6 sm:p-8 flex flex-col md:flex-row md:items-center justify-between gap-6">
                    {/* Left: Category + Institution + Program */}
                    <div className="space-y-3.5 text-left">
                      <div className="flex flex-wrap items-center gap-2.5">
                        <span className="font-mono-tech text-xs text-blue-400">
                          {item.num}
                        </span>
                        <span
                          className={`font-mono-tech text-[10px] tracking-[0.14em] uppercase px-2.5 py-0.5 rounded-full border ${badgeStyle}`}
                        >
                          {item.categoryLabel}
                        </span>
                        {item.year && (
                          <span className="inline-flex items-center gap-1.5 font-mono-tech text-[10px] tracking-[0.12em] text-zinc-400 bg-[#09090B] border border-[#232329] px-2.5 py-0.5 rounded-full">
                            <FiCalendar className="text-[10px] text-zinc-500" />
                            <span>{item.year}</span>
                          </span>
                        )}
                      </div>

                      <div className="flex items-start gap-3.5">
                        <div className="w-10 h-10 rounded-xl bg-[#09090B] border border-[#232329] flex items-center justify-center text-blue-400 shrink-0 mt-0.5">
                          <IconComp className="text-base" />
                        </div>
                        <div>
                          <h3 className="font-display text-xl sm:text-2xl font-bold text-[#FAFAFA] tracking-tight">
                            {item.institution}
                          </h3>
                          <p className="text-sm sm:text-base font-medium text-zinc-200 mt-1">
                            {item.program}
                          </p>
                        </div>
                      </div>
                    </div>

                    {/* Right: Grade / Partner / Technologies */}
                    <div className="flex flex-wrap md:justify-end items-center gap-2.5 pl-[54px] md:pl-0 shrink-0">
                      {item.grade && (
                        <div className="font-mono-tech text-xs text-zinc-300 bg-[#18181C] border border-[#232329] px-3.5 py-1.5 rounded-lg">
                          Grade: <span className="text-[#FAFAFA] font-semibold">{item.grade}</span>
                        </div>
                      )}
                      {item.year && item.kind === "academic" && (
                        <div className="font-mono-tech text-xs text-zinc-400 bg-[#09090B] border border-[#232329] px-3.5 py-1.5 rounded-lg">
                          Graduation: <span className="text-zinc-200">{item.year}</span>
                        </div>
                      )}
                      {item.partner && (
                        <div className="font-mono-tech text-xs text-zinc-300 bg-[#18181C] border border-[#232329] px-3.5 py-1.5 rounded-lg">
                          {item.partner}
                        </div>
                      )}
                      {item.technologies && (
                        <div className="flex flex-wrap gap-1.5">
                          {item.technologies.map((tech) => (
                            <span
                              key={tech}
                              className="font-mono-tech text-[11px] text-zinc-300 bg-[#18181C] border border-[#232329] px-3 py-1 rounded-lg"
                            >
                              {tech}
                            </span>
                          ))}
                        </div>
                      )}
                    </div>
                  </div>
                </motion.div>
              );
            })}
          </div>
        </div>
      </section>

      {/* Project Case Study Modal */}
      <AnimatePresence>
        {selectedProject && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/85 backdrop-blur-md"
            onClick={() => setSelectedProject(null)}
          >
            <motion.div
              initial={{ scale: 0.94, y: 24 }}
              animate={{ scale: 1, y: 0 }}
              exit={{ scale: 0.94, y: 24 }}
              transition={{ type: "spring", damping: 26, stiffness: 220 }}
              className="relative w-full max-w-2xl overflow-y-auto max-h-[90vh] rounded-3xl bg-[#111114] border border-[#232329] p-6 md:p-8 flex flex-col gap-6 shadow-2xl"
              onClick={(e) => e.stopPropagation()}
            >
              {/* Close Button */}
              <button
                onClick={() => setSelectedProject(null)}
                aria-label="Close modal"
                className="absolute top-5 right-5 text-zinc-400 hover:text-white text-sm w-8 h-8 flex items-center justify-center rounded-full border border-[#232329] bg-[#18181C] hover:border-zinc-500 transition cursor-pointer"
              >
                ✕
              </button>

              {/* Project Image */}
              <div className="relative h-52 sm:h-64 w-full rounded-2xl overflow-hidden border border-[#232329] bg-[#09090B] mt-2">
                <img
                  src={selectedProject.image}
                  alt={selectedProject.title}
                  className="w-full h-full object-cover object-top"
                />
              </div>

              {/* Content details */}
              <div className="text-left space-y-5">
                <div>
                  <span className="font-mono-tech text-[10px] uppercase tracking-[0.18em] text-blue-400 mb-1.5 inline-block">
                    {selectedProject.category}
                  </span>
                  <h3 className="font-display text-2xl sm:text-3xl font-bold text-[#FAFAFA] leading-tight">
                    {selectedProject.title}
                  </h3>
                </div>

                <div className="h-px bg-[#232329]" />

                <div className="space-y-2.5">
                  <h5 className="font-mono-tech text-[10px] uppercase tracking-[0.18em] text-zinc-400">
                    Technical Overview
                  </h5>
                  <p className="text-sm text-zinc-300 leading-relaxed">
                    {selectedProject.detailedDescription}
                  </p>
                </div>

                <div className="space-y-2.5">
                  <h5 className="font-mono-tech text-[10px] uppercase tracking-[0.18em] text-zinc-400">
                    Stack &amp; Architecture
                  </h5>
                  <div className="flex flex-wrap gap-2">
                    {selectedProject.tags.map((tag) => (
                      <span
                        key={tag}
                        className="font-mono-tech text-[11px] text-zinc-300 px-3 py-1 rounded-lg bg-[#18181C] border border-[#232329]"
                      >
                        {tag}
                      </span>
                    ))}
                  </div>
                </div>

                <div className="h-px bg-[#232329]" />

                {/* Modal Links */}
                <div className="flex flex-col sm:flex-row gap-3 pt-1">
                  <a
                    href={selectedProject.github}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="flex-1 bg-[#18181C] hover:bg-[#232329] border border-[#232329] text-[#FAFAFA] font-semibold py-3 rounded-xl transition flex items-center justify-center gap-2 text-xs sm:text-sm"
                  >
                    <FaGithub />
                    <span>Source Code (GitHub)</span>
                  </a>
                  <a
                    href={selectedProject.demo}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="flex-1 bg-[#FAFAFA] hover:bg-zinc-200 text-[#09090B] font-semibold py-3 rounded-xl transition flex items-center justify-center gap-2 text-xs sm:text-sm"
                  >
                    <span>Launch Live Project</span>
                    <FiArrowUpRight className="text-base" />
                  </a>
                </div>
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>

      {/* Section 06 — Start A Conversation (Contact) & Footer */}
      <section id="contact" className="relative pt-24 sm:pt-32 pb-16 px-4 sm:px-6">
        <div className="max-w-6xl mx-auto">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-center">
            {/* Left Editorial Headline */}
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.55 }}
              className="lg:col-span-7 text-left space-y-4"
            >
              <span className="font-mono-tech text-[10px] sm:text-[11px] tracking-[0.18em] text-blue-400 uppercase block">
                06 // START A CONVERSATION
              </span>

              <h2 className="font-display text-4xl sm:text-5xl lg:text-[3.5rem] font-bold tracking-[-0.03em] leading-[1.06] text-[#FAFAFA]">
                Have a hard problem?
                <br />
                Let&apos;s make it simple.
              </h2>

              <p className="text-sm sm:text-base text-[#A1A1AA] pt-1">
                A thoughtful product starts with a good conversation.
              </p>
            </motion.div>

            {/* Right Electric Cobalt Pill CTA & Quick Details */}
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.55, delay: 0.1 }}
              className="lg:col-span-5 flex flex-col lg:items-end justify-center gap-4"
            >
              <a
                href="mailto:omar.abdelmoniem.amin@gmail.com"
                className="w-full sm:w-auto min-w-[280px] bg-[#3B82F6] hover:bg-[#2563EB] text-[#FAFAFA] rounded-full px-6 sm:px-7 py-4 inline-flex items-center justify-between gap-6 transition-all shadow-lg shadow-blue-500/15 group"
              >
                <span className="text-xs sm:text-sm font-medium tracking-wide">
                  omar.abdelmoniem.amin@gmail.com
                </span>
                <FiArrowUpRight className="text-base group-hover:translate-x-0.5 group-hover:-translate-y-0.5 transition-transform" />
              </a>

              <div className="flex flex-wrap items-center lg:justify-end gap-x-3 gap-y-2 font-mono-tech text-[10px] tracking-[0.15em] text-zinc-500 uppercase">
                <span>CAIRO, EGYPT</span>
                <span>·</span>
                <button
                  type="button"
                  onClick={handleCopyEmail}
                  className="inline-flex items-center gap-1 text-zinc-400 hover:text-white transition-colors cursor-pointer"
                >
                  {copiedEmail ? (
                    <>
                      <FiCheck className="text-emerald-400" />
                      <span className="text-emerald-400">COPIED</span>
                    </>
                  ) : (
                    <>
                      <FiCopy />
                      <span>COPY EMAIL</span>
                    </>
                  )}
                </button>
                <span>·</span>
                <button
                  type="button"
                  onClick={() => setShowContactForm((prev) => !prev)}
                  className="text-blue-400 hover:text-blue-300 transition-colors cursor-pointer"
                >
                  {showContactForm ? "HIDE FORM −" : "SEND MESSAGE +"}
                </button>
              </div>
            </motion.div>
          </div>

          {/* Services / Engagement Capabilities */}
          <div className="mt-12 grid grid-cols-1 md:grid-cols-3 gap-4">
            {[
              {
                num: "01",
                title: "Full-Stack Web Apps",
                desc: "End-to-end applications built with Next.js, React, Node.js, REST APIs, and MongoDB / PostgreSQL.",
                topic: "Full-Stack Web Application",
              },
              {
                num: "02",
                title: "E-Commerce & Dashboards",
                desc: "High-converting storefronts, interactive product discovery, cart state, JWT auth, and admin panels.",
                topic: "E-Commerce & Admin Dashboard",
              },
              {
                num: "03",
                title: "Corporate Bilingual Sites",
                desc: "Fast, responsive Arabic/English business portals tailored for real companies and lead generation.",
                topic: "Bilingual Corporate Website",
              },
            ].map((srv) => (
              <button
                key={srv.num}
                type="button"
                onClick={() => {
                  setShowContactForm(true);
                  setFormData((prev) => ({
                    ...prev,
                    message: prev.message || `Hi Omar, I'd like to discuss a ${srv.topic} project.`,
                  }));
                }}
                className="bento-card rounded-2xl p-5 sm:p-6 text-left group cursor-pointer flex flex-col justify-between gap-3"
              >
                <div className="space-y-2">
                  <div className="flex items-center justify-between">
                    <span className="font-mono-tech text-[10px] text-blue-400">{srv.num}</span>
                    <FiArrowUpRight className="text-sm text-zinc-500 group-hover:text-blue-400 group-hover:translate-x-0.5 group-hover:-translate-y-0.5 transition-all" />
                  </div>
                  <h3 className="font-display text-base sm:text-lg font-bold text-[#FAFAFA] group-hover:text-blue-400 transition-colors">
                    {srv.title}
                  </h3>
                  <p className="text-xs text-[#A1A1AA] leading-relaxed">
                    {srv.desc}
                  </p>
                </div>
                <span className="font-mono-tech text-[10px] tracking-[0.14em] text-zinc-500 group-hover:text-zinc-300 uppercase pt-1">
                  INQUIRE ABOUT THIS →
                </span>
              </button>
            ))}
          </div>

          {/* Expandable Sleek Contact Form */}
          <AnimatePresence>
            {showContactForm && (
              <motion.div
                initial={{ opacity: 0, height: 0, marginTop: 0 }}
                animate={{ opacity: 1, height: "auto", marginTop: 40 }}
                exit={{ opacity: 0, height: 0, marginTop: 0 }}
                transition={{ duration: 0.3 }}
                className="overflow-hidden"
              >
                <div className="bento-card rounded-3xl p-6 sm:p-8 lg:p-10 grid grid-cols-1 lg:grid-cols-12 gap-8">
                  <div className="lg:col-span-5 space-y-4 text-left">
                    <span className="font-mono-tech text-[10px] tracking-[0.16em] text-blue-400 uppercase block">
                      DIRECT INBOX
                    </span>
                    <h3 className="font-display text-2xl font-bold text-[#FAFAFA]">
                      Send a direct note
                    </h3>
                    <p className="text-xs sm:text-sm text-[#A1A1AA] leading-relaxed">
                      Share details about your project, role, or timeline. I usually reply within 24 hours.
                    </p>
                    <div className="pt-2 space-y-2.5 text-xs">
                      <a
                        href="https://github.com/omar-abdelmoniem"
                        target="_blank"
                        rel="noopener noreferrer"
                        className="flex items-center gap-2.5 text-zinc-400 hover:text-white transition-colors"
                      >
                        <FaGithub className="text-sm" />
                        <span>github.com/omar-abdelmoniem</span>
                      </a>
                      <a
                        href="https://www.linkedin.com/in/omar-abdelmoniam-30313b349"
                        target="_blank"
                        rel="noopener noreferrer"
                        className="flex items-center gap-2.5 text-zinc-400 hover:text-white transition-colors"
                      >
                        <FaLinkedin className="text-sm" />
                        <span>Omar Abd-Almoniem Amin Mahdy</span>
                      </a>
                    </div>
                  </div>

                  <form onSubmit={sendEmail} className="lg:col-span-7 space-y-4 text-left">
                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                      <div>
                        <label
                          htmlFor="contact_name"
                          className="font-mono-tech text-[10px] tracking-[0.14em] text-zinc-400 uppercase block mb-2"
                        >
                          Your Name
                        </label>
                        <input
                          type="text"
                          name="name"
                          id="contact_name"
                          value={formData.name}
                          onChange={handleChange}
                          placeholder="Omar Saleh"
                          required
                          className="w-full bg-[#09090B] border border-[#232329] focus:border-blue-500 rounded-xl px-4 py-3 text-sm text-[#FAFAFA] placeholder:text-zinc-600 focus:outline-none transition-colors"
                        />
                      </div>
                      <div>
                        <label
                          htmlFor="contact_email"
                          className="font-mono-tech text-[10px] tracking-[0.14em] text-zinc-400 uppercase block mb-2"
                        >
                          Email Address
                        </label>
                        <input
                          type="email"
                          name="email"
                          id="contact_email"
                          value={formData.email}
                          onChange={handleChange}
                          placeholder="you@example.com"
                          required
                          className="w-full bg-[#09090B] border border-[#232329] focus:border-blue-500 rounded-xl px-4 py-3 text-sm text-[#FAFAFA] placeholder:text-zinc-600 focus:outline-none transition-colors"
                        />
                      </div>
                    </div>

                    <div>
                      <label
                        htmlFor="contact_message"
                        className="font-mono-tech text-[10px] tracking-[0.14em] text-zinc-400 uppercase block mb-2"
                      >
                        Message
                      </label>
                      <textarea
                        name="message"
                        id="contact_message"
                        value={formData.message}
                        onChange={handleChange}
                        rows={4}
                        placeholder="Tell me about your project or opportunity..."
                        required
                        className="w-full bg-[#09090B] border border-[#232329] focus:border-blue-500 rounded-xl px-4 py-3 text-sm text-[#FAFAFA] placeholder:text-zinc-600 focus:outline-none transition-colors resize-none"
                      />
                    </div>

                    <div className="flex flex-wrap items-center justify-between gap-4 pt-1">
                      <button
                        type="submit"
                        disabled={status === "sending"}
                        className="bg-[#FAFAFA] hover:bg-zinc-200 text-[#09090B] font-semibold text-xs sm:text-sm px-6 py-3 rounded-xl transition flex items-center gap-2 cursor-pointer disabled:opacity-50"
                      >
                        <FaPaperPlane className="text-xs" />
                        <span>{status === "sending" ? "Sending..." : "Send Message"}</span>
                      </button>

                      {status === "success" && (
                        <span className="font-mono-tech text-xs text-emerald-400">
                          Message sent successfully ✓
                        </span>
                      )}
                      {status === "error" && (
                        <span className="font-mono-tech text-xs text-rose-400">
                          Failed to send — please use direct mail
                        </span>
                      )}
                    </div>
                  </form>
                </div>
              </motion.div>
            )}
          </AnimatePresence>
        </div>
      </section>

      {/* Minimalist Architectural Footer */}
      <footer className="relative border-t border-[#232329]/80 py-10 px-4 sm:px-6">
        <div className="max-w-6xl mx-auto flex flex-col md:flex-row md:items-center justify-between gap-6">
          <div className="flex flex-wrap items-center gap-6 sm:gap-10">
            <a
              href="#home"
              className="font-display text-lg font-extrabold tracking-tight text-[#FAFAFA] hover:text-blue-400 transition-colors"
            >
              OMAR.
            </a>
            <span className="font-mono-tech text-[10px] tracking-[0.15em] text-zinc-500 uppercase leading-relaxed">
              THOUGHTFULLY BUILT. FROM FRONT TO BACK.
            </span>
            <a
              href="#home"
              className="inline-flex items-center gap-1.5 font-mono-tech text-[10px] tracking-[0.15em] text-zinc-400 hover:text-white uppercase transition-colors"
            >
              <span>BACK TO TOP</span>
              <FiArrowUp className="text-xs" />
            </a>
          </div>

          <div className="flex flex-wrap items-center gap-5 text-xs text-zinc-500">
            <span>© {new Date().getFullYear()} Omar Abd-Almoniem Amin Mahdy</span>
            <a
              href="https://github.com/omar-abdelmoniem"
              target="_blank"
              rel="noopener noreferrer"
              className="hover:text-white transition-colors"
            >
              GitHub
            </a>
            <a
              href="https://www.linkedin.com/in/omar-abdelmoniam-30313b349"
              target="_blank"
              rel="noopener noreferrer"
              className="hover:text-white transition-colors"
            >
              LinkedIn
            </a>
          </div>
        </div>
      </footer>
    </div>
  );
}
