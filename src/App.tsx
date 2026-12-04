import React, { useState, useEffect, useRef, useMemo } from 'react';
import {
  LazyMotion,
  domMax,
  MotionConfig,
  m,
  AnimatePresence,
  useMotionValue,
  useMotionTemplate,
  useScroll,
  useSpring,
  useTransform
} from 'framer-motion';
import {
  Github,
  Linkedin,
  Download,
  Terminal,
  Cpu,
  Zap,
  Layers,
  Smartphone,
  ExternalLink,
  Users,
  Award,
  Globe,
  X,
  Send,
  Copy,
  Check,
  ChevronLeft,
  ChevronRight,
  ArrowUp,
  Search
} from 'lucide-react';

// --- Constants & Data ---

const RESUME_URL = "https://drive.google.com/file/d/1IVQCxMBDpxIYqXLnI0BMMM70X31rwkwm/view";
const EMAIL_ADDRESS = "priyamsrivastava33347@gmail.com";

const SCROLL_SECTIONS = [
  { id: 'hero', color: 'bg-[#5BB4E5]', label: 'Hero' },
  { id: 'journey', color: 'bg-[#5FD974]', label: 'Journey' },
  { id: 'skills', color: 'bg-[#E878A8]', label: 'Skills' },
  { id: 'projects', color: 'bg-[#F7D046]', label: 'Projects' },
  { id: 'experience', color: 'bg-[#A78BFA]', label: 'Experience' },
  { id: 'certifications', color: 'bg-[#FB923C]', label: 'Certifications' }
] as const;

export type ProjectCategory = 'All' | 'AI' | 'Full-Stack' | 'Mobile';

export interface Project {
  name: string;
  badge: string;
  windowLabel?: string;
  color: string;
  accentHex: string;
  desc: string;
  fullDesc: string;
  tags: string[];
  categories: Array<Exclude<ProjectCategory, 'All'>>;
  githubUrl: string;
  liveUrl?: string;
  liveLabel?: string;
  imgSrc?: string;
}

const MAIN_PROJECTS: Project[] = [
  {
    name: "Loki LLM",
    badge: "On-Device AI",
    windowLabel: "loki-llm.apk",
    color: "bg-[#5BB4E5]",
    accentHex: "#5BB4E5",
    desc: "Open-source Android app that runs LLMs fully offline, with document Q&A and a tool-calling agent.",
    fullDesc: "Loki LLM runs open models (Gemma, Phi, Llama) entirely on an Android phone, with no cloud and no telemetry. As the #2 contributor at Lucknow AI Labs, I cut time-to-first-token 3× (60 s to ~20 s on Phi-3) and APK size 43% (141 MB to 81 MB) by shipping per-ARM llama.cpp CPU builds over JNI and reusing the KV cache. I also restored document Q&A by fixing BGE-small embedding pooling for ObjectBox HNSW vector search, redesigned every screen, and added per-model sampling settings, tokens/sec stats and a saved-prompt library.",
    tags: ["Flutter", "Dart", "Riverpod", "llama.cpp", "C++ (JNI)", "ONNX Runtime", "ObjectBox"],
    categories: ["AI", "Mobile"],
    githubUrl: "https://github.com/LucknowAI/loki_llm",
    liveUrl: "https://itspriyamsri.github.io/loki-download/",
    liveLabel: "Download APK",
    imgSrc: "/Loki-LLM.png"
  },
  {
    name: "Lucknow Live Events",
    badge: "Full-Stack",
    windowLabel: "lucknow-events.app",
    color: "bg-[#5FD974]",
    accentHex: "#5FD974",
    desc: "Open-source aggregator that pulls Lucknow's tech events daily from Luma, Unstop and GDG.",
    fullDesc: "I architected and built Lucknow Live Events from v0 at Lucknow AI Labs, and I'm its top contributor. A daily ingestion engine runs per-platform adapters for Luma, Unstop and GDG, normalizes every event, checks it against ordered rules, and uses content hashing to detect new and changed events, so only real changes get written. A FastAPI API serves the events to a Next.js frontend.",
    tags: ["Next.js", "TypeScript", "FastAPI", "Python", "PostgreSQL", "Docker"],
    categories: ["Full-Stack"],
    githubUrl: "https://github.com/LucknowAI/lucknow-live-events",
    liveUrl: "https://lucknow-events.vercel.app/",
    imgSrc: "/Lucknow-Events.png"
  },
  {
    name: "Sourcerer",
    badge: "Local AI",
    windowLabel: "sourcerer.pwa",
    color: "bg-[#E878A8]",
    accentHex: "#E878A8",
    desc: "Offline-first sourcing copilot: a local open-weight model identifies an item, plain code decides the max offer.",
    fullDesc: "An offline-first copilot for resellers. Photograph an item, and Gemma 3 running locally through Ollama identifies it and drafts listing copy. Deterministic, unit-tested TypeScript then does the fee math, comps statistics and max-offer verdict (Buy / Maybe / Pass), with no model involved. It works offline as a PWA, and every scan records which step ran where and whether anything left the device.",
    tags: ["TypeScript", "Node.js", "Ollama", "Gemma 3", "PWA"],
    categories: ["AI", "Mobile"],
    githubUrl: "https://github.com/ItsPriyamSri/sourcerer",
    liveUrl: "https://sourcerer-ochre.vercel.app/",
    imgSrc: "/Sourcerer.png"
  },
  {
    name: "MetaFor",
    badge: "2nd @ Avinya",
    windowLabel: "metafor.app",
    color: "bg-[#F7D046]",
    accentHex: "#F7D046",
    desc: "AI learning game that teaches any topic through analogies from your own interests, then makes you explain it back.",
    fullDesc: "Won 2nd place at Avinya 2K26, IIT Kanpur. MetaFor is an AI learning game for Indian students, built as a React PWA on Firebase. Each lesson starts from an analogy built on the learner's own interests (cricket, anime, cooking), then shows the real explanation and where the analogy breaks. The learner teaches the concept back, typed or spoken, Feynman-style. Weak spots turn into villains to defeat, and a 7-day world map schedules review. It runs in Hindi, English and Hinglish. Firebase Cloud Functions use Genkit to call Gemini, fall back to Groq automatically if Gemini fails, and screen learner input for prompt injection with Llama Prompt Guard.",
    tags: ["React", "TypeScript", "Firebase", "Gemini API", "Genkit", "Groq", "Zustand", "TanStack Query"],
    categories: ["AI", "Full-Stack"],
    githubUrl: "https://github.com/ItsPriyamSri/MetaFor",
    liveUrl: "https://metafor-aviniya.web.app/",
    imgSrc: "/MetaFor.png"
  },
  {
    name: "Project SHIELD",
    badge: "3rd @ HackCBS",
    windowLabel: "project-shield",
    color: "bg-[#A78BFA]",
    accentHex: "#A78BFA",
    desc: "AI copyright-protection platform that hunts copies across 17 platforms and drafts DMCA notices.",
    fullDesc: "Won 3rd place at HackCBS 8.0 as a two-person team. Uploads go through a 5-stage scan pipeline: Gemini Vision profiles the asset, Perplexity runs site-scoped searches across 17 platforms, Gemini scores each match for similarity (70+ counts as a violation), matches are ranked into 4 risk tiers, and Gemini drafts a DMCA notice for each violation.",
    tags: ["Next.js", "TypeScript", "FastAPI", "MongoDB", "Redis", "WebSockets", "Gemini API", "Perplexity API"],
    categories: ["AI", "Full-Stack"],
    githubUrl: "https://github.com/ItsPriyamSri/Project-SHIELD",
    liveUrl: "https://project-shield-delta.vercel.app/",
    imgSrc: "/Project-SHIELD.png"
  },
  {
    name: "AetherLearn",
    badge: "Top 105 @ GSC",
    windowLabel: "aetherlearn",
    color: "bg-[#FB923C]",
    accentHex: "#FB923C",
    desc: "AI learning platform aggregating 1,000+ resources with Gemini-generated quizzes. Top 105 in Google Solution Challenge India.",
    fullDesc: "Led a 4-member team to the national Top 105 of Google Solution Challenge India 2025. AetherLearn aggregates 1,000+ learning resources behind a universal search (Google Custom Search API) and generates quizzes and flashcards with Gemini. Containerized with Docker and hosted on Google Cloud Run.",
    tags: ["React", "MongoDB", "Gemini API", "Docker", "Google Cloud"],
    categories: ["AI", "Full-Stack"],
    githubUrl: "https://github.com/ItsPriyamSri/Aether-Learn",
    liveUrl: "https://itspriyamsri.github.io/Aether-Learn/",
    imgSrc: "/Aether-Learn.png"
  }
];

const SANDBOX_PROJECTS: Project[] = [
  {
    name: "RapidRX",
    badge: "Flutter",
    color: "bg-[#DDF4FD]",
    accentHex: "#5BB4E5",
    desc: "Prescription agent that never guesses a dose: cross-checks four sources, offline-first, Hindi + English.",
    fullDesc: "Built by Team AfterBurners at the Hack-e-Awadh hackathon (UP AI Labs, Lucknow). RapidRX reads a prescription without ever guessing a dose. It checks four sources against each other: what the doctor said, the prescription photo, the printed pharmacy bill and the chemist's note. A fixed-rule merge engine marks each medicine green, yellow or red, and a person decides wherever the sources disagree. The printed bill is read on the phone with ML Kit, and handwriting goes to Gemini only with consent. It works offline, in Hindi and English, and has 271 tests.",
    tags: ["Flutter", "Dart", "ML Kit", "Gemini"],
    categories: ["AI", "Mobile"],
    githubUrl: "https://github.com/ItsPriyamSri/RapidRX"
  },
  {
    name: "Second Click",
    badge: "WebMCP",
    color: "bg-[#E6FEEA]",
    accentHex: "#5FD974",
    desc: "WebMCP demo: you and an AI agent share a trap-filled download page. The agent exposes the traps; only you can start the download.",
    fullDesc: "A deliberately hostile download page, with walls, fake buttons and a second-click URL, shared between you and an AI agent in the same tab. The page registers 10 WebMCP site tools through document.modelContext.registerTool, so the agent can peel back overlays and paint which click is real and where it actually leads, right in your session. Only the human can start the (dummy) download.",
    tags: ["TypeScript", "Vite", "WebMCP", "AI Agents"],
    categories: ["AI"],
    githubUrl: "https://github.com/ItsPriyamSri/second-click",
    liveUrl: "https://itspriyamsri.github.io/second-click/"
  },
  {
    name: "InterviewOS",
    badge: "AI Agent",
    color: "bg-[#FDE7F0]",
    accentHex: "#E878A8",
    desc: "Interview-prep agent that researches a role, builds a cited evidence ledger and checks it against your resume.",
    fullDesc: "An interview-prep agent built on the open-source TrueForge agent harness. Given a company, role, job description and optional resume, it researches real interview expectations on the web, records every finding in a cited evidence ledger, compares that against your resume, and publishes a prep workspace (brief, gaps, plan) only after you approve. It uses dynamic subagents for role, interview-loop and DSA research, plus a custom MCP server.",
    tags: ["JavaScript", "Python", "MCP", "AI Agents"],
    categories: ["AI"],
    githubUrl: "https://github.com/ItsPriyamSri/interviewos"
  },
  {
    name: "Lazy Susan",
    badge: "AI Agent",
    color: "bg-[#FFF9E5]",
    accentHex: "#F7D046",
    desc: "Fills a web form from a folder of documents, and refuses to write any value it can't point to.",
    fullDesc: "Point it at a folder of PDFs, Word files and text notes. It opens the form in a browser with Playwright, types only what the documents can prove, and asks you for the rest. Every filled field has a Show me button that draws a box around the source words. Each field gets one of five verdicts: filled, asked, conflict, expired or unreadable. Nothing is submitted for you.",
    tags: ["TypeScript", "Python", "Playwright", "Ollama"],
    categories: ["AI"],
    githubUrl: "https://github.com/ItsPriyamSri/lazy-susan"
  },
  {
    name: "SprintFlow",
    badge: "Used by 5+ Teams",
    color: "bg-[#F3E8FF]",
    accentHex: "#A78BFA",
    desc: "Scrum + Kanban platform that turns Excel task workbooks into live sprint boards. Rolled out to 5+ teams at GETI.",
    fullDesc: "Built during my AI internship at GETI. SprintFlow converts teams' Excel task workbooks into live sprint boards, backlog and capacity views, and was rolled out to 5+ internal teams, including IT and non-technical staff. It's a Turborepo monorepo with a Next.js frontend and an Express + Prisma + PostgreSQL backend, secured with JWT auth, Argon2 password hashing and Zod validation, and deployed with Docker.",
    tags: ["Next.js", "Express", "Prisma", "PostgreSQL", "Turborepo", "Docker"],
    categories: ["Full-Stack"],
    githubUrl: "https://github.com/ItsPriyamSri/Sprint-Flow"
  },
  {
    name: "Milegi",
    badge: "Full-Stack",
    color: "bg-[#FFEDD5]",
    accentHex: "#FB923C",
    desc: "Prototype of UP's Saksham scholarship workflow where no case can sit without a named owner and a deadline.",
    fullDesc: "Built for Build What Moves India (2026). An independent prototype of Uttar Pradesh's Saksham scholarship service, covering student, institute and district-officer stages. Its core rule, that a case can never sit in a stage without a named owner and a deadline, is enforced in code. Drafts autosave on every keystroke, and fees come from the college's published data instead of being typed in. Synthetic data only; not a government site.",
    tags: ["Next.js", "React", "TypeScript", "PostgreSQL"],
    categories: ["Full-Stack"],
    githubUrl: "https://github.com/ItsPriyamSri/milegi",
    liveUrl: "https://milegi.vercel.app"
  },
  {
    name: "Cadence",
    badge: "PWA",
    color: "bg-[#DDF4FD]",
    accentHex: "#5BB4E5",
    desc: "Mobile-first productivity PWA: tasks, a time-blocked calendar, habits, notes and a focus timer.",
    fullDesc: "A personal daily driver built as an installable, mobile-first PWA. It has tasks, a drag-and-drop day calendar, habits (a habit is just a repeating task, so completing it anywhere is one write), autosaving notes with goals, and a single live focus timer. Updates are optimistic with Zustand and sync through Firebase Auth and Firestore. Light, dark and AMOLED themes.",
    tags: ["Next.js", "React", "Zustand", "Firebase", "PWA"],
    categories: ["Full-Stack", "Mobile"],
    githubUrl: "https://github.com/ItsPriyamSri/Cadence",
    liveUrl: "https://cadence-tasks.vercel.app"
  },
  {
    name: "Saksham AI",
    badge: "SIH Qualifier",
    color: "bg-[#E6FEEA]",
    accentHex: "#5FD974",
    desc: "AI internship recommender for the PM Internship Scheme, with voice-enabled onboarding for first-generation students.",
    fullDesc: "Saksham (\"capable\" in Hindi) recommends internships under the PM Internship Scheme to rural and underserved students who find existing portals hard to use. Voice-enabled, multilingual profile onboarding feeds the recommendation engine, and the app ships as an accessible PWA. A team project that qualified at the college level of Smart India Hackathon 2025.",
    tags: ["Next.js", "Express", "MongoDB", "PWA"],
    categories: ["AI", "Full-Stack"],
    githubUrl: "https://github.com/ItsPriyamSri/Saksham-AI",
    liveUrl: "https://saksham-ai-inky.vercel.app/"
  }
];

const ALL_PROJECTS: Project[] = [...MAIN_PROJECTS, ...SANDBOX_PROJECTS];

const SKILL_MATCH_ALIASES: Record<string, string[]> = {
  "MCP & Tool Calling": ["mcp", "tool-calling"],
  "Gemini / OpenAI / Claude APIs": ["gemini"],
  "RAG": ["vector search", "objectbox", "embedding"],
  "C++": ["c++ (jni)"]
};

function projectMatchesSkill(project: Project, skill: string): boolean {
  const needles = [skill.toLowerCase(), ...(SKILL_MATCH_ALIASES[skill] ?? [])];
  const haystack = `${project.tags.join(' ')} ${project.desc} ${project.fullDesc}`.toLowerCase();
  return needles.some((needle) => haystack.includes(needle));
}

// --- Hooks ---

const useTypewriter = (words: string[], speed: number = 100, delay: number = 2000) => {
  const [index, setIndex] = useState(0);
  const [subIndex, setSubIndex] = useState(0);
  const [reverse, setReverse] = useState(false);

  useEffect(() => {
    if (subIndex === words[index].length + 1 && !reverse) {
      const timeout = setTimeout(() => setReverse(true), delay);
      return () => clearTimeout(timeout);
    }

    if (subIndex === 0 && reverse) {
      const timeout = setTimeout(() => {
        setReverse(false);
        setIndex((prev) => (prev + 1) % words.length);
      }, 0);
      return () => clearTimeout(timeout);
    }

    const timeout = setTimeout(() => {
      setSubIndex((prev) => prev + (reverse ? -1 : 1));
    }, reverse ? 50 : speed);

    return () => clearTimeout(timeout);
  }, [subIndex, index, reverse, words, speed, delay]);

  return words[index].substring(0, subIndex);
};

const useActiveSection = () => {
  const [activeSection, setActiveSection] = useState<string>('hero');

  useEffect(() => {
    const handleScroll = () => {
      const scrollPosition = window.scrollY + window.innerHeight / 3;

      for (const section of [...SCROLL_SECTIONS].reverse()) {
        const element = document.getElementById(section.id);
        if (element) {
          const rect = element.getBoundingClientRect();
          if (rect.top + window.scrollY <= scrollPosition) {
            setActiveSection(section.id);
            break;
          }
        }
      }
    };

    window.addEventListener('scroll', handleScroll, { passive: true });
    handleScroll();
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  return activeSection;
};

// --- Animation Variants ---

const containerVariants = {
  hidden: { opacity: 0 },
  visible: {
    opacity: 1,
    transition: {
      staggerChildren: 0.08
    }
  }
} as const;

const itemVariants = {
  hidden: { opacity: 0, y: 20 },
  visible: {
    opacity: 1,
    y: 0,
    transition: { type: "spring", stiffness: 300, damping: 24 }
  }
} as const;

const revealVariants = {
  hidden: { opacity: 0, y: 28 },
  visible: {
    opacity: 1,
    y: 0,
    transition: { duration: 0.55, ease: "easeOut" }
  }
} as const;

const TACTILE_BUTTON_TAP = {
  x: 2,
  y: 2,
  boxShadow: "1px 1px 0px #000000"
} as const;

// --- Reusable Components ---

const SectionWrapper: React.FC<{ children: React.ReactNode; className?: string; id?: string }> = ({ children, className = "", id }) => (
  <m.section
    id={id}
    initial="hidden"
    whileInView="visible"
    viewport={{ once: true, margin: "-80px" }}
    variants={revealVariants}
    className={`scroll-mt-20 ${className}`}
  >
    {children}
  </m.section>
);

const SectionHeader: React.FC<{
  eyebrow: string;
  title: string;
  barColor: string;
  className?: string;
}> = ({ eyebrow, title, barColor, className = "mb-16" }) => (
  <div className={`flex flex-col items-center ${className}`}>
    <span className="px-3 py-1 mb-3 bg-white border-2 border-black rounded-full font-mono text-[11px] font-bold uppercase tracking-widest text-black/80 shadow-[2px_2px_0px_#000000]">
      {eyebrow}
    </span>
    <h2 className="text-4xl md:text-5xl font-outfit font-bold text-black mb-4 text-center">{title}</h2>
    <div className={`h-2 w-24 ${barColor} border-2 border-black rounded-full shadow-[2px_2px_0px_#000000]`}></div>
  </div>
);

const BrutalistCard: React.FC<{
  children: React.ReactNode;
  className?: string;
  bgColor?: string;
  hasMockup?: boolean;
  imgSrc?: string;
  imgAlt?: string;
  windowLabel?: string;
  interactive?: boolean;
  layoutId?: string;
}> = ({
  children,
  className = "",
  bgColor = "bg-white",
  hasMockup = false,
  imgSrc,
  imgAlt = "Project Mockup",
  windowLabel,
  interactive = true,
  layoutId
}) => (
  <m.div
    layoutId={layoutId}
    whileHover={{ x: -2, y: -2, boxShadow: "8px 8px 0px #000000" }}
    whileTap={interactive ? { x: 3, y: 3, boxShadow: "2px 2px 0px #000000" } : undefined}
    transition={{ type: "spring", stiffness: 420, damping: 26 }}
    className={`p-6 border-2 border-black rounded-xl shadow-[6px_6px_0px_#000000] text-black ${bgColor} ${className}`}
  >
    {hasMockup && (
      <div className="relative group/mockup overflow-hidden border-2 border-black rounded-lg mb-6 shadow-inner bg-white/40">
        {/* macOS Style Window Header */}
        <div className="h-6 bg-white/90 border-b-2 border-black flex items-center px-3 gap-1.5">
          <div className="w-2.5 h-2.5 rounded-full bg-[#FF5F56] border border-black/20"></div>
          <div className="w-2.5 h-2.5 rounded-full bg-[#FFBD2E] border border-black/20"></div>
          <div className="w-2.5 h-2.5 rounded-full bg-[#27C93F] border border-black/20"></div>
          {windowLabel && (
            <span className="ml-auto font-mono text-[10px] font-bold text-black/45 truncate">
              {windowLabel}
            </span>
          )}
        </div>

        <div className="aspect-video flex items-center justify-center overflow-hidden bg-gray-50/50">
          {imgSrc ? (
            <img
              src={imgSrc}
              alt={imgAlt}
              loading="lazy"
              decoding="async"
              className="w-full h-full object-cover transition-transform duration-500 group-hover/mockup:scale-105"
            />
          ) : (
            <span className="text-black/30 font-black text-xl uppercase tracking-tighter italic">Mockup Placeholder</span>
          )}
        </div>
      </div>
    )}
    {children}
  </m.div>
);

const PastelCard: React.FC<{
  children: React.ReactNode;
  className?: string;
  bgColor?: string;
}> = ({ children, className = "", bgColor = "bg-blue-50/50" }) => (
  <div className={`p-8 rounded-[2rem] ${bgColor} ${className}`}>
    {children}
  </div>
);

const SkillPill: React.FC<{
  name: string;
  hoverBg: string;
  index: number;
  isMatched: boolean;
  isActive: boolean;
  onSelect?: (skill: string) => void;
}> = ({ name, hoverBg, index, isMatched, isActive, onSelect }) => {
  const tilt = index % 2 === 0 ? -1.5 : 1.5;

  if (isMatched && onSelect) {
    return (
      <m.button
        type="button"
        onClick={() => onSelect(name)}
        whileHover={{ y: -3, rotate: tilt, backgroundColor: hoverBg, boxShadow: "5px 5px 0px #000000" }}
        whileTap={{ y: 1, scale: 0.96, boxShadow: "1px 1px 0px #000000" }}
        transition={{ type: "spring", stiffness: 450, damping: 24 }}
        title={`Filter projects by ${name}`}
        className={`px-4 py-2 border-2 border-black rounded-xl text-sm font-bold font-jakarta shadow-[3px_3px_0px_#000000] cursor-pointer transition-colors ${
          isActive ? 'bg-[#F7D046] text-black' : 'bg-white text-black'
        }`}
      >
        {name}
      </m.button>
    );
  }

  return (
    <m.span
      whileHover={{ y: -3, rotate: tilt, backgroundColor: hoverBg, boxShadow: "5px 5px 0px #000000" }}
      whileTap={{ y: 1, scale: 0.96, boxShadow: "1px 1px 0px #000000" }}
      transition={{ type: "spring", stiffness: 450, damping: 24 }}
      className="px-4 py-2 bg-white border-2 border-black rounded-xl text-sm font-bold font-jakarta shadow-[3px_3px_0px_#000000] cursor-default"
    >
      {name}
    </m.span>
  );
};

const CopyEmailButton: React.FC<{
  className?: string;
  roundedClass?: string;
  label?: string;
}> = ({ className = "", roundedClass = "rounded-xl", label = "Copy Email" }) => {
  const [copied, setCopied] = useState(false);
  const timerRef = useRef<number | null>(null);

  useEffect(() => {
    return () => {
      if (timerRef.current !== null) window.clearTimeout(timerRef.current);
    };
  }, []);

  const handleCopy = async () => {
    try {
      await navigator.clipboard.writeText(EMAIL_ADDRESS);
      setCopied(true);
      if (timerRef.current !== null) window.clearTimeout(timerRef.current);
      timerRef.current = window.setTimeout(() => setCopied(false), 2000);
    } catch {
      window.location.href = `mailto:${EMAIL_ADDRESS}`;
    }
  };

  return (
    <m.button
      type="button"
      onClick={handleCopy}
      whileHover={{ x: -2, y: -2, boxShadow: "6px 6px 0px #000000" }}
      whileTap={TACTILE_BUTTON_TAP}
      transition={{ type: "spring", stiffness: 420, damping: 25 }}
      aria-label={copied ? "Email copied to clipboard" : `Copy ${EMAIL_ADDRESS}`}
      className={`inline-flex items-center gap-2 border-2 border-black ${roundedClass} font-bold font-jakarta shadow-[4px_4px_0px_#000000] transition-colors ${
        copied ? 'bg-[#5FD974] text-black' : 'bg-white text-black'
      } ${className}`}
    >
      {copied ? <Check size={18} /> : <Copy size={18} />}
      <span>{copied ? "Copied!" : label}</span>
    </m.button>
  );
};

// --- Section Components ---

const ScrollProgressBar = () => {
  const { scrollYProgress } = useScroll();
  const scaleX = useSpring(scrollYProgress, { stiffness: 260, damping: 30, restDelta: 0.001 });

  return (
    <m.div
      style={{ scaleX }}
      aria-hidden="true"
      className="fixed top-0 left-0 right-0 h-1 bg-[#4285F4] origin-left z-[60] pointer-events-none"
    />
  );
};

const Navbar: React.FC<{
  activeSection: string;
  onOpenPalette: () => void;
}> = ({ activeSection, onOpenPalette }) => {
  const navLinks = [
    { label: "Home", href: "#", matchIds: ['hero'] },
    { label: "Skills", href: "#skills", matchIds: ['skills'], hideOnTiny: true },
    { label: "Work", href: "#projects", matchIds: ['projects'] },
    { label: "Experience", href: "#experience", matchIds: ['experience', 'certifications'] }
  ];

  return (
    <nav className="fixed top-0 left-0 right-0 z-50 px-3 sm:px-6 py-4">
      <div className="container mx-auto max-w-6xl">
        <div className="bg-white/80 backdrop-blur-xl border-2 border-black rounded-full px-3 sm:px-6 py-2.5 sm:py-3 flex justify-between items-center shadow-[4px_4px_0px_#000000]">
          <a href="#" className="flex items-center gap-2 shrink-0">
            <div className="w-8 h-8 rounded-lg bg-[#4285F4] border-2 border-black flex items-center justify-center text-white font-bold shadow-[2px_2px_0px_#000000]">PS</div>
            <span className="font-outfit font-bold text-black hidden sm:block tracking-tight">ItsPriyamSri</span>
          </a>

          <div className="flex items-center gap-2 sm:gap-4 text-xs sm:text-sm font-jakarta font-bold text-black">
            {navLinks.map((link) => {
              const isActive = link.matchIds.includes(activeSection);
              return (
                <a
                  key={link.label}
                  href={link.href}
                  className={`relative px-2.5 py-1 rounded-full transition-colors ${
                    link.hideOnTiny ? 'hidden sm:inline-block' : ''
                  } ${isActive ? 'text-black' : 'hover:text-[#4285F4]'}`}
                >
                  {isActive && (
                    <m.span
                      layoutId="nav-active-pill"
                      transition={{ type: "spring", stiffness: 380, damping: 30 }}
                      className="absolute inset-0 bg-[#F7D046] border-2 border-black rounded-full -z-10 shadow-[2px_2px_0px_#000000]"
                    />
                  )}
                  {link.label}
                </a>
              );
            })}

            <m.button
              type="button"
              onClick={onOpenPalette}
              whileHover={{ y: -1 }}
              whileTap={{ scale: 0.96 }}
              aria-label="Open quick jump menu"
              className="hidden md:inline-flex items-center gap-1.5 px-3 py-1.5 bg-slate-100 hover:bg-slate-200 border-2 border-black rounded-full text-xs font-black tracking-wide shadow-[2px_2px_0px_#000000]"
            >
              <Search size={13} />
              <span>⌘K</span>
            </m.button>

            <m.a
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.95 }}
              transition={{ type: "spring", stiffness: 400, damping: 25 }}
              href={`mailto:${EMAIL_ADDRESS}`}
              className="px-3.5 sm:px-5 py-1.5 sm:py-2 bg-[#4285F4] text-white rounded-full border-2 border-black shadow-[2px_2px_0px_#000000] shrink-0"
            >
              Contact
            </m.a>
          </div>
        </div>
      </div>
    </nav>
  );
};

const ScrollIndicator: React.FC<{ activeSection: string }> = ({ activeSection }) => {
  const [hoveredId, setHoveredId] = useState<string | null>(null);

  const scrollTo = (id: string) => {
    const element = document.getElementById(id);
    if (element) {
      element.scrollIntoView({ behavior: 'smooth' });
    }
  };

  return (
    <div className="hidden md:flex fixed right-3 top-1/2 -translate-y-1/2 z-50 flex-col gap-3 pointer-events-auto">
      {SCROLL_SECTIONS.map((section) => {
        const isActive = activeSection === section.id;
        return (
          <div
            key={section.id}
            className="relative flex items-center justify-end"
            onMouseEnter={() => setHoveredId(section.id)}
            onMouseLeave={() => setHoveredId(null)}
          >
            <AnimatePresence>
              {hoveredId === section.id && (
                <m.span
                  initial={{ opacity: 0, x: 8 }}
                  animate={{ opacity: 1, x: 0 }}
                  exit={{ opacity: 0, x: 8 }}
                  transition={{ duration: 0.15 }}
                  className="mr-3 px-2.5 py-1 bg-white border-2 border-black rounded-lg text-[11px] font-jakarta font-black uppercase tracking-wider text-black shadow-[2px_2px_0px_#000000] whitespace-nowrap pointer-events-none"
                >
                  {section.label}
                </m.span>
              )}
            </AnimatePresence>
            <button
              type="button"
              onClick={() => scrollTo(section.id)}
              title={section.label}
              aria-label={`Scroll to ${section.label}`}
              className={`w-2.5 rounded-full transition-all duration-300 ease-[cubic-bezier(0.16,1,0.3,1)] ${
                isActive
                  ? `h-10 ${section.color} border-2 border-black shadow-[2px_2px_0px_#000000]`
                  : 'h-2.5 bg-black/25 hover:bg-black/60'
              }`}
            />
          </div>
        );
      })}
    </div>
  );
};

const Hero = () => {
  const mouseX = useMotionValue(-300);
  const mouseY = useMotionValue(-300);

  function handleMouseMove({ currentTarget, clientX, clientY }: React.MouseEvent) {
    const { left, top } = currentTarget.getBoundingClientRect();
    mouseX.set(clientX - left);
    mouseY.set(clientY - top);
  }

  const typewriterText = useTypewriter([
    "Priyam Srivastava.",
    "a Full-Stack Developer.",
    "a Mobile App Developer.",
    "an AI Engineer."
  ]);

  return (
    <section
      id="hero"
      onMouseMove={handleMouseMove}
      className="min-h-[95vh] flex flex-col items-center justify-center text-center px-6 pt-32 pb-20 relative overflow-hidden bg-slate-50 border-b-4 border-black"
    >
      {/* Subtle Always-Visible Base Grid for Mobile & Ambient Depth */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 z-0"
        style={{
          backgroundImage:
            "linear-gradient(to right, rgba(66, 133, 244, 0.08) 1px, transparent 1px), linear-gradient(to bottom, rgba(66, 133, 244, 0.08) 1px, transparent 1px)",
          backgroundSize: "40px 40px"
        }}
      />

      {/* Spotlight Grid Reveal Layer - Punchier Physics */}
      <m.div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 z-0"
        style={{
          backgroundImage:
            "linear-gradient(to right, rgba(66, 133, 244, 0.34) 1.5px, transparent 1.5px), linear-gradient(to bottom, rgba(66, 133, 244, 0.34) 1.5px, transparent 1.5px)",
          backgroundSize: "40px 40px",
          backgroundColor: "rgba(66, 133, 244, 0.05)",
          maskImage: useMotionTemplate`radial-gradient(210px circle at ${mouseX}px ${mouseY}px, rgba(0,0,0,1) 0%, rgba(0,0,0,0.4) 40%, rgba(0,0,0,0) 100%)`,
          WebkitMaskImage: useMotionTemplate`radial-gradient(210px circle at ${mouseX}px ${mouseY}px, rgba(0,0,0,1) 0%, rgba(0,0,0,0.4) 40%, rgba(0,0,0,0) 100%)`
        }}
      />

      <m.div
        variants={containerVariants}
        initial="hidden"
        animate="visible"
        className="z-10 max-w-5xl pointer-events-none"
      >
        <m.div variants={itemVariants} className="mb-8 pointer-events-auto">
          <span
            className="inline-flex items-center gap-2.5 px-4 py-1.5 text-xs font-black tracking-[0.16em] text-black uppercase bg-[#F7D046] border-2 border-black rounded-full font-jakarta shadow-[3px_3px_0px_#000000] hover:-translate-y-0.5 hover:shadow-[4px_4px_0px_#000000] transition-all cursor-default"
          >
            <span className="relative flex h-2.5 w-2.5 shrink-0" aria-hidden="true">
              <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-[#5FD974] opacity-75"></span>
              <span className="relative inline-flex rounded-full h-2.5 w-2.5 bg-[#5FD974] border border-black"></span>
            </span>
            Open to SWE / AI Internships &amp; Full-Time Roles
          </span>
        </m.div>

        <m.h1
          variants={itemVariants}
          className="text-5xl md:text-8xl font-outfit font-bold text-black mb-8 leading-[1] tracking-tighter"
        >
          <span className="block text-3xl sm:text-4xl md:text-6xl font-semibold text-black/80 mb-2 tracking-tight">Hi, I am</span>
          <span className="block text-[#4285F4] min-h-[2.1em] sm:min-h-[1.08em]">
            {typewriterText}
            <span aria-hidden="true" className="inline-block w-[4px] md:w-[6px] h-[0.8em] bg-[#4285F4] align-baseline ml-1.5 animate-pulse" />
          </span>
        </m.h1>

        <m.p
          variants={itemVariants}
          className="text-xl md:text-2xl font-jakarta font-semibold text-gray-600 mb-12 max-w-3xl mx-auto leading-relaxed"
        >
          I build full-stack web apps, mobile apps and AI products — from{' '}
          <span className="text-black font-bold underline decoration-[#5BB4E5] decoration-2 underline-offset-4">Next.js</span>{' '}
          and{' '}
          <span className="text-black font-bold underline decoration-[#5FD974] decoration-2 underline-offset-4">FastAPI</span>{' '}
          backends to LLMs running{' '}
          <span className="text-black font-bold underline decoration-[#E878A8] decoration-2 underline-offset-4">fully on-device</span>.{' '}
          I care about shipping things that work at every layer.
        </m.p>

        <m.div
          variants={itemVariants}
          className="flex flex-wrap justify-center gap-6 pointer-events-auto"
        >
          <m.a
            whileHover={{ x: -2, y: -2, boxShadow: "8px 8px 0px #000000" }}
            whileTap={TACTILE_BUTTON_TAP}
            transition={{ type: "spring", stiffness: 400, damping: 25 }}
            href="https://github.com/itspriyamsri"
            target="_blank"
            rel="noopener noreferrer"
            className="px-10 py-4 bg-[#4285F4] text-white border-2 border-black rounded-xl font-bold font-jakarta flex items-center gap-3 shadow-[4px_4px_0px_#000000]"
          >
            <Github size={22} /> View GitHub
          </m.a>
          <m.a
            whileHover={{ x: -2, y: -2, boxShadow: "8px 8px 0px #000000" }}
            whileTap={TACTILE_BUTTON_TAP}
            transition={{ type: "spring", stiffness: 400, damping: 25 }}
            href={RESUME_URL}
            target="_blank"
            rel="noopener noreferrer"
            className="px-10 py-4 bg-[#F7D046] text-black border-2 border-black rounded-xl font-bold font-jakarta flex items-center gap-3 shadow-[4px_4px_0px_#000000]"
          >
            <Download size={22} /> Resume
          </m.a>
          <m.a
            whileHover={{ x: -2, y: -2, boxShadow: "8px 8px 0px #000000" }}
            whileTap={TACTILE_BUTTON_TAP}
            transition={{ type: "spring", stiffness: 400, damping: 25 }}
            href="https://linkedin.com/in/itspriyamsri"
            target="_blank"
            rel="noopener noreferrer"
            className="px-10 py-4 bg-white text-black border-2 border-black rounded-xl font-bold font-jakarta flex items-center gap-3 shadow-[4px_4px_0px_#000000]"
          >
            <Linkedin size={22} /> LinkedIn
          </m.a>
        </m.div>
      </m.div>
    </section>
  );
};

const LINUX_STICKER_QUIPS = [
  "I use Linux btw",
  "Ships from localhost",
  "Works on my machine ✓"
] as const;

const TheJourney = () => {
  const [quipIdx, setQuipIdx] = useState(0);
  const rawX = useMotionValue(0);
  const rawY = useMotionValue(0);
  const springConfig = { stiffness: 180, damping: 20 };
  const smoothX = useSpring(rawX, springConfig);
  const smoothY = useSpring(rawY, springConfig);
  const frameX = useTransform(smoothX, [-1, 1], [-6, 6]);
  const frameY = useTransform(smoothY, [-1, 1], [-6, 6]);
  const stickerX = useTransform(smoothX, [-1, 1], [10, -10]);
  const stickerY = useTransform(smoothY, [-1, 1], [10, -10]);

  function handlePortraitMove({ currentTarget, clientX, clientY }: React.MouseEvent) {
    const rect = currentTarget.getBoundingClientRect();
    const nx = ((clientX - rect.left) / rect.width) * 2 - 1;
    const ny = ((clientY - rect.top) / rect.height) * 2 - 1;
    rawX.set(nx);
    rawY.set(ny);
  }

  function handlePortraitLeave() {
    rawX.set(0);
    rawY.set(0);
  }

  return (
    <SectionWrapper id="journey" className="py-24 px-6 sm:px-12 container mx-auto">
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-center">
        <div className="space-y-8">
          <div className="text-center space-y-5">
            <span className="inline-block px-3 py-1 bg-white border-2 border-black rounded-full font-mono text-[11px] font-bold uppercase tracking-widest text-black/80 shadow-[2px_2px_0px_#000000]">
              01 · ABOUT
            </span>
            <h2 className="text-5xl md:text-6xl font-outfit font-bold text-black tracking-tight leading-none">
              The <span className="text-[#E878A8]">Journey</span>
            </h2>
            <p className="text-xl font-jakarta text-gray-800 leading-relaxed max-w-3xl mx-auto">
              B.Tech CSE at SRMCEM (AKTU), graduating 2027. I build full-stack web apps, mobile apps and AI products, from APIs and databases to LLMs running on a phone. I'm a Fellow at Lucknow AI Labs, where I work on Loki LLM and built Lucknow Live Events, and I was an AI Intern at GETI. I led GDG on Campus SRMCEM, running 15+ events and co-organizing a city-wide hackathon across 6 venues.
            </p>
          </div>
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 pt-4">
            {[
              { title: "🥈 2nd Place @ Avinya 2K26", sub: "IIT Kanpur", color: "bg-[#FFF0F0]" },
              { title: "🥉 3rd Place @ HackCBS 8.0", sub: "As a two-person team", color: "bg-[#DDF4FD]" },
              { title: "🌐 Top 105 @ Solution Challenge", sub: "Google Solution Challenge India 2025", color: "bg-[#E6FEEA]" },
              { title: "🧠 Fellow @ Lucknow AI Labs", sub: "On-device AI · Open source", color: "bg-[#FEFCE8]" }
            ].map((metric, i) => (
              <m.div
                key={i}
                whileHover={{ x: -2, y: -2, boxShadow: "5px 5px 0px #000000" }}
                transition={{ type: "spring", stiffness: 420, damping: 24 }}
                className={`${metric.color} px-6 py-4 rounded-full border-2 border-black flex flex-col items-center justify-center text-center shadow-[3px_3px_0px_#000000]`}
              >
                <span className="font-outfit font-bold text-base text-black leading-tight">{metric.title}</span>
                <span className="font-jakarta text-[10px] font-bold uppercase tracking-wider text-gray-600 mt-1">{metric.sub}</span>
              </m.div>
            ))}
          </div>
        </div>

        <m.div
          initial={{ rotate: 0 }}
          whileInView={{ rotate: 2 }}
          viewport={{ once: true }}
          transition={{ duration: 0.5 }}
          onMouseMove={handlePortraitMove}
          onMouseLeave={handlePortraitLeave}
          className="relative group max-w-[85%] mx-auto"
        >
          <m.div
            style={{ x: frameX, y: frameY }}
            className="aspect-square border-4 border-black rounded-[2.5rem] shadow-[12px_12px_0px_#000000] overflow-hidden bg-[#F7D046]"
          >
            <img
              src="/Priyam-pic.jpeg"
              alt="Priyam Srivastava"
              loading="lazy"
              decoding="async"
              className="w-full h-full object-cover group-hover:scale-[1.03] transition-transform duration-500"
            />
          </m.div>
          <m.button
            type="button"
            onClick={() => setQuipIdx((prev) => (prev + 1) % LINUX_STICKER_QUIPS.length)}
            style={{ x: stickerX, y: stickerY }}
            whileHover={{ scale: 1.06, rotate: -4 }}
            whileTap={{ scale: 0.94 }}
            aria-label="Toggle developer sticker note"
            className="absolute -bottom-4 -left-3 md:-left-10 bg-[#F7D046] px-4 py-3 border-4 border-black rounded-2xl shadow-[8px_8px_0px_#000000] -rotate-6 z-10 max-w-[185px] text-center cursor-pointer"
          >
            <span className="text-3xl block mb-1">🐧</span>
            <m.p
              key={quipIdx}
              initial={{ opacity: 0, y: 4 }}
              animate={{ opacity: 1, y: 0 }}
              className="font-outfit font-bold text-base text-black leading-snug normal-case"
            >
              {LINUX_STICKER_QUIPS[quipIdx]}
            </m.p>
          </m.button>
        </m.div>
      </div>
    </SectionWrapper>
  );
};

const SKILL_CATEGORIES = [
  {
    title: "Full-Stack Web",
    icon: <Layers size={28} />,
    color: "bg-[#DDF4FD]",
    hoverBg: "#BAE6FD",
    skills: ["React", "Next.js", "TypeScript", "Node.js", "Express", "FastAPI", "Prisma", "Tailwind CSS"]
  },
  {
    title: "Mobile",
    icon: <Smartphone size={28} />,
    color: "bg-[#E6FEEA]",
    hoverBg: "#BBF7D0",
    skills: ["Flutter", "Dart", "Riverpod", "React Native", "C++ (JNI)", "ObjectBox", "ML Kit", "Firebase", "PWA"]
  },
  {
    title: "AI Engineering",
    icon: <Zap size={28} />,
    color: "bg-[#FFF0F0]",
    hoverBg: "#FECDD3",
    skills: ["llama.cpp", "ONNX Runtime", "Ollama", "RAG", "MCP & Tool Calling", "Gemini / OpenAI / Claude APIs", "LLM-as-judge Evals", "Whisper / TTS"]
  },
  {
    title: "Data & Tools",
    icon: <Terminal size={28} />,
    color: "bg-[#FEFCE8]",
    hoverBg: "#FEF08A",
    skills: ["Python", "C++", "PostgreSQL", "MongoDB", "Docker", "GitHub Actions", "Linux", "Git"]
  }
];

const TechnicalExpertise: React.FC<{
  activeSkill: string | null;
  onSelectSkill: (skill: string) => void;
}> = ({ activeSkill, onSelectSkill }) => (
  <SectionWrapper id="skills" className="py-24 px-6 sm:px-10 container mx-auto">
    <SectionHeader eyebrow="02 · STACK" title="Technical Expertise" barColor="bg-[#5FD974]" />

    <m.div
      variants={containerVariants}
      initial="hidden"
      whileInView="visible"
      viewport={{ once: true }}
      className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8"
    >
      {SKILL_CATEGORIES.map((cat, idx) => (
        <m.div key={idx} variants={itemVariants}>
          <PastelCard bgColor={cat.color} className="h-full border-2 border-black shadow-[6px_6px_0px_#000000]">
            <div className="flex items-center gap-3 text-black mb-6">
              <div className="w-11 h-11 bg-white border-2 border-black rounded-xl flex items-center justify-center shadow-[2px_2px_0px_#000000] shrink-0">
                {cat.icon}
              </div>
              <h3 className="font-outfit font-bold text-2xl leading-tight">{cat.title}</h3>
            </div>
            <div className="flex flex-wrap gap-3">
              {cat.skills.map((skill, sIdx) => {
                const hasMatches = ALL_PROJECTS.some((p) => projectMatchesSkill(p, skill));
                return (
                  <SkillPill
                    key={skill}
                    name={skill}
                    hoverBg={cat.hoverBg}
                    index={sIdx}
                    isMatched={hasMatches}
                    isActive={activeSkill === skill}
                    onSelect={onSelectSkill}
                  />
                );
              })}
            </div>
          </PastelCard>
        </m.div>
      ))}
    </m.div>
  </SectionWrapper>
);

const ProjectModal: React.FC<{
  project: Project;
  projectsList: Project[];
  onSelectProject: (project: Project) => void;
  onClose: () => void;
}> = ({ project, projectsList, onSelectProject, onClose }) => {
  const currentIndex = projectsList.findIndex((p) => p.name === project.name);
  const canNavigate = projectsList.length > 1 && currentIndex !== -1;

  const goPrev = () => {
    if (!canNavigate) return;
    const prevIdx = (currentIndex - 1 + projectsList.length) % projectsList.length;
    onSelectProject(projectsList[prevIdx]);
  };

  const goNext = () => {
    if (!canNavigate) return;
    const nextIdx = (currentIndex + 1) % projectsList.length;
    onSelectProject(projectsList[nextIdx]);
  };

  useEffect(() => {
    const previousOverflow = document.body.style.overflow;
    document.body.style.overflow = 'hidden';
    return () => {
      document.body.style.overflow = previousOverflow;
    };
  }, []);

  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
      if (e.key === 'ArrowLeft' && canNavigate) {
        const prevIdx = (currentIndex - 1 + projectsList.length) % projectsList.length;
        onSelectProject(projectsList[prevIdx]);
      }
      if (e.key === 'ArrowRight' && canNavigate) {
        const nextIdx = (currentIndex + 1) % projectsList.length;
        onSelectProject(projectsList[nextIdx]);
      }
    };
    window.addEventListener('keydown', handleKeyDown);
    return () => {
      window.removeEventListener('keydown', handleKeyDown);
    };
  }, [canNavigate, currentIndex, projectsList, onSelectProject, onClose]);

  return (
    <div
      role="dialog"
      aria-modal="true"
      aria-labelledby="project-modal-title"
      className="fixed inset-0 z-[100] flex items-center justify-center p-4 sm:p-6"
    >
      <m.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        exit={{ opacity: 0 }}
        onClick={onClose}
        className="absolute inset-0 bg-black/45 backdrop-blur-sm cursor-pointer"
      />
      <m.div
        layoutId={`project-card-${project.name}`}
        initial={{ opacity: 0, scale: 0.94, y: 16 }}
        animate={{ opacity: 1, scale: 1, y: 0 }}
        exit={{ opacity: 0, scale: 0.94, y: 16 }}
        transition={{ type: "spring", stiffness: 360, damping: 28 }}
        className="relative w-full max-w-2xl bg-white border-4 border-black rounded-2xl shadow-[12px_12px_0px_#000000] overflow-hidden flex flex-col max-h-[90vh]"
        style={{ borderTopColor: project.accentHex, borderTopWidth: '8px' }}
      >
        <div
          className="flex justify-between items-start gap-4 p-6 pb-4 border-b-2 border-black/15"
          style={{ backgroundColor: `${project.accentHex}18` }}
        >
          <div>
            <span className="px-3 py-1 bg-white border-2 border-black text-[10px] font-black rounded-full uppercase tracking-tighter shadow-[2px_2px_0px_#000000] mb-3 inline-block">
              {project.badge}
            </span>
            <h3 id="project-modal-title" className="text-3xl sm:text-4xl font-outfit font-bold text-black leading-tight">
              {project.name}
            </h3>
          </div>
          <div className="flex items-center gap-2 shrink-0">
            {canNavigate && (
              <div className="inline-flex items-center bg-white border-2 border-black rounded-full divide-x-2 divide-black overflow-hidden shadow-[2px_2px_0px_#000000] mr-1">
                <button
                  type="button"
                  onClick={goPrev}
                  aria-label="Previous project"
                  className="p-2 hover:bg-[#F7D046] transition-colors"
                >
                  <ChevronLeft size={16} />
                </button>
                <span className="text-[11px] font-jakarta font-black text-black/75 px-2.5 tabular-nums select-none">
                  {currentIndex + 1}/{projectsList.length}
                </span>
                <button
                  type="button"
                  onClick={goNext}
                  aria-label="Next project"
                  className="p-2 hover:bg-[#F7D046] transition-colors"
                >
                  <ChevronRight size={16} />
                </button>
              </div>
            )}
            <button
              type="button"
              onClick={onClose}
              aria-label="Close modal"
              className="p-2 bg-white hover:bg-[#FF5F56] hover:text-white border-2 border-black rounded-full shadow-[2px_2px_0px_#000000] transition-colors"
            >
              <X size={20} />
            </button>
          </div>
        </div>

        <m.div
          key={project.name}
          initial={{ opacity: 0, y: 8 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.2 }}
          className="p-6 overflow-y-auto modal-scroll"
        >
          {/* Only larger project tiles carry imgSrc */}
          {project.imgSrc && (
            <div className="overflow-hidden border-2 border-black rounded-xl mb-6 bg-gray-50 shadow-[4px_4px_0px_#000000]">
              <div className="h-6 bg-white border-b-2 border-black flex items-center px-3 gap-1.5">
                <div className="w-2.5 h-2.5 rounded-full bg-[#FF5F56] border border-black/20"></div>
                <div className="w-2.5 h-2.5 rounded-full bg-[#FFBD2E] border border-black/20"></div>
                <div className="w-2.5 h-2.5 rounded-full bg-[#27C93F] border border-black/20"></div>
                {project.windowLabel && (
                  <span className="ml-auto font-mono text-[10px] font-bold text-black/45 truncate">
                    {project.windowLabel}
                  </span>
                )}
              </div>
              <div className="aspect-video overflow-hidden">
                <img
                  src={project.imgSrc}
                  alt={`${project.name} preview`}
                  decoding="async"
                  className="w-full h-full object-cover"
                />
              </div>
            </div>
          )}

          <p className="text-lg font-jakarta font-medium text-gray-800 leading-relaxed mb-8">
            {project.fullDesc}
          </p>

          <div className="mb-8">
            <h4 className="text-sm font-outfit font-black uppercase tracking-widest text-black/40 mb-3">Tech Stack</h4>
            <div className="flex flex-wrap gap-2.5">
              {project.tags.map((t) => (
                <span key={t} className="text-xs font-black uppercase tracking-wider px-3 py-1.5 bg-white border-2 border-black rounded-lg shadow-[2px_2px_0px_#000000]">
                  {t}
                </span>
              ))}
            </div>
          </div>

          <div className="flex flex-wrap gap-4 pt-4 border-t-2 border-black/10">
            {project.liveUrl && (
              <m.a
                whileHover={{ x: -2, y: -2, boxShadow: "6px 6px 0px #000000" }}
                whileTap={TACTILE_BUTTON_TAP}
                href={project.liveUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="flex items-center gap-2 px-6 py-3 bg-[#4285F4] text-white font-bold font-jakarta border-2 border-black rounded-xl shadow-[4px_4px_0px_#000000]"
              >
                <Globe size={20} /> {project.liveLabel ?? "Live Demo"}
              </m.a>
            )}
            <m.a
              whileHover={{ x: -2, y: -2, boxShadow: "6px 6px 0px #000000" }}
              whileTap={TACTILE_BUTTON_TAP}
              href={project.githubUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="flex items-center gap-2 px-6 py-3 bg-white text-black font-bold font-jakarta border-2 border-black rounded-xl shadow-[4px_4px_0px_#000000]"
            >
              <Github size={20} /> Repository
            </m.a>
          </div>
        </m.div>
      </m.div>
    </div>
  );
};

const FILTER_OPTIONS: ProjectCategory[] = ['All', 'AI', 'Full-Stack', 'Mobile'];

const LargeProjectCard: React.FC<{
  project: Project;
  onSelect: (project: Project) => void;
}> = ({ project: p, onSelect }) => (
  <div
    role="button"
    tabIndex={0}
    onClick={() => onSelect(p)}
    onKeyDown={(e) => {
      if (e.key === 'Enter' || e.key === ' ') {
        e.preventDefault();
        onSelect(p);
      }
    }}
    className="cursor-pointer h-full group text-left"
  >
    <BrutalistCard
      layoutId={`project-card-${p.name}`}
      bgColor={p.color}
      className="h-full flex flex-col"
      hasMockup={!!p.imgSrc}
      imgSrc={p.imgSrc}
      imgAlt={`${p.name} preview`}
      windowLabel={p.windowLabel}
    >
      <div className="flex justify-between items-start mb-3">
        <h3 className="text-2xl font-outfit font-bold text-black">{p.name}</h3>
        <span className="px-3 py-1 bg-white border-2 border-black text-[10px] font-black rounded-full uppercase tracking-tighter shadow-[2px_2px_0px_#000000] hover:shadow-[4px_4px_0px_#000000] hover:-translate-y-0.5 transition-all whitespace-nowrap ml-2">{p.badge}</span>
      </div>
      <p className="text-black font-jakarta font-semibold mb-6 flex-grow leading-snug">
        {p.desc}
      </p>
      <div className="mt-auto pt-2">
        <div className="flex flex-wrap gap-2 mb-5">
          {p.tags.slice(0, 4).map((t) => (
            <span key={t} className="text-[10px] font-black uppercase tracking-widest px-2 py-1 bg-white/60 border border-black rounded hover:-translate-y-0.5 hover:bg-white hover:shadow-[2px_2px_0px_#000000] transition-all">{t}</span>
          ))}
          {p.tags.length > 4 && <span className="text-[10px] font-black uppercase tracking-widest px-2 py-1 bg-white/60 border border-black rounded hover:-translate-y-0.5 hover:bg-white hover:shadow-[2px_2px_0px_#000000] transition-all">+{p.tags.length - 4}</span>}
        </div>
        <div className="flex items-center gap-2 font-black text-black/80 uppercase text-sm tracking-widest group-hover:text-black transition-colors">
          View Details <ExternalLink size={18} className="group-hover:translate-x-1 group-hover:-translate-y-1 transition-transform" />
        </div>
      </div>
    </BrutalistCard>
  </div>
);

const SmallProjectCard: React.FC<{
  project: Project;
  onSelect: (project: Project) => void;
}> = ({ project: p, onSelect }) => (
  <div
    role="button"
    tabIndex={0}
    onClick={() => onSelect(p)}
    onKeyDown={(e) => {
      if (e.key === 'Enter' || e.key === ' ') {
        e.preventDefault();
        onSelect(p);
      }
    }}
    className="cursor-pointer h-full group text-left"
  >
    <BrutalistCard
      layoutId={`project-card-${p.name}`}
      bgColor={p.color}
      className="h-full flex flex-col"
    >
      <div className="flex justify-between items-start gap-2 mb-2.5">
        <h4 className="text-xl font-outfit font-bold text-black leading-tight">{p.name}</h4>
        <span className="px-2.5 py-0.5 bg-white border-2 border-black text-[9px] font-black rounded-full uppercase tracking-tighter shadow-[2px_2px_0px_#000000] whitespace-nowrap shrink-0">
          {p.badge}
        </span>
      </div>
      <p className="text-sm font-jakarta font-medium text-gray-800 mb-5 flex-grow leading-snug">{p.desc}</p>
      <div className="mt-auto pt-2">
        <div className="flex flex-wrap gap-1.5 mb-4">
          {p.tags.slice(0, 3).map((t) => (
            <span key={t} className="text-[10px] font-black uppercase tracking-widest px-2 py-0.5 bg-white/60 border border-black rounded hover:-translate-y-0.5 hover:bg-white hover:shadow-[2px_2px_0px_#000000] transition-all">{t}</span>
          ))}
          {p.tags.length > 3 && (
            <span className="text-[10px] font-black uppercase tracking-widest px-2 py-0.5 bg-white/60 border border-black rounded">
              +{p.tags.length - 3}
            </span>
          )}
        </div>
        <div className="flex items-center gap-1 font-black text-black/80 uppercase text-xs tracking-widest group-hover:text-black transition-colors">
          View Details <ExternalLink size={14} className="group-hover:translate-x-1 group-hover:-translate-y-1 transition-transform" />
        </div>
      </div>
    </BrutalistCard>
  </div>
);

const Projects: React.FC<{
  activeFilter: ProjectCategory;
  onChangeFilter: (cat: ProjectCategory) => void;
  activeSkill: string | null;
  onClearSkill: () => void;
  showSandbox: boolean;
  onToggleSandbox: () => void;
  onSelectProject: (project: Project, list: Project[]) => void;
}> = ({
  activeFilter,
  onChangeFilter,
  activeSkill,
  onClearSkill,
  showSandbox,
  onToggleSandbox,
  onSelectProject
}) => {
  const isFiltering = activeFilter !== 'All' || activeSkill !== null;

  const matchesFilter = (p: Project) => {
    const catMatch = activeFilter === 'All' || p.categories.includes(activeFilter);
    const skillMatch = !activeSkill || projectMatchesSkill(p, activeSkill);
    return catMatch && skillMatch;
  };

  const filteredMain = MAIN_PROJECTS.filter(matchesFilter);
  const filteredSandbox = SANDBOX_PROJECTS.filter(matchesFilter);

  const visibleList = isFiltering
    ? [...filteredMain, ...filteredSandbox]
    : (showSandbox ? ALL_PROJECTS : MAIN_PROJECTS);

  return (
    <SectionWrapper id="projects" className="py-24 px-6 sm:px-10 container mx-auto">
      <SectionHeader eyebrow="03 · WORK" title="Projects" barColor="bg-[#E878A8]" className="mb-10" />

      {/* Category Filter Pills + Active Skill Chip */}
      <div className="flex flex-wrap items-center justify-center gap-3 mb-12">
        {FILTER_OPTIONS.map((cat) => {
          const isSelected = activeFilter === cat;
          const count = cat === 'All'
            ? ALL_PROJECTS.length
            : ALL_PROJECTS.filter((p) => p.categories.includes(cat)).length;
          return (
            <m.button
              key={cat}
              type="button"
              onClick={() => onChangeFilter(cat)}
              whileHover={{ y: -2 }}
              whileTap={TACTILE_BUTTON_TAP}
              className={`relative px-5 py-2 rounded-full border-2 border-black font-jakarta font-bold text-sm transition-colors ${
                isSelected ? 'text-black' : 'bg-white text-black hover:bg-slate-100 shadow-[3px_3px_0px_#000000]'
              }`}
            >
              {isSelected && (
                <m.span
                  layoutId="project-filter-pill"
                  transition={{ type: "spring", stiffness: 380, damping: 30 }}
                  className="absolute inset-0 bg-[#F7D046] rounded-full -z-10 shadow-[3px_3px_0px_#000000]"
                />
              )}
              <span>{cat}</span>
              <span className="ml-1.5 text-xs font-mono text-black/60">({count})</span>
            </m.button>
          );
        })}

        {activeSkill && (
          <m.button
            type="button"
            initial={{ opacity: 0, scale: 0.9 }}
            animate={{ opacity: 1, scale: 1 }}
            onClick={onClearSkill}
            whileTap={TACTILE_BUTTON_TAP}
            className="inline-flex items-center gap-1.5 px-4 py-2 bg-[#5BB4E5] text-black border-2 border-black rounded-full font-jakarta font-bold text-sm shadow-[3px_3px_0px_#000000]"
          >
            <span>Skill: {activeSkill}</span>
            <X size={14} />
          </m.button>
        )}
      </div>

      {isFiltering ? (
        <div>
          {filteredMain.length > 0 && (
            <m.div layout className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-10">
              <AnimatePresence mode="popLayout">
                {filteredMain.map((p) => (
                  <m.div
                    key={p.name}
                    layout
                    initial={{ opacity: 0, scale: 0.96 }}
                    animate={{ opacity: 1, scale: 1 }}
                    exit={{ opacity: 0, scale: 0.94 }}
                    transition={{ type: "spring", stiffness: 320, damping: 26 }}
                  >
                    <LargeProjectCard project={p} onSelect={(proj) => onSelectProject(proj, visibleList)} />
                  </m.div>
                ))}
              </AnimatePresence>
            </m.div>
          )}

          {filteredSandbox.length > 0 && (
            <m.div
              layout
              className={`grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 ${filteredMain.length > 0 ? 'mt-12' : ''}`}
            >
              <AnimatePresence mode="popLayout">
                {filteredSandbox.map((p) => (
                  <m.div
                    key={p.name}
                    layout
                    initial={{ opacity: 0, scale: 0.96 }}
                    animate={{ opacity: 1, scale: 1 }}
                    exit={{ opacity: 0, scale: 0.94 }}
                    transition={{ type: "spring", stiffness: 320, damping: 26 }}
                  >
                    <SmallProjectCard project={p} onSelect={(proj) => onSelectProject(proj, visibleList)} />
                  </m.div>
                ))}
              </AnimatePresence>
            </m.div>
          )}
        </div>
      ) : (
        <>
          <m.div
            variants={containerVariants}
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true }}
            className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-10"
          >
            {MAIN_PROJECTS.map((p) => (
              <m.div key={p.name} variants={itemVariants}>
                <LargeProjectCard project={p} onSelect={(proj) => onSelectProject(proj, visibleList)} />
              </m.div>
            ))}
          </m.div>

          <div className="mt-12 flex flex-col items-center">
            <AnimatePresence>
              {showSandbox && (
                <m.div
                  initial={{ opacity: 0, height: 0 }}
                  animate={{ opacity: 1, height: "auto" }}
                  exit={{ opacity: 0, height: 0 }}
                  transition={{ duration: 0.45, ease: "easeInOut" }}
                  className="overflow-hidden w-full pb-10 px-2 sm:px-4"
                >
                  <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 pt-10">
                    {SANDBOX_PROJECTS.map((p, idx) => (
                      <m.div
                        key={p.name}
                        initial={{ opacity: 0, y: 20 }}
                        animate={{ opacity: 1, y: 0 }}
                        transition={{ delay: idx * 0.06 }}
                      >
                        <SmallProjectCard project={p} onSelect={(proj) => onSelectProject(proj, visibleList)} />
                      </m.div>
                    ))}
                  </div>
                </m.div>
              )}
            </AnimatePresence>

            <m.button
              type="button"
              whileHover={{ scale: 1.04 }}
              whileTap={{ scale: 0.96 }}
              onClick={onToggleSandbox}
              className="mt-10 px-8 py-3 bg-black text-white font-black tracking-widest rounded-full border-2 border-black shadow-[4px_4px_0px_#000000] hover:shadow-none hover:translate-x-[4px] hover:translate-y-[4px] transition-all"
            >
              {showSandbox ? "Show less" : `Explore ${SANDBOX_PROJECTS.length} More Projects`}
            </m.button>
          </div>
        </>
      )}
    </SectionWrapper>
  );
};

const EXPERIENCES: Array<{
  title: string;
  org: string;
  period: string;
  kind: 'Role' | 'Award' | 'Community';
  color: string;
  cardColor: string;
  icon: React.ReactNode;
  desc: string;
  url?: string;
}> = [
  {
    title: "Fellow", org: "Lucknow AI Labs", period: "Jul 2026 – Present", kind: "Role",
    color: "bg-[#5BB4E5]", cardColor: "bg-[#DDF4FD]", icon: <Cpu size={24} />,
    desc: "Cut Loki LLM's time-to-first-token 3× and APK size 43% via per-ARM llama.cpp JNI builds and KV-cache reuse, and built Lucknow Live Events from v0 using FastAPI and PostgreSQL."
  },
  {
    title: "AI Intern", org: "GETI", period: "May 2026 – Jul 2026", kind: "Role",
    color: "bg-[#5FD974]", cardColor: "bg-[#E6FEEA]", icon: <Layers size={24} />,
    desc: "Built and rolled out SprintFlow (Next.js, Express, Prisma, PostgreSQL) to 5+ internal teams, turning Excel workbooks into live sprint boards, and launched Tito, an AI Hindi phonics app for ages 4–10."
  },
  {
    title: "Organizer (Lead), formerly Technical Co-Head", org: "GDG on Campus SRMCEM", period: "Sep 2024 – Oct 2026", kind: "Community",
    color: "bg-[#E878A8]", cardColor: "bg-[#FDE7F0]", icon: <Users size={24} />,
    desc: "Led 5 teams to deliver 15+ technical events for 1,000+ students, taught 8+ Gemini and GCP sessions, and co-organized a city-wide hackathon across 6 venues with 350+ participants."
  },
  {
    title: "2nd Place | Avinya 2K26", org: "IIT Kanpur", period: "Oct 2026", kind: "Award",
    color: "bg-[#F7D046]", cardColor: "bg-[#FFF9E5]", icon: <Award size={24} />,
    desc: "Built MetaFor, an AI learning game (React PWA on Firebase) that teaches any topic through analogies drawn from the user's own interests, then has the learner explain it back.",
    url: "https://github.com/ItsPriyamSri/MetaFor"
  },
  {
    title: "3rd Place | HackCBS 8.0", org: "India's Largest Student-Run Hackathon", period: "Nov 2025", kind: "Award",
    color: "bg-[#A78BFA]", cardColor: "bg-[#ECE6FF]", icon: <Award size={24} />,
    desc: "Placed 3rd with Project SHIELD as a two-person team against four-member teams, at the event billed as India's largest student-run hackathon (15,800+ registrations).",
    url: "https://drive.google.com/file/d/1sDpKvMRnnj7iTZYAlRVRAqCeO_44zI6z/view?usp=sharing"
  },
  {
    title: "Community Volunteer", org: "DevFest Lucknow", period: "2024 & 2025", kind: "Community",
    color: "bg-[#FB923C]", cardColor: "bg-[#FFECDD]", icon: <Users size={24} />,
    desc: "Contributed behind the scenes to organizing DevFest Lucknow: Google's large-scale flagship event and supported the growth of the local developer community.",
    url: "https://drive.google.com/file/d/1AAtT1OYVw9Fd_nzWJM3rO1OKR03kr-jR/view?usp=drivesdk"
  },
  {
    title: "College Qualifier", org: "Smart India Hackathon", period: "2024 & 2025", kind: "Award",
    color: "bg-[#5BB4E5]", cardColor: "bg-[#DDF4FD]", icon: <Zap size={24} />,
    desc: "Qualified at the institutional level for two consecutive years with CPPCloak and Saksham AI."
  },
  {
    title: "Top 105 Nationally", org: "Google Solution Challenge India 2025", period: "Jan 2025", kind: "Award",
    color: "bg-[#5FD974]", cardColor: "bg-[#E6FEEA]", icon: <Globe size={24} />,
    desc: "Led a 4-member team building AetherLearn, an AI learning platform aggregating 1,000+ resources with Gemini-generated quizzes.",
    url: "https://drive.google.com/file/d/1MvjVXvmRrLIK0c_Lt2jw9w9_eUjNmNiR/view?usp=drivesdk"
  }
];

const Leadership = () => {
  const timelineRef = useRef<HTMLDivElement>(null);
  const { scrollYProgress } = useScroll({
    target: timelineRef,
    offset: ["start 75%", "end 75%"]
  });
  const spineScaleY = useSpring(scrollYProgress, { stiffness: 200, damping: 28 });

  return (
    <SectionWrapper id="experience" className="py-24 px-6 container mx-auto">
      <SectionHeader eyebrow="04 · TIMELINE" title="Experience & Achievements" barColor="bg-[#5BB4E5]" className="mb-16 md:mb-20" />

      <div ref={timelineRef} className="relative max-w-5xl mx-auto">
        {/* Static Dashed Spine */}
        <div className="absolute left-1/2 transform -translate-x-1/2 h-full w-0.5 border-l-2 border-dashed border-gray-300 hidden md:block"></div>
        {/* Scroll-Driven Solid Progress Line */}
        <m.div
          style={{ scaleY: spineScaleY }}
          aria-hidden="true"
          className="absolute left-1/2 transform -translate-x-1/2 top-0 h-full w-1 bg-black origin-top hidden md:block rounded-full"
        />

        <div className="space-y-12 md:space-y-16">
          {EXPERIENCES.map((exp, idx) => {
            const cardBody = (
              <PastelCard
                bgColor={exp.cardColor}
                className="relative border-2 border-black shadow-[4px_4px_0px_#000000]"
              >
                <div className="flex items-center justify-between gap-2 mb-3">
                  <span className="inline-block px-2.5 py-0.5 bg-white/85 border border-black/30 rounded-full text-[11px] font-black text-black/75 uppercase tracking-wider font-jakarta">
                    {exp.period}
                  </span>
                  <div className="flex items-center gap-2">
                    <span className="px-2.5 py-0.5 bg-white border border-black rounded-full text-[10px] font-black uppercase tracking-widest text-black/80">
                      {exp.kind}
                    </span>
                    {exp.url && (
                      <ExternalLink size={16} className="text-black/40 group-hover:text-black transition-colors" />
                    )}
                  </div>
                </div>
                <h3 className="text-2xl font-outfit font-bold text-black mb-1">{exp.title}</h3>
                <p className="text-lg font-outfit font-bold text-[#4285F4] mb-3">{exp.org}</p>
                <p className="text-base font-jakarta font-medium text-gray-800 leading-relaxed">
                  {exp.desc}
                </p>
              </PastelCard>
            );

            return (
              <div key={idx} className={`relative flex items-center justify-between w-full ${idx % 2 === 0 ? 'md:flex-row' : 'md:flex-row-reverse'} flex-col gap-8 md:gap-0`}>
                {/* Timeline Card */}
                <m.div
                  initial={{ opacity: 0, x: idx % 2 === 0 ? 40 : -40 }}
                  whileInView={{ opacity: 1, x: 0 }}
                  whileHover={{ x: -2, y: -2 }}
                  viewport={{ once: true }}
                  transition={{ type: "spring", stiffness: 320, damping: 26 }}
                  className="w-full md:w-[45%]"
                >
                  {exp.url ? (
                    <a href={exp.url} target="_blank" rel="noopener noreferrer" className="block h-full group rounded-[2rem]">
                      {cardBody}
                    </a>
                  ) : (
                    cardBody
                  )}
                </m.div>

                {/* Node */}
                <div className="absolute left-1/2 transform -translate-x-1/2 z-10 hidden md:block">
                  <m.div
                    initial={{ scale: 0 }}
                    whileInView={{ scale: 1 }}
                    viewport={{ once: true }}
                    transition={{ type: "spring", stiffness: 360, damping: 20 }}
                    className={`w-14 h-14 rounded-full border-2 border-black ${exp.color} flex items-center justify-center shadow-[4px_4px_0px_#000000]`}
                  >
                    {exp.icon}
                  </m.div>
                </div>

                {/* Empty space for alternating layout */}
                <div className="hidden md:block w-[45%]"></div>
              </div>
            );
          })}
        </div>
      </div>
    </SectionWrapper>
  );
};

const CertCard: React.FC<{
  cert: { name: string; url: string };
  theme: { bg: string; icon: string; iconBg: string };
}> = ({ cert, theme }) => (
  <m.a
    href={cert.url}
    target="_blank"
    rel="noopener noreferrer"
    whileHover={{ x: -2, y: -2 }}
    whileTap={{ x: 2, y: 2 }}
    transition={{ type: "spring", stiffness: 400, damping: 25 }}
    className="block h-full group rounded-2xl"
  >
    <PastelCard bgColor={theme.bg} className="relative flex flex-col gap-5 border-2 border-black shadow-[4px_4px_0px_#000000] group-hover:shadow-[8px_8px_0px_#000000] transition-shadow !rounded-2xl h-full">
      <div className={`w-12 h-12 ${theme.iconBg} rounded-xl flex items-center justify-center ${theme.icon} border-2 border-black bg-white/80`}>
        <Award size={24} />
      </div>
      <div className="absolute top-6 right-6 opacity-0 group-hover:opacity-100 transition-opacity">
        <ExternalLink size={20} className="text-black/45" />
      </div>
      <div className="flex-1 flex flex-col justify-between">
        <h4 className="font-outfit font-bold text-black text-lg leading-tight">{cert.name}</h4>
        <p className="inline-flex items-center gap-2 text-xs text-black/75 font-black mt-4 font-jakarta uppercase tracking-wider">
          <span className="w-2 h-2 rounded-full bg-[#5FD974] border border-black inline-block shrink-0" aria-hidden="true" />
          VERIFIED BY COURSERA
        </p>
      </div>
    </PastelCard>
  </m.a>
);

const CertificationsGrid = () => {
  const [showDesignCerts, setShowDesignCerts] = useState(false);

  const certColors = [
    { bg: "bg-[#DDF4FD]", icon: "text-[#5BB4E5]", iconBg: "bg-[#5BB4E5]/10" },
    { bg: "bg-[#E6FEEA]", icon: "text-[#5FD974]", iconBg: "bg-[#5FD974]/10" },
    { bg: "bg-[#FDE7F0]", icon: "text-[#E878A8]", iconBg: "bg-[#E878A8]/10" },
    { bg: "bg-[#FFF9E5]", icon: "text-[#F7D046]", iconBg: "bg-[#F7D046]/10" }
  ];

  const mainCerts = [
    { name: "Google AI Essentials", url: "https://coursera.org/share/c71e747ca3ff369052b5e585150970ac" },
    { name: "Google IT Automation with Python", url: "https://coursera.org/share/23a0c5192e9b165d6df51786be0eb34d" },
    { name: "Google Cybersecurity Professional", url: "https://coursera.org/share/f443624ca83d4c9530fa52e7ceace4ce" },
    { name: "Google Prompting Essentials", url: "https://coursera.org/share/4307b3a3570ad471e2ae2795b0cd5be9" }
  ];

  const designCerts = [
    { name: "Build Dynamic UI for Websites", url: "https://coursera.org/share/63c3587955c4b5efa802326d722e1bc5" },
    { name: "Foundations of UX Design", url: "https://coursera.org/share/89645acfcad3fc4fcce18d8cf30250eb" },
    { name: "Google IT Support Professional", url: "https://coursera.org/share/3d6ad7a55cd893e0685ce6a0f434bda2" },
    { name: "Introduction to Git and GitHub", url: "https://coursera.org/share/2192d1048d6f0cc68e0aaa07238a76d0" }
  ];

  return (
    <SectionWrapper id="certifications" className="py-24 px-6 sm:px-10 container mx-auto">
      <SectionHeader eyebrow="05 · TRAINING" title="Professional training" barColor="bg-[#F7D046]" />

      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-8">
        {mainCerts.map((cert, idx) => (
          <CertCard key={cert.name} cert={cert} theme={certColors[idx % certColors.length]} />
        ))}
      </div>

      <div className="mt-12 flex flex-col items-center">
        <AnimatePresence>
          {showDesignCerts && (
            <m.div
              initial={{ opacity: 0, height: 0 }}
              animate={{ opacity: 1, height: "auto" }}
              exit={{ opacity: 0, height: 0 }}
              transition={{ duration: 0.45, ease: "easeInOut" }}
              className="overflow-hidden w-full pb-10 px-2 sm:px-4"
            >
              <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-8 pt-10">
                {designCerts.map((cert, idx) => (
                  <m.div
                    key={cert.name}
                    initial={{ opacity: 0, y: 20 }}
                    animate={{ opacity: 1, y: 0 }}
                  >
                    <CertCard cert={cert} theme={certColors[(idx + mainCerts.length) % certColors.length]} />
                  </m.div>
                ))}
              </div>
            </m.div>
          )}
        </AnimatePresence>

        <m.button
          type="button"
          whileHover={{ scale: 1.04 }}
          whileTap={{ scale: 0.96 }}
          onClick={() => setShowDesignCerts(!showDesignCerts)}
          className="mt-10 px-8 py-3 bg-black text-white font-black tracking-widest rounded-full border-2 border-black shadow-[4px_4px_0px_#000000] hover:shadow-none hover:translate-x-[4px] hover:translate-y-[4px] transition-all"
        >
          {showDesignCerts ? "Show less" : "Explore Other Certificates"}
        </m.button>
      </div>
    </SectionWrapper>
  );
};

const Footer = () => {
  const mouseX = useMotionValue(-300);
  const mouseY = useMotionValue(-300);

  function handleMouseMove({ currentTarget, clientX, clientY }: React.MouseEvent) {
    const { left, top } = currentTarget.getBoundingClientRect();
    mouseX.set(clientX - left);
    mouseY.set(clientY - top);
  }

  return (
    <footer
      onMouseMove={handleMouseMove}
      className="relative py-24 border-t-4 border-black bg-slate-50 overflow-hidden"
    >
      {/* Subtle Always-Visible Base Grid */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 z-0"
        style={{
          backgroundImage:
            "linear-gradient(to right, rgba(95, 217, 116, 0.08) 1px, transparent 1px), linear-gradient(to bottom, rgba(95, 217, 116, 0.08) 1px, transparent 1px)",
          backgroundSize: "40px 40px"
        }}
      />

      {/* Spotlight Grid Reveal Layer - Punchier Physics */}
      <m.div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 z-0"
        style={{
          backgroundImage:
            "linear-gradient(to right, rgba(95, 217, 116, 0.34) 1.5px, transparent 1.5px), linear-gradient(to bottom, rgba(95, 217, 116, 0.34) 1.5px, transparent 1.5px)",
          backgroundSize: "40px 40px",
          backgroundColor: "rgba(95, 217, 116, 0.04)",
          maskImage: useMotionTemplate`radial-gradient(200px circle at ${mouseX}px ${mouseY}px, rgba(0,0,0,1) 0%, rgba(0,0,0,0.4) 40%, rgba(0,0,0,0) 100%)`,
          WebkitMaskImage: useMotionTemplate`radial-gradient(200px circle at ${mouseX}px ${mouseY}px, rgba(0,0,0,1) 0%, rgba(0,0,0,0.4) 40%, rgba(0,0,0,0) 100%)`
        }}
      />

      <div className="container mx-auto px-6 sm:px-10 relative z-10">
        <m.div
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true }}
          variants={containerVariants}
          className="grid grid-cols-1 lg:grid-cols-3 gap-16 mb-20"
        >
          {/* Left Column: Branding */}
          <m.div variants={itemVariants} className="space-y-6">
            <div className="flex items-center gap-3">
              <div className="w-12 h-12 rounded-xl bg-[#4285F4] border-2 border-black flex items-center justify-center text-white font-bold text-lg shadow-[4px_4px_0px_#000000]">PS</div>
              <span className="text-3xl font-outfit font-bold text-black tracking-tighter">Priyam Srivastava</span>
            </div>
            <p className="text-gray-600 font-jakarta font-bold text-lg leading-relaxed max-w-sm">
              Building full-stack, mobile and on-device AI apps. From the API to the UI.
            </p>
          </m.div>

          {/* Middle Column: Quick Links */}
          <m.div variants={itemVariants} className="flex flex-col gap-4">
            <h4 className="font-outfit font-black uppercase tracking-widest text-black/40 text-sm mb-2">Navigation</h4>
            {[
              { label: "Home", href: "#" },
              { label: "Projects", href: "#projects" },
              { label: "Skills", href: "#skills" },
              { label: "Experience", href: "#experience" }
            ].map((link) => (
              <a
                key={link.label}
                href={link.href}
                className="text-xl font-outfit font-bold text-black hover:text-[#4285F4] transition-colors w-fit"
              >
                {link.label}
              </a>
            ))}
          </m.div>

          {/* Right Column: CTA Card */}
          <m.div variants={itemVariants} className="space-y-8">
            <div className="p-8 bg-white border-2 border-black rounded-2xl shadow-[8px_8px_0px_#000000] relative group">
              <h4 className="text-3xl font-outfit font-bold text-black mb-6">Ready to build?</h4>
              <div className="flex flex-wrap gap-3">
                <m.a
                  whileHover={{ x: -2, y: -2, boxShadow: "6px 6px 0px #000000" }}
                  whileTap={TACTILE_BUTTON_TAP}
                  transition={{ type: "spring", stiffness: 400, damping: 25 }}
                  href={`mailto:${EMAIL_ADDRESS}`}
                  className="inline-flex items-center gap-3 px-6 py-3 bg-[#4285F4] text-white border-2 border-black rounded-xl font-bold font-jakarta shadow-[4px_4px_0px_#000000]"
                >
                  Email Me <Terminal size={20} />
                </m.a>
                <CopyEmailButton className="px-5 py-3" />
              </div>
            </div>

            <div className="flex gap-4">
              {[
                { icon: <Terminal size={20} />, href: `mailto:${EMAIL_ADDRESS}`, label: "Send email" },
                { icon: <Github size={20} />, href: "https://github.com/itspriyamsri", label: "GitHub profile" },
                { icon: <Linkedin size={20} />, href: "https://linkedin.com/in/itspriyamsri", label: "LinkedIn profile" }
              ].map((social, idx) => (
                <m.a
                  key={idx}
                  whileHover={{ x: -2, y: -2, boxShadow: "6px 6px 0px #000000" }}
                  whileTap={TACTILE_BUTTON_TAP}
                  transition={{ type: "spring", stiffness: 400, damping: 25 }}
                  href={social.href}
                  aria-label={social.label}
                  target={social.href.startsWith('http') ? "_blank" : undefined}
                  rel={social.href.startsWith('http') ? "noopener noreferrer" : undefined}
                  className="p-3 bg-white border-2 border-black rounded-xl shadow-[4px_4px_0px_#000000] text-black hover:bg-[#F7D046] transition-colors"
                >
                  {social.icon}
                </m.a>
              ))}
            </div>
          </m.div>
        </m.div>

        {/* Bottom Bar */}
        <m.div
          variants={itemVariants}
          className="pt-10 border-t-2 border-black/10 flex flex-col md:flex-row justify-between items-center gap-8"
        >
          <div className="text-sm font-jakarta font-black uppercase tracking-widest text-black/40">
            © 2026 PRIYAM SRIVASTAVA
          </div>

          <div className="px-4 py-1.5 bg-[#F7D046] border-2 border-black rounded-full text-[10px] font-black uppercase tracking-[0.2em] text-black shadow-[3px_3px_0px_#000000] hover:-translate-y-0.5 hover:shadow-[4px_4px_0px_#000000] transition-all cursor-default">
            OPEN TO INTERNSHIPS & FULL-TIME ROLES
          </div>

          <div className="text-sm font-jakarta font-black uppercase tracking-widest text-black/40">
            Crafted with React, Tailwind & Framer Motion
          </div>
        </m.div>
      </div>
    </footer>
  );
};

// --- Quick-Jump Command Palette & Back to Top ---

interface PaletteItem {
  id: string;
  label: string;
  group: string;
  action: () => void;
}

const CommandPalette: React.FC<{
  onClose: () => void;
  onJumpSection: (id: string) => void;
  onOpenProject: (project: Project) => void;
}> = ({ onClose, onJumpSection, onOpenProject }) => {
  const [query, setQuery] = useState('');
  const [activeIndex, setActiveIndex] = useState(0);
  const inputRef = useRef<HTMLInputElement>(null);

  const items: PaletteItem[] = useMemo(() => {
    const sectionItems: PaletteItem[] = SCROLL_SECTIONS.map((s) => ({
      id: `sec-${s.id}`,
      label: `Jump to ${s.label}`,
      group: 'Sections',
      action: () => {
        onJumpSection(s.id);
        onClose();
      }
    }));

    const projectItems: PaletteItem[] = ALL_PROJECTS.map((p) => ({
      id: `proj-${p.name}`,
      label: `${p.name} — ${p.badge}`,
      group: 'Projects',
      action: () => {
        onClose();
        onOpenProject(p);
      }
    }));

    const quickItems: PaletteItem[] = [
      {
        id: 'act-resume',
        label: 'Open Resume (Google Drive)',
        group: 'Actions',
        action: () => {
          window.open(RESUME_URL, '_blank', 'noopener,noreferrer');
          onClose();
        }
      },
      {
        id: 'act-github',
        label: 'Open GitHub Profile',
        group: 'Actions',
        action: () => {
          window.open('https://github.com/itspriyamsri', '_blank', 'noopener,noreferrer');
          onClose();
        }
      },
      {
        id: 'act-linkedin',
        label: 'Open LinkedIn Profile',
        group: 'Actions',
        action: () => {
          window.open('https://linkedin.com/in/itspriyamsri', '_blank', 'noopener,noreferrer');
          onClose();
        }
      },
      {
        id: 'act-email',
        label: `Copy Email (${EMAIL_ADDRESS})`,
        group: 'Actions',
        action: () => {
          navigator.clipboard?.writeText(EMAIL_ADDRESS).catch(() => {});
          onClose();
        }
      }
    ];

    return [...sectionItems, ...projectItems, ...quickItems];
  }, [onClose, onJumpSection, onOpenProject]);

  const filtered = useMemo(() => {
    const q = query.trim().toLowerCase();
    if (!q) return items;
    return items.filter(
      (item) =>
        item.label.toLowerCase().includes(q) ||
        item.group.toLowerCase().includes(q)
    );
  }, [items, query]);

  useEffect(() => {
    inputRef.current?.focus();
    const prevOverflow = document.body.style.overflow;
    document.body.style.overflow = 'hidden';
    return () => {
      document.body.style.overflow = prevOverflow;
    };
  }, []);

  useEffect(() => {
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') {
        onClose();
      } else if (e.key === 'ArrowDown') {
        e.preventDefault();
        setActiveIndex((prev) => (filtered.length ? (prev + 1) % filtered.length : 0));
      } else if (e.key === 'ArrowUp') {
        e.preventDefault();
        setActiveIndex((prev) => (filtered.length ? (prev - 1 + filtered.length) % filtered.length : 0));
      } else if (e.key === 'Enter' && filtered[activeIndex]) {
        e.preventDefault();
        filtered[activeIndex].action();
      }
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [filtered, activeIndex, onClose]);

  return (
    <div
      role="dialog"
      aria-modal="true"
      aria-label="Quick navigation"
      className="fixed inset-0 z-[110] flex items-start justify-center pt-[12vh] px-4"
    >
      <m.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        exit={{ opacity: 0 }}
        onClick={onClose}
        className="absolute inset-0 bg-black/45 backdrop-blur-sm cursor-pointer"
      />
      <m.div
        initial={{ opacity: 0, scale: 0.96, y: -12 }}
        animate={{ opacity: 1, scale: 1, y: 0 }}
        exit={{ opacity: 0, scale: 0.96, y: -12 }}
        transition={{ type: "spring", stiffness: 400, damping: 30 }}
        className="relative w-full max-w-lg bg-white border-4 border-black rounded-2xl shadow-[10px_10px_0px_#000000] overflow-hidden"
      >
        <div className="flex items-center gap-3 px-4 py-3.5 border-b-2 border-black bg-[#FFF9E5]">
          <Search size={18} className="text-black shrink-0" />
          <input
            ref={inputRef}
            type="text"
            value={query}
            onChange={(e) => {
              setQuery(e.target.value);
              setActiveIndex(0);
            }}
            placeholder="Jump to section, project, or action..."
            aria-label="Search sections, projects, or actions"
            className="w-full bg-transparent text-black font-jakarta font-bold text-sm placeholder:text-black/45 focus:outline-none"
          />
          <button
            type="button"
            onClick={onClose}
            aria-label="Close quick jump"
            className="px-2 py-0.5 text-[11px] font-black uppercase bg-white border-2 border-black rounded-md"
          >
            Esc
          </button>
        </div>

        <div className="max-h-80 overflow-y-auto modal-scroll p-2 space-y-1">
          {filtered.length === 0 ? (
            <div className="py-8 text-center text-sm font-jakarta font-bold text-black/45">
              No matching sections or projects.
            </div>
          ) : (
            filtered.map((item, idx) => {
              const showGroupHeader = !query.trim() && (idx === 0 || filtered[idx - 1].group !== item.group);
              return (
                <React.Fragment key={item.id}>
                  {showGroupHeader && (
                    <div className="px-3 pt-2 pb-1 text-[10px] font-mono font-black uppercase tracking-widest text-black/45">
                      {item.group}
                    </div>
                  )}
                  <button
                    type="button"
                    onClick={item.action}
                    onMouseEnter={() => setActiveIndex(idx)}
                    className={`w-full flex items-center justify-between px-3 py-2.5 rounded-xl text-left font-jakarta font-bold text-sm transition-colors ${
                      idx === activeIndex
                        ? 'bg-[#F7D046] border-2 border-black shadow-[2px_2px_0px_#000000]'
                        : 'border-2 border-transparent hover:bg-slate-100'
                    }`}
                  >
                    <span className="truncate">{item.label}</span>
                    <span className="text-[10px] font-black uppercase tracking-widest text-black/50 ml-3 shrink-0">
                      {item.group}
                    </span>
                  </button>
                </React.Fragment>
              );
            })
          )}
        </div>
        <div className="px-4 py-2 border-t-2 border-black/15 bg-slate-50 flex items-center justify-between text-[11px] font-mono font-bold text-black/55">
          <span>↑↓ navigate</span>
          <span>↵ open</span>
          <span>esc close</span>
        </div>
      </m.div>
    </div>
  );
};

const BackToTopButton: React.FC<{ hidden: boolean }> = ({ hidden }) => {
  const [visible, setVisible] = useState(false);

  useEffect(() => {
    const onScroll = () => setVisible(window.scrollY > 520);
    window.addEventListener('scroll', onScroll, { passive: true });
    onScroll();
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  return (
    <AnimatePresence>
      {visible && !hidden && (
        <m.button
          type="button"
          initial={{ opacity: 0, scale: 0.7, y: 16 }}
          animate={{ opacity: 1, scale: 1, y: 0 }}
          exit={{ opacity: 0, scale: 0.7, y: 16 }}
          whileHover={{ x: -2, y: -2, boxShadow: "6px 6px 0px #000000" }}
          whileTap={TACTILE_BUTTON_TAP}
          transition={{ type: "spring", stiffness: 400, damping: 24 }}
          onClick={() => window.scrollTo({ top: 0, behavior: 'smooth' })}
          aria-label="Back to top"
          className="fixed bottom-6 right-6 z-40 inline-flex items-center gap-1.5 px-3.5 py-3 sm:px-4 bg-[#F7D046] text-black border-2 border-black rounded-xl shadow-[4px_4px_0px_#000000]"
        >
          <ArrowUp size={18} strokeWidth={2.75} />
          <span className="hidden sm:inline text-xs font-jakarta font-black uppercase tracking-wider">Top</span>
        </m.button>
      )}
    </AnimatePresence>
  );
};

// --- Main App ---

export default function App() {
  const activeSection = useActiveSection();
  const [activeFilter, setActiveFilter] = useState<ProjectCategory>('All');
  const [activeSkill, setActiveSkill] = useState<string | null>(null);
  const [showSandbox, setShowSandbox] = useState(false);
  const [selectedProject, setSelectedProject] = useState<Project | null>(null);
  const [modalList, setModalList] = useState<Project[]>(MAIN_PROJECTS);
  const [showPalette, setShowPalette] = useState(false);

  useEffect(() => {
    const onKeyDown = (e: KeyboardEvent) => {
      if ((e.metaKey || e.ctrlKey) && e.key.toLowerCase() === 'k') {
        e.preventDefault();
        setShowPalette((prev) => !prev);
      }
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, []);

  const handleSelectSkill = (skill: string) => {
    const nextSkill = activeSkill === skill ? null : skill;
    setActiveSkill(nextSkill);
    if (nextSkill) {
      setActiveFilter('All');
      document.getElementById('projects')?.scrollIntoView({ behavior: 'smooth' });
    }
  };

  const handleOpenProjectFromGrid = (project: Project, list: Project[]) => {
    setModalList(list);
    setSelectedProject(project);
  };

  const handleOpenProjectFromPalette = (project: Project) => {
    const isSandbox = SANDBOX_PROJECTS.some((p) => p.name === project.name);
    if (isSandbox && !showSandbox) setShowSandbox(true);
    setModalList(ALL_PROJECTS);
    setSelectedProject(project);
  };

  const handleJumpSection = (id: string) => {
    if (id === 'hero') {
      window.scrollTo({ top: 0, behavior: 'smooth' });
      return;
    }
    document.getElementById(id)?.scrollIntoView({ behavior: 'smooth' });
  };

  return (
    <LazyMotion features={domMax} strict>
      <MotionConfig reducedMotion="user">
        <div className="min-h-screen bg-[#fafafa] selection:bg-[#4285F4] selection:text-white relative">
          <ScrollProgressBar />
          <ScrollIndicator activeSection={activeSection} />

          {/* Background Pattern */}
          <div
            aria-hidden="true"
            className="fixed inset-0 z-0 opacity-[0.05] pointer-events-none"
            style={{ backgroundImage: `radial-gradient(#000 1px, transparent 0)`, backgroundSize: '40px 40px' }}
          ></div>

          <Navbar activeSection={activeSection} onOpenPalette={() => setShowPalette(true)} />

          <main className="relative z-10">
            <Hero />
            <TheJourney />
            <TechnicalExpertise activeSkill={activeSkill} onSelectSkill={handleSelectSkill} />
            <Projects
              activeFilter={activeFilter}
              onChangeFilter={setActiveFilter}
              activeSkill={activeSkill}
              onClearSkill={() => setActiveSkill(null)}
              showSandbox={showSandbox}
              onToggleSandbox={() => setShowSandbox((prev) => !prev)}
              onSelectProject={handleOpenProjectFromGrid}
            />
            <Leadership />
            <CertificationsGrid />

            <SectionWrapper className="py-24 px-6 text-center container mx-auto">
              <BrutalistCard bgColor="bg-[#F7D046]" interactive={false} className="max-w-4xl mx-auto py-16">
                <h2 className="text-4xl sm:text-5xl font-outfit font-bold text-black mb-8 leading-none">
                  Let's build something the <span className="underline decoration-black decoration-4 underline-offset-8">web</span> hasn't seen yet.
                </h2>
                <p className="text-xl sm:text-2xl font-jakarta font-bold text-black/80 mb-12 max-w-2xl mx-auto">
                  Open to full-stack, mobile and AI engineering internships and full-time roles.
                </p>
                <div className="flex flex-wrap justify-center gap-4 sm:gap-6">
                  <m.a
                    whileHover={{ x: -2, y: -2, boxShadow: "8px 8px 0px #4285F4" }}
                    whileTap={TACTILE_BUTTON_TAP}
                    transition={{ type: "spring", stiffness: 400, damping: 25 }}
                    href={`mailto:${EMAIL_ADDRESS}`}
                    className="px-8 sm:px-10 py-4 sm:py-5 bg-black text-white border-2 border-black rounded-xl font-bold font-jakarta text-lg shadow-[4px_4px_0px_#4285F4] flex items-center gap-3"
                  >
                    <Send size={22} /> Get in Touch
                  </m.a>
                  <m.a
                    whileHover={{ x: -2, y: -2, boxShadow: "8px 8px 0px #000000" }}
                    whileTap={TACTILE_BUTTON_TAP}
                    transition={{ type: "spring", stiffness: 400, damping: 25 }}
                    href={RESUME_URL}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="px-8 sm:px-10 py-4 sm:py-5 bg-white text-black border-2 border-black rounded-xl font-bold font-jakarta text-lg shadow-[4px_4px_0px_#000000] flex items-center gap-3"
                  >
                    <Download size={22} /> Resume
                  </m.a>
                </div>
                <div className="mt-6 flex justify-center">
                  <CopyEmailButton
                    label={`${EMAIL_ADDRESS} · Copy`}
                    roundedClass="rounded-full"
                    className="px-4 py-2 text-xs font-mono shadow-[3px_3px_0px_#000000]"
                  />
                </div>
              </BrutalistCard>
            </SectionWrapper>
          </main>

          <Footer />

          <BackToTopButton hidden={selectedProject !== null || showPalette} />

          <AnimatePresence>
            {selectedProject && (
              <ProjectModal
                project={selectedProject}
                projectsList={modalList}
                onSelectProject={setSelectedProject}
                onClose={() => setSelectedProject(null)}
              />
            )}
          </AnimatePresence>

          <AnimatePresence>
            {showPalette && (
              <CommandPalette
                onClose={() => setShowPalette(false)}
                onJumpSection={handleJumpSection}
                onOpenProject={handleOpenProjectFromPalette}
              />
            )}
          </AnimatePresence>
        </div>
      </MotionConfig>
    </LazyMotion>
  );
}
