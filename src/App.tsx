import React, { useState, useEffect, useLayoutEffect, useRef } from 'react';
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
  ArrowUp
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

export interface Project {
  name: string;
  badge: string;
  windowLabel?: string;
  color: string;
  accentHex: string;
  desc: string;
  fullDesc: string;
  tags: string[];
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
    githubUrl: "https://github.com/LucknowAI/lucknow-live-events",
    liveUrl: "https://lucknow-events.vercel.app/",
    imgSrc: "/Lucknow-Events.png"
  },
  {
    name: "Project SHIELD",
    badge: "3rd @ HackCBS",
    windowLabel: "project-shield",
    color: "bg-[#E878A8]",
    accentHex: "#E878A8",
    desc: "Self-hosted anti-piracy tool: finds copies of your videos, proves each match frame by frame, and drafts the takedown notice.",
    fullDesc: "First built at HackCBS 8.0, where it placed 3rd with a two-person team, then rebuilt from scratch as v2. Shield searches the web, Telegram and YouTube for your titles, then proves every hit: it samples the suspect video with ffmpeg, fingerprints each frame with Meta's SSCD copy-detection model, and lines the frames up against your original in pgvector by voting on a time offset. Matches are graded L1 (title only), L2 (frames look alike) or L3 (15+ seconds of your footage in order), and a robustness suite of edited copies (crop, reframe, logo, mirror, re-encode) sets the thresholds. It drafts one notice per site, but a person always sends it; your legal identity stays in the browser, and every suspect download goes through one SSRF-guarded fetcher.",
    tags: ["React", "TypeScript", "Node.js", "Express", "PostgreSQL", "pgvector", "ONNX Runtime", "ffmpeg", "Docker"],
    githubUrl: "https://github.com/ItsPriyamSri/Project-SHIELD",
    liveUrl: "https://shield-piracy.vercel.app",
    imgSrc: "/Project-SHIELD.png"
  },
  {
    name: "AetherLearn",
    badge: "Top 105 @ GSC",
    windowLabel: "aetherlearn",
    color: "bg-[#F7D046]",
    accentHex: "#F7D046",
    desc: "AI learning platform aggregating 1,000+ resources with Gemini-generated quizzes. Top 105 in Google Solution Challenge India.",
    fullDesc: "Led a 4-member team to the national Top 105 of Google Solution Challenge India 2025. AetherLearn aggregates 1,000+ learning resources behind a universal search (Google Custom Search API) and generates quizzes and flashcards with Gemini. Containerized with Docker and hosted on Google Cloud Run.",
    tags: ["React", "MongoDB", "Gemini API", "Docker", "Google Cloud"],
    githubUrl: "https://github.com/ItsPriyamSri/Aether-Learn",
    liveUrl: "https://itspriyamsri.github.io/Aether-Learn/",
    imgSrc: "/Aether-Learn.png"
  },
  {
    name: "MetaFor",
    badge: "2nd @ Avinya",
    windowLabel: "metafor.app",
    color: "bg-[#A78BFA]",
    accentHex: "#A78BFA",
    desc: "AI learning game that teaches any topic through analogies from your own interests, then makes you explain it back.",
    fullDesc: "Won 2nd place at Avinya 2K26, IIT Kanpur. MetaFor is an AI learning game for Indian students, built as a React PWA on Firebase. Each lesson starts from an analogy built on the learner's own interests (cricket, anime, cooking), then shows the real explanation and where the analogy breaks. The learner teaches the concept back, typed or spoken, Feynman-style. Weak spots turn into villains to defeat, and a 7-day world map schedules review. It runs in Hindi, English and Hinglish. Firebase Cloud Functions use Genkit to call Gemini, fall back to Groq automatically if Gemini fails, and screen learner input for prompt injection with Llama Prompt Guard.",
    tags: ["React", "TypeScript", "Firebase", "Gemini API", "Genkit", "Groq", "Zustand", "TanStack Query"],
    githubUrl: "https://github.com/ItsPriyamSri/MetaFor",
    liveUrl: "https://metafor-aviniya.web.app/",
    imgSrc: "/MetaFor.png"
  },
  {
    name: "RapidRX",
    badge: "Flutter",
    windowLabel: "rapidrx.apk",
    color: "bg-[#FB923C]",
    accentHex: "#FB923C",
    desc: "Medicine reminder for Indian families that cross-checks a prescription from any two of four sources and never guesses a dose.",
    fullDesc: "RapidRX turns a doctor's visit into a daily medicine schedule without guessing. You add any two of four sources: what the doctor said, the printed prescription, the pharmacy bill and the pharmacist's note. A rule-based merge engine lines them up and marks each medicine green, yellow or red, showing both readings side by side wherever they disagree, and nothing is scheduled until a person approves it. Everything runs on the phone: ML Kit OCR with a rule-based parser, and Kokoro read-aloud cached for offline use. Approved medicines get dose alarms that re-ring, caretaker pairing by QR code, and a missed-dose SMS to the family. Hindi and English, with 437 passing tests including golden screenshots.",
    tags: ["Flutter", "Dart", "ML Kit", "Kokoro TTS", "Material 3"],
    githubUrl: "https://github.com/ItsPriyamSri/RapidRX",
    liveUrl: "https://github.com/ItsPriyamSri/RapidRX/releases/latest",
    liveLabel: "Download APK",
    imgSrc: "/RapidRX.png"
  }
];

const SANDBOX_PROJECTS: Project[] = [
  {
    name: "SprintFlow",
    badge: "Used by 5+ Teams",
    color: "bg-[#DDF4FD]",
    accentHex: "#5BB4E5",
    desc: "Scrum + Kanban platform that turns Excel workbooks, or a PRD via Gemini, into live sprint boards. Rolled out to 5+ teams at GETI.",
    fullDesc: "Built during my AI internship at GETI. SprintFlow turns the Excel task workbooks teams already use into live sprint boards, backlog and per-person capacity views, and was rolled out to 5+ internal teams, including IT and non-technical staff. With no spreadsheet, you attach a PRD or spec and describe the work (typed or dictated), and Gemini drafts sprints, epics and tasks matched to the team roster for review before anything is saved; every import can be rolled back. It's a Turborepo monorepo with a Next.js frontend and an Express + Prisma + PostgreSQL API, with role-based permissions, JWT auth with rotating refresh tokens, Argon2 hashing and Zod validation, deployed on Vercel and Railway with Docker.",
    tags: ["Next.js", "Express", "Prisma", "PostgreSQL", "Turborepo", "Gemini API", "Docker"],
    githubUrl: "https://github.com/ItsPriyamSri/Sprint-Flow",
    liveUrl: "https://sprint-flow-fawn.vercel.app"
  },
  {
    name: "Helpdesk Agent",
    badge: "RAG + MCP",
    color: "bg-[#E6FEEA]",
    accentHex: "#5FD974",
    desc: "HR/IT helpdesk agent that cites the exact policy section, reads employee data through a read-only MCP server, and blocks prompt injection.",
    fullDesc: "Answers policy questions with RAG over pgvector (local BGE-small embeddings), and code, not the model, decides which citations survive: only sections actually retrieved for that question can be cited, and an uncited answer becomes \"I don't know\". Employee questions go through an MCP server with three single-ID tools, logged in as a Postgres role whose column grants hide salary and PAN. Layered guardrails normalize input, match injection patterns, run an LLM classifier that fails closed, plant a canary in the system prompt, and redact PII from every tool result and response. 79 deterministic tests, plus a live 13-question suite that passes 13/13.",
    tags: ["Python", "FastAPI", "PostgreSQL", "pgvector", "MCP", "RAG", "Gemini API"],
    githubUrl: "https://github.com/ItsPriyamSri/helpdesk-agent"
  },
  {
    name: "Walkthrough",
    badge: "On-Device AI",
    color: "bg-[#FDE7F0]",
    accentHex: "#E878A8",
    desc: "Android app for room-by-room property documentation: an on-device vision model drafts item cards, you turn them into a PDF.",
    fullDesc: "Built for a Firebase hybrid-AI hackathon, first on Firebase AI Logic and Gemini Nano, then moved to a fully local model. Take photos room by room, and SmolVLM-500M running on the phone through llama.cpp (JNI) describes each item, with output held to a JSON grammar so cards can't come back malformed. Review the cards, keep the good ones, and generate an editable workfile and a PDF. Model files are pinned and SHA-256 checked. A cloud vision fallback exists but only runs with per-visit consent. Firebase Auth, Firestore with owner-only rules and App Check handle accounts and text sync; photos stay on the phone.",
    tags: ["Kotlin", "Jetpack Compose", "llama.cpp", "C++ (JNI)", "SmolVLM", "Firebase"],
    githubUrl: "https://github.com/ItsPriyamSri/walkthrough",
    liveUrl: "https://github.com/ItsPriyamSri/walkthrough/releases/latest",
    liveLabel: "Download APK"
  },
  {
    name: "Sourcerer",
    badge: "On-Device AI",
    color: "bg-[#FFF9E5]",
    accentHex: "#F7D046",
    desc: "Android sourcing app for resellers: Gemma identifies the item on the phone, plain code decides the most you should pay.",
    fullDesc: "Take a photo or describe an item, and Gemma 4 E2B running on the phone through LiteRT-LM identifies it. The model only identifies: fees, the max-offer ceiling and the Buy / Pass verdict are plain Kotlin with no Android imports, tested on the JVM, and with no price evidence the answer is UNKNOWN rather than a guess. Comparable sales come from your own history or prices you enter, and every figure shows its source. There's no server: photos never leave the device, and the only network request is the one-time model download, checked by size and SHA-256. A rebuild in progress, not a release yet.",
    tags: ["Kotlin", "Jetpack Compose", "Gemma 4", "LiteRT-LM", "Room"],
    githubUrl: "https://github.com/ItsPriyamSri/sourcerer"
  },
  {
    name: "InterviewOS",
    badge: "AI Agent",
    color: "bg-[#F3E8FF]",
    accentHex: "#A78BFA",
    desc: "Interview-prep agent that researches a role, builds a cited evidence ledger and checks it against your resume.",
    fullDesc: "An interview-prep agent built on the open-source TrueForge agent harness. Given a company, role, job description and optional resume, it researches real interview expectations on the web, records every finding in a cited evidence ledger, compares that against your resume, and publishes a prep workspace (brief, gaps, plan) only after you approve. It uses dynamic subagents for role, interview-loop and DSA research, plus a custom MCP server.",
    tags: ["JavaScript", "Python", "MCP", "AI Agents"],
    githubUrl: "https://github.com/ItsPriyamSri/interviewos"
  },
  {
    name: "Lazy Susan",
    badge: "AI Agent",
    color: "bg-[#FFEDD5]",
    accentHex: "#FB923C",
    desc: "Fills a web form from a folder of documents, and refuses to write any value it can't point to.",
    fullDesc: "Point it at a folder of PDFs, Word files and text notes. It opens the form in a browser with Playwright, types only what the documents can prove, and asks you for the rest. Every filled field has a Show me button that draws a box around the source words. Each field gets one of five verdicts: filled, asked, conflict, expired or unreadable. Nothing is submitted for you.",
    tags: ["TypeScript", "Python", "Playwright", "Ollama"],
    githubUrl: "https://github.com/ItsPriyamSri/lazy-susan"
  },
  {
    name: "Second Click",
    badge: "WebMCP",
    color: "bg-[#DDF4FD]",
    accentHex: "#5BB4E5",
    desc: "WebMCP demo: you and an AI agent share a trap-filled download page. The agent exposes the traps; only you can start the download.",
    fullDesc: "A deliberately hostile download page, with walls, fake buttons and a second-click URL, shared between you and an AI agent in the same tab. The page registers 10 WebMCP site tools through document.modelContext.registerTool, so the agent can peel back overlays and paint which click is real and where it actually leads, right in your session. Only the human can start the (dummy) download.",
    tags: ["TypeScript", "Vite", "WebMCP", "AI Agents"],
    githubUrl: "https://github.com/ItsPriyamSri/second-click",
    liveUrl: "https://itspriyamsri.github.io/second-click/"
  },
  {
    name: "FluxSort",
    badge: "Desktop",
    color: "bg-[#E6FEEA]",
    accentHex: "#5FD974",
    desc: "Local-first desktop file organizer: preview every move, review uncertain files, and undo safely.",
    fullDesc: "A Flutter desktop app for Windows, macOS and Linux over a plain Python sorting engine, talking over localhost with a per-launch token. It classifies each file by extension, file signature and metadata, shows where every file would go and why, and leaves uncertain files (say, a .jpg that is really a PDF) in a review queue. Nothing moves until you approve, nothing is ever overwritten, and undo checks each file's fingerprint before putting it back. No AI and no cloud. The engine is frozen with PyInstaller into portable builds.",
    tags: ["Flutter", "Dart", "Python", "PyInstaller"],
    githubUrl: "https://github.com/ItsPriyamSri/Flux-Sort"
  },
  {
    name: "Cadence",
    badge: "PWA",
    color: "bg-[#FDE7F0]",
    accentHex: "#E878A8",
    desc: "Mobile-first productivity PWA: tasks, a time-blocked calendar, habits, notes and a focus timer.",
    fullDesc: "A personal daily driver built as an installable, mobile-first PWA. It has tasks, a drag-and-drop day calendar, habits (a habit is just a repeating task, so completing it anywhere is one write), autosaving notes with goals, and a single live focus timer. Updates are optimistic with Zustand and sync through Firebase Auth and Firestore. Light, dark and AMOLED themes.",
    tags: ["Next.js", "React", "Zustand", "Firebase", "PWA"],
    githubUrl: "https://github.com/ItsPriyamSri/Cadence",
    liveUrl: "https://cadence-tasks.vercel.app"
  },
  {
    name: "Milegi",
    badge: "Full-Stack",
    color: "bg-[#FFF9E5]",
    accentHex: "#F7D046",
    desc: "Prototype of UP's Saksham scholarship workflow where no case can sit without a named owner and a deadline.",
    fullDesc: "Built for Build What Moves India (2026). An independent prototype of Uttar Pradesh's Saksham scholarship service, covering student, institute and district-officer stages. Its core rule, that a case can never sit in a stage without a named owner and a deadline, is enforced in code. Drafts autosave on every keystroke, and fees come from the college's published data instead of being typed in. Synthetic data only; not a government site.",
    tags: ["Next.js", "React", "TypeScript", "PostgreSQL"],
    githubUrl: "https://github.com/ItsPriyamSri/milegi",
    liveUrl: "https://milegi.vercel.app"
  },
  {
    name: "Saksham AI",
    badge: "SIH Qualifier",
    color: "bg-[#F3E8FF]",
    accentHex: "#A78BFA",
    desc: "AI internship recommender for the PM Internship Scheme, with voice-enabled onboarding for first-generation students.",
    fullDesc: "Saksham (\"capable\" in Hindi) recommends internships under the PM Internship Scheme to rural and underserved students who find existing portals hard to use. Voice-enabled, multilingual profile onboarding feeds the recommendation engine, and the app ships as an accessible PWA. A team project that qualified at the college level of Smart India Hackathon 2025.",
    tags: ["Next.js", "Express", "MongoDB", "PWA"],
    githubUrl: "https://github.com/ItsPriyamSri/Saksham-AI",
    liveUrl: "https://saksham-ai-inky.vercel.app/"
  }
];

const ALL_PROJECTS: Project[] = [...MAIN_PROJECTS, ...SANDBOX_PROJECTS];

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
  const lockRef = useRef<{ targetId: string; timerId: number } | null>(null);

  const clearLock = () => {
    if (lockRef.current) {
      window.clearTimeout(lockRef.current.timerId);
      lockRef.current = null;
    }
  };

  useEffect(() => {
    const computeActive = () => {
      const scrollPosition = window.scrollY + window.innerHeight / 3;
      for (const section of [...SCROLL_SECTIONS].reverse()) {
        const element = document.getElementById(section.id);
        if (element) {
          const rect = element.getBoundingClientRect();
          if (rect.top + window.scrollY <= scrollPosition) {
            return section.id;
          }
        }
      }
      return 'hero';
    };

    const handleScroll = () => {
      const detected = computeActive();
      if (lockRef.current) {
        if (detected === lockRef.current.targetId) {
          clearLock();
          setActiveSection(detected);
        }
        return;
      }
      setActiveSection(detected);
    };

    const handleUserInterrupt = () => {
      if (lockRef.current) {
        clearLock();
        setActiveSection(computeActive());
      }
    };

    window.addEventListener('scroll', handleScroll, { passive: true });
    window.addEventListener('wheel', handleUserInterrupt, { passive: true });
    window.addEventListener('touchstart', handleUserInterrupt, { passive: true });
    handleScroll();

    return () => {
      clearLock();
      window.removeEventListener('scroll', handleScroll);
      window.removeEventListener('wheel', handleUserInterrupt);
      window.removeEventListener('touchstart', handleUserInterrupt);
    };
  }, []);

  const navigateToSection = (targetId: string) => {
    clearLock();
    setActiveSection(targetId);
    const timerId = window.setTimeout(() => {
      lockRef.current = null;
    }, 1400);
    lockRef.current = { targetId, timerId };

    if (targetId === 'hero') {
      window.scrollTo({ top: 0, behavior: 'smooth' });
    } else {
      document.getElementById(targetId)?.scrollIntoView({ behavior: 'smooth' });
    }
  };

  return { activeSection, navigateToSection };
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
    className={`scroll-mt-20 overflow-x-clip ${className}`}
  >
    {children}
  </m.section>
);

const SectionHeader: React.FC<{
  title: string;
  barColor: string;
  className?: string;
}> = ({ title, barColor, className = "mb-16" }) => (
  <div className={`flex flex-col items-center ${className}`}>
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
}> = ({ name, hoverBg, index }) => {
  const tilt = index % 2 === 0 ? -1.5 : 1.5;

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
  iconOnly?: boolean;
}> = ({ className = "", roundedClass = "rounded-xl", label = "Copy Email", iconOnly = false }) => {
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
      title={copied ? "Copied!" : `Copy ${EMAIL_ADDRESS}`}
      aria-label={copied ? "Email copied to clipboard" : `Copy ${EMAIL_ADDRESS}`}
      className={`inline-flex items-center justify-center gap-2 border-2 border-black ${roundedClass} font-bold font-jakarta shadow-[4px_4px_0px_#000000] transition-colors shrink-0 ${
        copied ? 'bg-[#5FD974] text-black' : 'bg-white text-black'
      } ${className}`}
    >
      {copied ? <Check size={18} /> : <Copy size={18} />}
      {!iconOnly && <span>{copied ? "Copied!" : label}</span>}
    </m.button>
  );
};

// --- Section Components ---

const Navbar: React.FC<{
  activeSection: string;
  onNavigate: (targetId: string) => void;
}> = ({ activeSection, onNavigate }) => {
  const navLinks = [
    { label: "Home", href: "#", targetId: 'hero', matchIds: ['hero', 'journey'] },
    { label: "Skills", href: "#skills", targetId: 'skills', matchIds: ['skills'], hideOnTiny: true },
    { label: "Work", href: "#projects", targetId: 'projects', matchIds: ['projects'] },
    { label: "Experience", href: "#experience", targetId: 'experience', matchIds: ['experience', 'certifications'] }
  ];

  return (
    <nav className="fixed top-0 left-0 right-0 z-50 px-3 sm:px-6 py-4">
      <div className="container mx-auto max-w-6xl">
        <div className="bg-white/80 backdrop-blur-xl border-2 border-black rounded-full px-3 sm:px-6 py-2.5 sm:py-3 flex justify-between items-center shadow-[4px_4px_0px_#000000]">
          <a
            href="#"
            onClick={(e) => {
              e.preventDefault();
              onNavigate('hero');
            }}
            className="flex items-center gap-2 shrink-0"
          >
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
                  onClick={(e) => {
                    e.preventDefault();
                    onNavigate(link.targetId);
                  }}
                  className={`relative px-3 py-1 rounded-full transition-colors ${
                    link.hideOnTiny ? 'hidden sm:inline-block' : ''
                  } ${isActive ? 'text-black' : 'hover:text-[#4285F4]'}`}
                >
                  {isActive && (
                    <m.span
                      layoutId="nav-active-pill"
                      transition={{ type: "spring", stiffness: 320, damping: 30 }}
                      className="absolute inset-0 z-0 bg-[#F7D046] border-2 border-black rounded-full shadow-[2px_2px_0px_#000000]"
                    />
                  )}
                  <span className="relative z-10">{link.label}</span>
                </a>
              );
            })}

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

const ScrollIndicator: React.FC<{
  activeSection: string;
  onNavigate: (targetId: string) => void;
}> = ({ activeSection, onNavigate }) => {
  return (
    <div className="hidden md:flex fixed right-3 top-1/2 -translate-y-1/2 z-50 flex-col gap-3 pointer-events-auto">
      {SCROLL_SECTIONS.map((section) => {
        const isActive = activeSection === section.id;
        return (
          <button
            key={section.id}
            type="button"
            onClick={() => onNavigate(section.id)}
            title={section.label}
            aria-label={`Scroll to ${section.label}`}
            className={`w-2.5 rounded-full transition-all duration-300 ease-[cubic-bezier(0.16,1,0.3,1)] ${
              isActive
                ? `h-10 ${section.color} border-2 border-black shadow-[2px_2px_0px_#000000]`
                : 'h-2.5 bg-black/25 hover:bg-black/60'
            }`}
          />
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
          I build{' '}
          <span className="text-black font-bold underline decoration-[#5BB4E5] decoration-2 underline-offset-4">full-stack web apps</span>,{' '}
          <span className="text-black font-bold underline decoration-[#5FD974] decoration-2 underline-offset-4">mobile apps</span>{' '}
          and{' '}
          <span className="text-black font-bold underline decoration-[#E878A8] decoration-2 underline-offset-4">AI products</span>{' '}
          — from web backends to LLMs running fully on-device. I care about shipping things that work at every layer.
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
          <div className="text-center space-y-6">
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
          className="relative max-w-[85%] mx-auto"
        >
          <m.div
            style={{ x: frameX, y: frameY }}
            onMouseMove={handlePortraitMove}
            onMouseLeave={handlePortraitLeave}
            className="group/pic aspect-square border-4 border-black rounded-[2.5rem] shadow-[12px_12px_0px_#000000] overflow-hidden bg-[#F7D046]"
          >
            <img
              src="/Priyam-pic.jpeg"
              alt="Priyam Srivastava"
              loading="lazy"
              decoding="async"
              className="w-full h-full object-cover group-hover/pic:scale-[1.03] transition-transform duration-500"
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
    icon: <Layers size={26} />,
    color: "bg-[#DDF4FD]",
    hoverBg: "#BAE6FD",
    liquidColor: "#4285F4",
    hoverIconClass: "group-hover/skill:text-white",
    skills: ["React", "Next.js", "TypeScript", "Node.js", "Express", "FastAPI", "Prisma", "Tailwind CSS"]
  },
  {
    title: "Mobile",
    icon: <Smartphone size={26} />,
    color: "bg-[#E6FEEA]",
    hoverBg: "#BBF7D0",
    liquidColor: "#34A853",
    hoverIconClass: "group-hover/skill:text-white",
    skills: ["Flutter", "Dart", "Riverpod", "React Native", "C++ (JNI)", "ObjectBox", "ML Kit", "Firebase", "PWA"]
  },
  {
    title: "AI Engineering",
    icon: <Zap size={26} />,
    color: "bg-[#FFF0F0]",
    hoverBg: "#FECDD3",
    liquidColor: "#EA4335",
    hoverIconClass: "group-hover/skill:text-white",
    skills: ["llama.cpp", "ONNX Runtime", "Ollama", "RAG + pgvector", "MCP & Tool Calling", "Gemini / OpenAI / Claude APIs", "LLM-as-judge Evals", "Whisper / TTS"]
  },
  {
    title: "Data & Tools",
    icon: <Terminal size={26} />,
    color: "bg-[#FEFCE8]",
    hoverBg: "#FEF08A",
    liquidColor: "#FBBC05",
    hoverIconClass: "group-hover/skill:text-black",
    skills: ["Python", "C++", "PostgreSQL", "MongoDB", "Docker", "GitHub Actions", "Linux", "Git"]
  }
];

const TechnicalExpertise = () => (
  <SectionWrapper id="skills" className="py-24 px-6 sm:px-10 container mx-auto">
    <SectionHeader title="Technical Expertise" barColor="bg-[#5FD974]" />

    <m.div
      variants={containerVariants}
      initial="hidden"
      whileInView="visible"
      viewport={{ once: true }}
      className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8"
    >
      {SKILL_CATEGORIES.map((cat, idx) => (
        <m.div key={idx} variants={itemVariants}>
          <PastelCard bgColor={cat.color} className="group/skill h-full border-2 border-black shadow-[6px_6px_0px_#000000]">
            <div className="flex items-center gap-3 text-black mb-6">
              <div className="relative w-11 h-11 bg-white border-2 border-black rounded-xl flex items-center justify-center shadow-[2px_2px_0px_#000000] shrink-0 overflow-hidden transition-transform duration-200 group-hover/skill:-translate-y-0.5">
                <div
                  aria-hidden="true"
                  className="absolute inset-x-0 bottom-0 h-[125%] translate-y-full group-hover/skill:translate-y-0 transition-transform duration-500 ease-[cubic-bezier(0.22,1,0.36,1)] pointer-events-none"
                >
                  <svg
                    viewBox="0 0 120 18"
                    preserveAspectRatio="none"
                    className="w-[200%] h-3 -mt-2.5 liquid-wave block"
                    style={{ fill: cat.liquidColor }}
                  >
                    <path d="M0,9 Q15,0 30,9 T60,9 Q75,0 90,9 T120,9 L120,18 L0,18 Z" />
                  </svg>
                  <div className="w-full h-full -mt-px" style={{ backgroundColor: cat.liquidColor }} />
                </div>
                <span className={`relative z-10 transition-colors duration-300 text-black ${cat.hoverIconClass}`}>
                  {cat.icon}
                </span>
              </div>
              <h3 className="font-outfit font-bold text-2xl leading-tight">{cat.title}</h3>
            </div>
            <div className="flex flex-wrap gap-3">
              {cat.skills.map((skill, sIdx) => (
                <SkillPill
                  key={skill}
                  name={skill}
                  hoverBg={cat.hoverBg}
                  index={sIdx}
                />
              ))}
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
        className={`relative w-full max-w-2xl bg-white border-4 border-black rounded-2xl shadow-[12px_12px_0px_#000000] overflow-hidden flex flex-col ${
          project.imgSrc ? 'max-h-[90vh]' : 'h-[min(85vh,540px)]'
        }`}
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
          className="p-6 flex-1 overflow-y-auto modal-scroll flex flex-col"
        >
          {/* Only larger project tiles carry imgSrc */}
          {project.imgSrc && (
            <div className="overflow-hidden border-2 border-black rounded-xl mb-6 bg-gray-50 shadow-[4px_4px_0px_#000000] shrink-0">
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

          <p className="text-lg font-jakarta font-medium text-gray-800 leading-relaxed mb-6">
            {project.fullDesc}
          </p>

          <div className="mb-2 mt-auto">
            <h4 className="text-sm font-outfit font-black uppercase tracking-widest text-black/40 mb-3">Tech Stack</h4>
            <div className="flex flex-wrap gap-2.5">
              {project.tags.map((t) => (
                <span key={t} className="text-xs font-black uppercase tracking-wider px-3 py-1.5 bg-white border-2 border-black rounded-lg shadow-[2px_2px_0px_#000000]">
                  {t}
                </span>
              ))}
            </div>
          </div>
        </m.div>

        <div className="flex flex-wrap gap-4 px-6 py-4 border-t-2 border-black/10 bg-white shrink-0">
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
    </div>
  );
};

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
  showSandbox: boolean;
  onToggleSandbox: () => void;
  onSelectProject: (project: Project, list: Project[]) => void;
}> = ({ showSandbox, onToggleSandbox, onSelectProject }) => {
  const visibleList = showSandbox ? ALL_PROJECTS : MAIN_PROJECTS;

  return (
    <SectionWrapper id="projects" className="py-24 px-6 sm:px-10 container mx-auto">
      <SectionHeader title="Projects" barColor="bg-[#E878A8]" />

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
    desc: "Built and rolled out SprintFlow (Next.js, Express, Prisma, PostgreSQL) to 5+ internal teams, turning Excel workbooks or a PRD (via Gemini) into live sprint boards, and launched Tito, an AI Hindi phonics app for ages 4–10."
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

const SQUIGGLY_HALF_WAVE = 60;
const SQUIGGLY_QUARTER_WAVE = SQUIGGLY_HALF_WAVE / 2;
const TIMELINE_MIN_GAP = 16;

interface TimelineLayout {
  totalHeight: number;
  rowTops: number[];
  endK: number;
}

const computeTimelineLayout = (rowHeights: number[], isDesktop: boolean): TimelineLayout => {
  const rowTops: number[] = [];
  let prevBottom = 0;
  let lastK = 2;

  for (let i = 0; i < rowHeights.length; i++) {
    const h = rowHeights[i] || 240;
    const desiredParity = isDesktop ? i % 2 : 1; // even k = left peak, odd k = right peak
    const minCenter = i === 0 ? h / 2 + 8 : prevBottom + TIMELINE_MIN_GAP + h / 2;
    let k = Math.max(2, Math.ceil((minCenter - SQUIGGLY_QUARTER_WAVE) / SQUIGGLY_HALF_WAVE));
    if (k % 2 !== desiredParity) k += 1;

    const centerY = SQUIGGLY_QUARTER_WAVE + k * SQUIGGLY_HALF_WAVE;
    rowTops.push(centerY - h / 2);
    prevBottom = centerY + h / 2;
    lastK = k;
  }

  const endK = Math.max(
    lastK + 1,
    Math.ceil((prevBottom + 16 - SQUIGGLY_QUARTER_WAVE) / SQUIGGLY_HALF_WAVE)
  );
  const totalHeight = SQUIGGLY_QUARTER_WAVE + endK * SQUIGGLY_HALF_WAVE + SQUIGGLY_QUARTER_WAVE;

  return { totalHeight, rowTops, endK };
};

const buildUniformSquigglyPath = (endK: number, isDesktop: boolean): string => {
  if (endK <= 0) return '';

  const cx = 44;
  const amp = isDesktop ? 18 : 13;
  const xForK = (k: number) => cx + (k % 2 === 0 ? -amp : amp);

  const y0 = SQUIGGLY_QUARTER_WAVE;
  const x0 = xForK(0);
  // Start centered at top and swing into the k=0 peak over one quarter-wave
  let d = `M ${cx} 0 C ${cx} ${(y0 * 0.5).toFixed(1)}, ${x0.toFixed(1)} ${(y0 * 0.5).toFixed(1)}, ${x0.toFixed(1)} ${y0.toFixed(1)}`;

  // Every half-wave has an identical vertical span (SQUIGGLY_HALF_WAVE)
  for (let k = 0; k < endK; k++) {
    const ya = SQUIGGLY_QUARTER_WAVE + k * SQUIGGLY_HALF_WAVE;
    const yb = SQUIGGLY_QUARTER_WAVE + (k + 1) * SQUIGGLY_HALF_WAVE;
    const xa = xForK(k);
    const xb = xForK(k + 1);
    const cy1 = ya + SQUIGGLY_HALF_WAVE * 0.45;
    const cy2 = yb - SQUIGGLY_HALF_WAVE * 0.45;
    d += ` C ${xa.toFixed(1)} ${cy1.toFixed(1)}, ${xb.toFixed(1)} ${cy2.toFixed(1)}, ${xb.toFixed(1)} ${yb.toFixed(1)}`;
  }

  const yEndPeak = SQUIGGLY_QUARTER_WAVE + endK * SQUIGGLY_HALF_WAVE;
  const xEndPeak = xForK(endK);
  const yEnd = yEndPeak + SQUIGGLY_QUARTER_WAVE;
  d += ` C ${xEndPeak.toFixed(1)} ${(yEndPeak + SQUIGGLY_QUARTER_WAVE * 0.5).toFixed(1)}, ${cx} ${(yEndPeak + SQUIGGLY_QUARTER_WAVE * 0.5).toFixed(1)}, ${cx} ${yEnd.toFixed(1)}`;

  return d;
};

const Leadership = () => {
  const timelineRef = useRef<HTMLDivElement>(null);
  const rowRefs = useRef<(HTMLDivElement | null)[]>([]);
  const [isDesktop, setIsDesktop] = useState(() =>
    typeof window !== 'undefined' ? window.matchMedia('(min-width: 768px)').matches : true
  );
  const [layout, setLayout] = useState<TimelineLayout | null>(null);

  useEffect(() => {
    const mq = window.matchMedia('(min-width: 768px)');
    const onChange = (e: MediaQueryListEvent) => setIsDesktop(e.matches);
    mq.addEventListener('change', onChange);
    return () => mq.removeEventListener('change', onChange);
  }, []);

  useLayoutEffect(() => {
    const container = timelineRef.current;
    if (!container) return;

    const measure = () => {
      const heights = EXPERIENCES.map((_, idx) => rowRefs.current[idx]?.offsetHeight ?? 0);
      if (heights.some((h) => h <= 0)) return;
      const next = computeTimelineLayout(heights, isDesktop);

      setLayout((prev) => {
        if (
          prev &&
          prev.endK === next.endK &&
          Math.abs(prev.totalHeight - next.totalHeight) < 0.5 &&
          prev.rowTops.length === next.rowTops.length &&
          prev.rowTops.every((top, idx) => Math.abs(top - next.rowTops[idx]) < 0.5)
        ) {
          return prev;
        }
        return next;
      });
    };

    measure();
    const ro = new ResizeObserver(measure);
    ro.observe(container);
    rowRefs.current.forEach((row) => {
      if (row) ro.observe(row);
    });
    document.fonts?.ready.then(measure);

    return () => ro.disconnect();
  }, [isDesktop]);

  const { scrollYProgress } = useScroll({
    target: timelineRef,
    offset: ["start 85%", "end 75%"]
  });
  const spineProgress = useSpring(scrollYProgress, { stiffness: 180, damping: 26 });
  const spineDashOffset = useTransform(spineProgress, [0, 1], [1.01, 0]);
  const spineOpacity = useTransform(spineProgress, [0, 0.005], [0, 1]);

  const spinePath = layout ? buildUniformSquigglyPath(layout.endK, isDesktop) : '';

  return (
    <SectionWrapper id="experience" className="py-24 px-4 sm:px-6 container mx-auto">
      <SectionHeader title="Experience & Achievements" barColor="bg-[#F7D046]" className="mb-16 md:mb-20" />

      <div
        ref={timelineRef}
        style={layout ? { height: layout.totalHeight } : undefined}
        className="relative max-w-5xl mx-auto"
      >
        {/* Scroll-Driven Neo-Brutalist Yellow Squiggly Spine with uniform peak spacing */}
        {layout && spinePath && (
          <m.svg
            style={{ opacity: spineOpacity }}
            viewBox={`0 0 88 ${layout.totalHeight}`}
            preserveAspectRatio="none"
            aria-hidden="true"
            className="pointer-events-none absolute left-7 md:left-1/2 -translate-x-1/2 top-0 w-[88px] h-full z-0 overflow-visible"
          >
            <m.path
              d={spinePath}
              pathLength={1}
              transform="translate(4, 4)"
              fill="none"
              stroke="#000000"
              strokeWidth="12"
              strokeLinecap="round"
              strokeLinejoin="round"
              strokeDasharray="1.01 1.01"
              style={{ strokeDashoffset: spineDashOffset }}
            />
            <m.path
              d={spinePath}
              pathLength={1}
              fill="none"
              stroke="#000000"
              strokeWidth="14"
              strokeLinecap="round"
              strokeLinejoin="round"
              strokeDasharray="1.01 1.01"
              style={{ strokeDashoffset: spineDashOffset }}
            />
            <m.path
              d={spinePath}
              pathLength={1}
              fill="none"
              stroke="#F7D046"
              strokeWidth="8"
              strokeLinecap="round"
              strokeLinejoin="round"
              strokeDasharray="1.01 1.01"
              style={{ strokeDashoffset: spineDashOffset }}
            />
          </m.svg>
        )}

        <div className={`relative z-10 h-full ${layout ? '' : 'space-y-12 md:space-y-16'}`}>
          {EXPERIENCES.map((exp, idx) => {
            const isLeftDesktop = idx % 2 === 0;
            const emergeFromRightSide = isDesktop && isLeftDesktop;
            const wooshX = emergeFromRightSide ? 140 : isDesktop ? -140 : -90;
            const wooshRotate = emergeFromRightSide ? 3 : -3;
            const rowTop = layout?.rowTops[idx];

            const cardBody = (
              <PastelCard
                bgColor={exp.cardColor}
                className="relative border-2 border-black shadow-[6px_6px_0px_#000000] transition-shadow"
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
              <div
                key={idx}
                ref={(el) => {
                  rowRefs.current[idx] = el;
                }}
                style={
                  rowTop !== undefined
                    ? { position: 'absolute', top: rowTop, left: 0, right: 0, marginTop: 0 }
                    : undefined
                }
                className={`relative flex items-center justify-between w-full ${
                  isLeftDesktop ? 'md:flex-row' : 'md:flex-row-reverse'
                } flex-col gap-6 md:gap-0 pl-14 md:pl-0`}
              >
                {/* Connector Arm from Squiggly Spine to Card */}
                <m.div
                  aria-hidden="true"
                  initial={{ scaleX: 0 }}
                  whileInView={{ scaleX: 1 }}
                  viewport={{ once: true, margin: "0px 0px -12% 0px" }}
                  transition={{ type: "spring", stiffness: 420, damping: 24, delay: 0.04 }}
                  className={`absolute top-1/2 -translate-y-1/2 h-2.5 bg-[#F7D046] border-y-2 border-black z-0 left-7 w-7 origin-left md:w-[7%] ${
                    isLeftDesktop ? 'md:left-auto md:right-1/2 md:origin-right' : 'md:left-1/2 md:origin-left'
                  }`}
                />

                {/* Timeline Card wooshing out of the squiggle into existence */}
                <m.div
                  initial={{
                    opacity: 0,
                    x: wooshX,
                    scaleX: 0.25,
                    scaleY: 0.82,
                    rotate: wooshRotate
                  }}
                  whileInView={{
                    opacity: 1,
                    x: 0,
                    scaleX: 1,
                    scaleY: 1,
                    rotate: 0
                  }}
                  whileHover={{ x: emergeFromRightSide ? -3 : 3, y: -2 }}
                  viewport={{ once: true, margin: "0px 0px -12% 0px" }}
                  transition={{ type: "spring", stiffness: 280, damping: 19, mass: 0.8, delay: 0.06 }}
                  style={{ transformOrigin: emergeFromRightSide ? '100% 50%' : '0% 50%' }}
                  className="w-full md:w-[43%] relative z-10"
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
                <div className="absolute left-7 md:left-1/2 top-1/2 -translate-y-1/2 -translate-x-1/2 z-20">
                  <m.div
                    initial={{ scale: 0, rotate: -18 }}
                    whileInView={{ scale: 1, rotate: 0 }}
                    viewport={{ once: true, margin: "0px 0px -12% 0px" }}
                    transition={{ type: "spring", stiffness: 420, damping: 18 }}
                    className={`w-10 h-10 md:w-14 md:h-14 rounded-full border-2 border-black ${exp.color} flex items-center justify-center shadow-[4px_4px_0px_#000000]`}
                  >
                    {exp.icon}
                  </m.div>
                </div>

                {/* Empty space for alternating layout */}
                <div className="hidden md:block w-[43%]"></div>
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
      <SectionHeader title="Professional training" barColor="bg-[#F7D046]" />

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
  const footerRef = useRef<HTMLElement>(null);
  const dividerRef = useRef<HTMLDivElement>(null);
  const [gridOffsetY, setGridOffsetY] = useState(0);

  useLayoutEffect(() => {
    const updateOffset = () => {
      const footer = footerRef.current;
      const divider = dividerRef.current;
      if (!footer || !divider) return;
      const footerRect = footer.getBoundingClientRect();
      const dividerRect = divider.getBoundingClientRect();
      const paddingBoxTop = footerRect.top + footer.clientTop;
      setGridOffsetY(Math.round(dividerRect.top - paddingBoxTop));
    };

    updateOffset();
    const observer = typeof ResizeObserver !== 'undefined' ? new ResizeObserver(updateOffset) : null;
    if (observer && footerRef.current && dividerRef.current) {
      observer.observe(footerRef.current);
      observer.observe(dividerRef.current);
    }
    window.addEventListener('resize', updateOffset, { passive: true });
    document.fonts?.ready?.then(updateOffset);

    return () => {
      observer?.disconnect();
      window.removeEventListener('resize', updateOffset);
    };
  }, []);

  function handleMouseMove({ currentTarget, clientX, clientY }: React.MouseEvent) {
    const { left, top } = currentTarget.getBoundingClientRect();
    mouseX.set(clientX - left);
    mouseY.set(clientY - top);
  }

  return (
    <footer
      ref={footerRef}
      onMouseMove={handleMouseMove}
      className="relative py-16 border-t-4 border-black bg-slate-50 overflow-hidden"
    >
      {/* Subtle Always-Visible Base Grid */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 z-0"
        style={{
          backgroundImage:
            "linear-gradient(to right, rgba(95, 217, 116, 0.08) 1px, transparent 1px), linear-gradient(to bottom, rgba(95, 217, 116, 0.08) 1px, transparent 1px)",
          backgroundSize: "40px 40px",
          backgroundPosition: `0px ${gridOffsetY}px`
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
          backgroundPosition: `0px ${gridOffsetY}px`,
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
          className="grid grid-cols-1 lg:grid-cols-3 gap-12 mb-12"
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
          <m.div variants={itemVariants} className="space-y-6">
            <div className="p-7 bg-white border-2 border-black rounded-2xl shadow-[8px_8px_0px_#000000] relative group">
              <h4 className="text-3xl font-outfit font-bold text-black mb-5">Ready to build?</h4>
              <div className="flex items-center gap-3">
                <m.a
                  whileHover={{ x: -2, y: -2, boxShadow: "6px 6px 0px #000000" }}
                  whileTap={TACTILE_BUTTON_TAP}
                  transition={{ type: "spring", stiffness: 400, damping: 25 }}
                  href={`mailto:${EMAIL_ADDRESS}`}
                  className="inline-flex items-center gap-2.5 px-6 py-3 bg-[#4285F4] text-white border-2 border-black rounded-xl font-bold font-jakarta shadow-[4px_4px_0px_#000000] whitespace-nowrap"
                >
                  Email Me <Terminal size={19} />
                </m.a>
                <CopyEmailButton iconOnly className="p-3.5" />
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
        <div ref={dividerRef} className="pt-8 border-t-2 border-black/10">
          <m.div
            variants={itemVariants}
            className="flex flex-col md:flex-row justify-between items-center gap-6"
          >
            <div className="text-xs sm:text-sm font-jakarta font-black uppercase tracking-widest text-black/40">
              © 2026 PRIYAM SRIVASTAVA
            </div>

            <div className="px-4 py-1.5 bg-[#F7D046] border-2 border-black rounded-full text-[10px] font-black uppercase tracking-[0.18em] text-black shadow-[3px_3px_0px_#000000] hover:-translate-y-0.5 hover:shadow-[4px_4px_0px_#000000] transition-all cursor-default whitespace-nowrap">
              OPEN TO INTERNSHIPS &amp; FULL-TIME ROLES
            </div>

            <div className="text-xs sm:text-sm font-jakarta font-black uppercase tracking-widest text-black/40 text-center md:text-right">
              Crafted with React, Tailwind &amp; Framer Motion
            </div>
          </m.div>
        </div>
      </div>
    </footer>
  );
};

// --- Back to Top ---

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
          title="Back to top"
          className="fixed bottom-5 right-5 z-40 p-3 bg-[#F7D046] text-black border-2 border-black rounded-xl shadow-[4px_4px_0px_#000000]"
        >
          <ArrowUp size={18} strokeWidth={2.75} />
        </m.button>
      )}
    </AnimatePresence>
  );
};

// --- Main App ---

export default function App() {
  const { activeSection, navigateToSection } = useActiveSection();
  const [showSandbox, setShowSandbox] = useState(false);
  const [selectedProject, setSelectedProject] = useState<Project | null>(null);
  const [modalList, setModalList] = useState<Project[]>(MAIN_PROJECTS);

  const handleOpenProjectFromGrid = (project: Project, list: Project[]) => {
    setModalList(list);
    setSelectedProject(project);
  };

  return (
    <LazyMotion features={domMax} strict>
      <MotionConfig reducedMotion="user">
        <div className="min-h-screen bg-[#fafafa] selection:bg-[#4285F4] selection:text-white relative">
          <ScrollIndicator activeSection={activeSection} onNavigate={navigateToSection} />

          {/* Background Pattern */}
          <div
            aria-hidden="true"
            className="fixed inset-0 z-0 opacity-[0.05] pointer-events-none"
            style={{ backgroundImage: `radial-gradient(#000 1px, transparent 0)`, backgroundSize: '40px 40px' }}
          ></div>

          <Navbar activeSection={activeSection} onNavigate={navigateToSection} />

          <main className="relative z-10">
            <Hero />
            <TheJourney />
            <TechnicalExpertise />
            <Projects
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

          <BackToTopButton hidden={selectedProject !== null} />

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
        </div>
      </MotionConfig>
    </LazyMotion>
  );
}
