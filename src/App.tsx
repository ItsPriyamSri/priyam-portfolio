import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence, useMotionValue, useMotionTemplate } from 'framer-motion';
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
  Send
} from 'lucide-react';

// --- Typewriter Hook ---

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

// --- Animation Variants ---

const containerVariants = {
  hidden: { opacity: 0 },
  visible: {
    opacity: 1,
    transition: {
      staggerChildren: 0.1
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
  hidden: { opacity: 0, y: 30 },
  visible: { 
    opacity: 1, 
    y: 0,
    transition: { duration: 0.6, ease: "easeOut" }
  }
} as const;

// --- Reusable Components ---

const SectionWrapper: React.FC<{ children: React.ReactNode; className?: string; id?: string }> = ({ children, className = "", id }) => (
  <motion.section
    id={id}
    initial="hidden"
    whileInView="visible"
    viewport={{ once: true, margin: "-100px" }}
    variants={revealVariants}
    className={className}
  >
    {children}
  </motion.section>
);

const BrutalistCard: React.FC<{ 
  children: React.ReactNode; 
  className?: string; 
  bgColor?: string;
  hasMockup?: boolean;
  imgSrc?: string;
}> = ({ children, className = "", bgColor = "bg-white", hasMockup = false, imgSrc }) => (
  <motion.div 
    whileHover={{ x: -2, y: -2, boxShadow: "8px 8px 0px #000000" }}
    transition={{ type: "spring", stiffness: 400, damping: 25 }}
    className={`p-6 border-2 border-black rounded-xl shadow-[6px_6px_0px_#000000] text-black ${bgColor} ${className}`}
  >
    {hasMockup && (
      <div className="relative group/mockup overflow-hidden border-2 border-black rounded-lg mb-6 shadow-inner bg-white/40">
        {/* macOS Style Window Header */}
        <div className="h-6 bg-white/80 border-b-2 border-black flex items-center px-3 gap-1.5">
          <div className="w-2.5 h-2.5 rounded-full bg-[#FF5F56] border border-black/20"></div>
          <div className="w-2.5 h-2.5 rounded-full bg-[#FFBD2E] border border-black/20"></div>
          <div className="w-2.5 h-2.5 rounded-full bg-[#27C93F] border border-black/20"></div>
        </div>
        
        <div className="aspect-video flex items-center justify-center overflow-hidden bg-gray-50/50">
          {imgSrc ? (
            <img 
              src={imgSrc} 
              alt="Project Mockup" 
              className="w-full h-full object-cover transition-transform duration-500 group-hover/mockup:scale-105" 
            />
          ) : (
            <span className="text-black/30 font-black text-xl uppercase tracking-tighter italic">Mockup Placeholder</span>
          )}
        </div>
      </div>
    )}
    {children}
  </motion.div>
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

const SkillPill: React.FC<{ name: string }> = ({ name }) => (
  <motion.span 
    whileHover={{ scale: 1.05, backgroundColor: "#E8F0FE", borderColor: "#4285F4" }}
    className="px-4 py-2 bg-white border-2 border-black rounded-xl text-sm font-bold font-jakarta shadow-[3px_3px_0px_#000000] cursor-default"
  >
    {name}
  </motion.span>
);

// --- Section Components ---

const Navbar = () => (
  <nav className="fixed top-0 left-0 right-0 z-50 px-6 py-4">
    <div className="container mx-auto max-w-6xl">
      <div className="bg-white/70 backdrop-blur-xl border-2 border-black rounded-full px-6 py-3 flex justify-between items-center shadow-[4px_4px_0px_#000000]">
        <div className="flex items-center gap-2">
          <div className="w-8 h-8 rounded-lg bg-[#4285F4] border-2 border-black flex items-center justify-center text-white font-bold shadow-[2px_2px_0px_#000000]">PS</div>
          <span className="font-outfit font-bold text-black hidden sm:block tracking-tight">ItsPriyamSri</span>
        </div>
        
        <div className="flex items-center gap-6 text-sm font-jakarta font-bold text-black">
          <a href="#" className="hover:text-[#4285F4] transition-colors">Home</a>
          <a href="#projects" className="hover:text-[#4285F4] transition-colors">Work</a>
          <a href="#experience" className="hover:text-[#4285F4] transition-colors">Experience</a>
          <motion.a 
            whileHover={{ scale: 1.05 }}
            whileTap={{ scale: 0.95 }}
            transition={{ type: "spring", stiffness: 400, damping: 25 }}
            href="mailto:priyamsrivastava33347@gmail.com" 
            className="px-5 py-2 bg-[#4285F4] text-white rounded-full border-2 border-black shadow-[2px_2px_0px_#000000]"
          >
            Contact
          </motion.a>
        </div>
      </div>
    </div>
  </nav>
);

const SCROLL_SECTIONS = [
  { id: 'hero', color: 'bg-[#5BB4E5]', label: 'Hero' },
  { id: 'journey', color: 'bg-[#5FD974]', label: 'Journey' },
  { id: 'skills', color: 'bg-[#E878A8]', label: 'Skills' },
  { id: 'projects', color: 'bg-[#F7D046]', label: 'Projects' },
  { id: 'experience', color: 'bg-[#A78BFA]', label: 'Experience' },
  { id: 'certifications', color: 'bg-[#FB923C]', label: 'Certifications' }
];

const ScrollIndicator = () => {
  const [activeSection, setActiveSection] = useState('hero');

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

  const scrollTo = (id: string) => {
    const element = document.getElementById(id);
    if (element) {
      element.scrollIntoView({ behavior: 'smooth' });
    }
  };

  return (
    <div className="fixed right-3 top-1/2 -translate-y-1/2 z-50 flex flex-col gap-3 pointer-events-auto mix-blend-difference xl:mix-blend-normal">
      {SCROLL_SECTIONS.map((section) => {
        const isActive = activeSection === section.id;
        return (
          <button
            key={section.id}
            onClick={() => scrollTo(section.id)}
            title={section.label}
            className={`w-2 rounded-full transition-all duration-300 ease-[cubic-bezier(0.16,1,0.3,1)] ${
              isActive 
                ? `h-10 ${section.color} border-2 border-black shadow-[2px_2px_0px_#000000]` 
                : 'h-2 bg-black/30 hover:bg-black/60 xl:bg-black/20 xl:hover:bg-black/40'
            }`}
            aria-label={`Scroll to ${section.label}`}
          />
        );
      })}
    </div>
  );
};


const Hero = () => {
  const mouseX = useMotionValue(0);
  const mouseY = useMotionValue(0);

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
      {/* Spotlight Grid Reveal Layer - Punchier Physics */}
      <motion.div
        className="pointer-events-none absolute inset-0 z-0"
        style={{
          // Static blue grid lines
          backgroundImage: "linear-gradient(to right, rgba(66, 133, 244, 0.3) 1.5px, transparent 1.5px), linear-gradient(to bottom, rgba(66, 133, 244, 0.3) 1.5px, transparent 1.5px)",
          backgroundSize: "40px 40px",
          // Static soft blue background tint that becomes a dynamic radial glow via the mask
          backgroundColor: "rgba(66, 133, 244, 0.04)",
          // Dynamic radial mask: center is fully opaque (1.0), falling off to 0.4 at 40%, completely invisible at 100% (200px radius)
          maskImage: useMotionTemplate`radial-gradient(200px circle at ${mouseX}px ${mouseY}px, rgba(0,0,0,1) 0%, rgba(0,0,0,0.4) 40%, rgba(0,0,0,0) 100%)`,
          WebkitMaskImage: useMotionTemplate`radial-gradient(200px circle at ${mouseX}px ${mouseY}px, rgba(0,0,0,1) 0%, rgba(0,0,0,0.4) 40%, rgba(0,0,0,0) 100%)`,
        }}
      />

      <motion.div
        variants={containerVariants}
        initial="hidden"
        animate="visible"
        className="z-10 max-w-5xl pointer-events-none"
      >
        <motion.div variants={itemVariants} className="mb-8 pointer-events-auto">
          <span 
            className="inline-block px-4 py-1.5 text-xs font-black tracking-[0.2em] text-black uppercase bg-[#F7D046] border-2 border-black rounded-full font-jakarta shadow-[3px_3px_0px_#000000] hover:-translate-y-0.5 hover:shadow-[4px_4px_0px_#000000] transition-all cursor-default"
          >
            🚀 Open to SWE / AI Internships & Full-Time Roles
          </span>
        </motion.div>
        
        <motion.h1 
          variants={itemVariants}
          className="text-5xl md:text-8xl font-outfit font-bold text-black mb-8 leading-[1] tracking-tighter"
        >
          <span className="block">Hi, I am</span>
          <span className="block text-[#4285F4]">{typewriterText}<span className="animate-pulse">|</span></span>
        </motion.h1>
        
        <motion.p 
          variants={itemVariants}
          className="text-xl md:text-2xl font-jakarta font-bold text-gray-600 mb-12 max-w-3xl mx-auto leading-relaxed"
        >
          "I build full-stack web apps, mobile apps and AI products — from Next.js and FastAPI backends to LLMs running fully on-device. I care about shipping things that work at every layer."
        </motion.p>
        
        <motion.div 
          variants={itemVariants}
          className="flex flex-wrap justify-center gap-6 pointer-events-auto"
        >
          <motion.a 
            whileHover={{ x: -2, y: -2, boxShadow: "8px 8px 0px #000000" }}
            whileTap={{ scale: 0.95 }}
            transition={{ type: "spring", stiffness: 400, damping: 25 }}
            href="https://github.com/itspriyamsri" 
            target="_blank" 
            rel="noopener noreferrer"
            className="px-10 py-4 bg-[#4285F4] text-white border-2 border-black rounded-xl font-bold font-jakarta flex items-center gap-3 shadow-[4px_4px_0px_#000000]"
          >
            <Github size={22} /> View GitHub
          </motion.a>
          <motion.a 
            whileHover={{ x: -2, y: -2, boxShadow: "8px 8px 0px #000000" }}
            whileTap={{ scale: 0.95 }}
            transition={{ type: "spring", stiffness: 400, damping: 25 }}
            href="https://drive.google.com/file/d/1IVQCxMBDpxIYqXLnI0BMMM70X31rwkwm/view"
            target="_blank"
            rel="noopener noreferrer"
            className="px-10 py-4 bg-[#F7D046] text-black border-2 border-black rounded-xl font-bold font-jakarta flex items-center gap-3 shadow-[4px_4px_0px_#000000]"
          >
            <Download size={22} /> Resume
          </motion.a>
          <motion.a 
            whileHover={{ x: -2, y: -2, boxShadow: "8px 8px 0px #000000" }}
            whileTap={{ scale: 0.95 }}
            transition={{ type: "spring", stiffness: 400, damping: 25 }}
            href="https://linkedin.com/in/itspriyamsri"
            target="_blank"
            rel="noopener noreferrer"
            className="px-10 py-4 bg-white text-black border-2 border-black rounded-xl font-bold font-jakarta flex items-center gap-3 shadow-[4px_4px_0px_#000000]"
          >
            <Linkedin size={22} /> LinkedIn
          </motion.a>
        </motion.div>
      </motion.div>
    </section>
  );
};

const TheJourney = () => (
  <SectionWrapper id="journey" className="py-24 px-12 container mx-auto">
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
            { title: "🧠 Fellow @ Lucknow AI Labs", sub: "On-device AI · Open source", color: "bg-[#FEFCE8]" },
          ].map((metric, i) => (
            <motion.div
              key={i}
              whileHover={{ y: -5 }}
              className={`${metric.color} px-6 py-4 rounded-full border-2 border-black/5 flex flex-col items-center justify-center text-center shadow-sm`}
            >
              <span className="font-outfit font-bold text-base text-black leading-tight">{metric.title}</span>
              <span className="font-jakarta text-[10px] font-bold uppercase tracking-wider text-gray-500 mt-1">{metric.sub}</span>
            </motion.div>
          ))}
        </div>
      </div>
      
      <motion.div 
        initial={{ rotate: 0 }}
        whileInView={{ rotate: 2 }}
        animate={{ y: [0, -15, 0] }}
        transition={{ 
          rotate: { duration: 0.5 },
          y: { duration: 4, repeat: Infinity, ease: "easeInOut" }
        }}
        viewport={{ once: true }}
        className="relative group max-w-[85%] mx-auto"
      >
        <div className="aspect-square border-4 border-black rounded-[2.5rem] shadow-[12px_12px_0px_#000000] overflow-hidden bg-[#F7D046]">
          <img 
            src="/Priyam-pic.jpeg" 
            alt="Priyam Srivastava" 
            className="w-full h-full object-cover grayscale hover:grayscale-0 transition-all duration-500"
          />
        </div>
        <motion.div 
          whileHover={{ scale: 1.05, rotate: -5 }}
          className="absolute -bottom-6 -left-6 md:-left-12 bg-[#F7D046] p-6 border-4 border-black rounded-2xl shadow-[8px_8px_0px_#000000] -rotate-6 z-10 max-w-[200px] text-center"
        >
          <span className="text-4xl block mb-2">🐧</span>
          <p className="font-outfit font-bold text-lg text-black leading-snug normal-case">
            I use Linux btw
          </p>
        </motion.div>
      </motion.div>
    </div>
  </SectionWrapper>
);

const TechnicalExpertise = () => (
  <SectionWrapper id="skills" className="py-24 px-10 container mx-auto">
    <div className="flex flex-col items-center mb-16">
      <h2 className="text-4xl md:text-5xl font-outfit font-bold text-black mb-4">Technical Expertise</h2>
      <div className="h-2 w-24 bg-[#5FD974] border-2 border-black rounded-full shadow-[2px_2px_0px_#000000]"></div>
    </div>
    
    <motion.div 
      variants={containerVariants}
      initial="hidden"
      whileInView="visible"
      viewport={{ once: true }}
      className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8"
    >
      {[
        {
          title: "Full-Stack Web",
          icon: <Layers size={28} />,
          color: "bg-[#DDF4FD]",
          skills: ["React", "Next.js", "TypeScript", "Node.js", "Express", "FastAPI", "Prisma", "Tailwind CSS"]
        },
        {
          title: "Mobile",
          icon: <Smartphone size={28} />,
          color: "bg-[#E6FEEA]",
          skills: ["Flutter", "Dart", "Riverpod", "React Native", "C++ (JNI)", "ObjectBox", "ML Kit", "Firebase", "PWA"]
        },
        {
          title: "AI Engineering",
          icon: <Zap size={28} />,
          color: "bg-[#FFF0F0]",
          skills: ["llama.cpp", "ONNX Runtime", "Ollama", "RAG", "MCP & Tool Calling", "Gemini / OpenAI / Claude APIs", "LLM-as-judge Evals", "Whisper / TTS"]
        },
        {
          title: "Data & Tools",
          icon: <Terminal size={28} />,
          color: "bg-[#FEFCE8]",
          skills: ["Python", "C++", "PostgreSQL", "MongoDB", "Docker", "GitHub Actions", "Linux", "Git"]
        }
      ].map((cat, idx) => (
        <motion.div key={idx} variants={itemVariants}>
          <PastelCard bgColor={cat.color} className="h-full border-2 border-black/5 hover:border-black/20 transition-all">
            <div className="flex items-center gap-3 text-black mb-6">
              {cat.icon}
              <h3 className="font-outfit font-bold text-2xl">{cat.title}</h3>
            </div>
            <div className="flex flex-wrap gap-3">
              {cat.skills.map(s => <SkillPill key={s} name={s} />)}
            </div>
          </PastelCard>
        </motion.div>
      ))}
    </motion.div>
  </SectionWrapper>
);

export interface Project {
  name: string;
  badge: string;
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

const ProjectModal: React.FC<{
  project: Project;
  onClose: () => void;
}> = ({ project, onClose }) => {
  useEffect(() => {
    const handleEsc = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
    };
    window.addEventListener('keydown', handleEsc);
    return () => window.removeEventListener('keydown', handleEsc);
  }, [onClose]);

  return (
    <div className="fixed inset-0 z-[100] flex items-center justify-center p-4 sm:p-6">
      <motion.div 
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        exit={{ opacity: 0 }}
        onClick={onClose}
        className="absolute inset-0 bg-black/40 backdrop-blur-sm cursor-pointer"
      />
      <motion.div 
        initial={{ opacity: 0, scale: 0.95, y: 20 }}
        animate={{ opacity: 1, scale: 1, y: 0 }}
        exit={{ opacity: 0, scale: 0.95, y: 20 }}
        className="relative w-full max-w-2xl bg-white border-4 border-black rounded-2xl shadow-[12px_12px_0px_#000000] overflow-hidden flex flex-col max-h-[90vh]"
        style={{ borderTopColor: project.accentHex, borderTopWidth: '8px' }}
      >
        <div className="flex justify-between items-start p-6 pb-2 border-b-2 border-black/10">
          <div>
            <span className="px-3 py-1 bg-white border-2 border-black text-[10px] font-black rounded-full uppercase tracking-tighter shadow-[2px_2px_0px_#000000] hover:shadow-[4px_4px_0px_#000000] hover:-translate-y-0.5 transition-all mb-3 inline-block">
              {project.badge}
            </span>
            <h3 className="text-3xl sm:text-4xl font-outfit font-bold text-black leading-tight">
              {project.name}
            </h3>
          </div>
          <button 
            onClick={onClose}
            className="p-2 bg-gray-100 hover:bg-[#FF5F56] hover:text-white border-2 border-transparent hover:border-black rounded-full transition-all"
          >
            <X size={24} />
          </button>
        </div>

        <div className="p-6 overflow-y-auto">
          <p className="text-lg font-jakarta font-medium text-gray-800 leading-relaxed mb-8">
            {project.fullDesc}
          </p>

          <div className="mb-8">
            <h4 className="text-sm font-outfit font-black uppercase tracking-widest text-black/40 mb-3">Tech Stack</h4>
            <div className="flex flex-wrap gap-2">
              {project.tags.map(t => (
                <span key={t} className="text-xs font-black uppercase tracking-widest px-3 py-1.5 bg-gray-100 border border-black/20 rounded-md hover:-translate-y-0.5 hover:border-black hover:shadow-[2px_2px_0px_#000000] transition-all">
                  {t}
                </span>
              ))}
            </div>
          </div>
          
          <div className="flex flex-wrap gap-4 pt-4 border-t-2 border-black/10">
            {project.liveUrl && (
              <a 
                href={project.liveUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="flex items-center gap-2 px-6 py-3 bg-[#4285F4] text-white font-bold font-jakarta border-2 border-black rounded-xl shadow-[4px_4px_0px_#000000] hover:translate-x-[-2px] hover:translate-y-[-2px] hover:shadow-[6px_6px_0px_#000000] transition-all"
              >
                <Globe size={20} /> {project.liveLabel ?? "Live Demo"}
              </a>
            )}
            <a 
              href={project.githubUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="flex items-center gap-2 px-6 py-3 bg-white text-black font-bold font-jakarta border-2 border-black rounded-xl shadow-[4px_4px_0px_#000000] hover:translate-x-[-2px] hover:translate-y-[-2px] hover:shadow-[6px_6px_0px_#000000] transition-all"
            >
              <Github size={20} /> Repository
            </a>
          </div>
        </div>
      </motion.div>
    </div>
  );
};

const Projects = () => {
  const [showSandbox, setShowSandbox] = useState(false);
  const [selectedProject, setSelectedProject] = useState<Project | null>(null);

  const mainProjects: Project[] = [
    {
      name: "Loki LLM",
      badge: "On-Device AI",
      color: "bg-[#5BB4E5]", accentHex: "#5BB4E5",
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
      color: "bg-[#5FD974]", accentHex: "#5FD974",
      desc: "Open-source aggregator that pulls Lucknow's tech events daily from Luma, Unstop and GDG.",
      fullDesc: "I architected and built Lucknow Live Events from v0 at Lucknow AI Labs, and I'm its top contributor. A daily ingestion engine runs per-platform adapters for Luma, Unstop and GDG, normalizes every event, checks it against ordered rules, and uses content hashing to detect new and changed events, so only real changes get written. A FastAPI API serves the events to a Next.js frontend.",
      tags: ["Next.js", "TypeScript", "FastAPI", "Python", "PostgreSQL", "Docker"],
      githubUrl: "https://github.com/LucknowAI/lucknow-live-events",
      liveUrl: "https://lucknow-events.vercel.app/",
      imgSrc: "/Lucknow-Events.png"
    },
    {
      name: "Sourcerer",
      badge: "Local AI",
      color: "bg-[#E878A8]", accentHex: "#E878A8",
      desc: "Offline-first sourcing copilot: a local open-weight model identifies an item, plain code decides the max offer.",
      fullDesc: "An offline-first copilot for resellers. Photograph an item, and Gemma 3 running locally through Ollama identifies it and drafts listing copy. Deterministic, unit-tested TypeScript then does the fee math, comps statistics and max-offer verdict (Buy / Maybe / Pass), with no model involved. It works offline as a PWA, and every scan records which step ran where and whether anything left the device.",
      tags: ["TypeScript", "Node.js", "Ollama", "Gemma 3", "PWA"],
      githubUrl: "https://github.com/ItsPriyamSri/sourcerer",
      liveUrl: "https://sourcerer-ochre.vercel.app/",
      imgSrc: "/Sourcerer.png"
    },
    {
      name: "MetaFor",
      badge: "2nd @ Avinya",
      color: "bg-[#F7D046]", accentHex: "#F7D046",
      desc: "AI learning game that teaches any topic through analogies from your own interests, then makes you explain it back.",
      fullDesc: "Won 2nd place at Avinya 2K26, IIT Kanpur. MetaFor is an AI learning game for Indian students, built as a React PWA on Firebase. Each lesson starts from an analogy built on the learner's own interests (cricket, anime, cooking), then shows the real explanation and where the analogy breaks. The learner teaches the concept back, typed or spoken, Feynman-style. Weak spots turn into villains to defeat, and a 7-day world map schedules review. It runs in Hindi, English and Hinglish. Firebase Cloud Functions use Genkit to call Gemini, fall back to Groq automatically if Gemini fails, and screen learner input for prompt injection with Llama Prompt Guard.",
      tags: ["React", "TypeScript", "Firebase", "Gemini API", "Genkit", "Groq", "Zustand", "TanStack Query"],
      githubUrl: "https://github.com/ItsPriyamSri/MetaFor",
      liveUrl: "https://metafor-aviniya.web.app/",
      imgSrc: "/MetaFor.png"
    },
    {
      name: "Project SHIELD",
      badge: "3rd @ HackCBS",
      color: "bg-[#A78BFA]", accentHex: "#A78BFA",
      desc: "AI copyright-protection platform that hunts copies across 17 platforms and drafts DMCA notices.",
      fullDesc: "Won 3rd place at HackCBS 8.0 as a two-person team. Uploads go through a 5-stage scan pipeline: Gemini Vision profiles the asset, Perplexity runs site-scoped searches across 17 platforms, Gemini scores each match for similarity (70+ counts as a violation), matches are ranked into 4 risk tiers, and Gemini drafts a DMCA notice for each violation.",
      tags: ["Next.js", "TypeScript", "FastAPI", "MongoDB", "Redis", "WebSockets", "Gemini API", "Perplexity API"],
      githubUrl: "https://github.com/ItsPriyamSri/Project-SHIELD",
      liveUrl: "https://project-shield-delta.vercel.app/",
      imgSrc: "/Project-SHIELD.png"
    },
    {
      name: "AetherLearn",
      badge: "Top 105 @ GSC",
      color: "bg-[#FB923C]", accentHex: "#FB923C",
      desc: "AI learning platform aggregating 1,000+ resources with Gemini-generated quizzes. Top 105 in Google Solution Challenge India.",
      fullDesc: "Led a 4-member team to the national Top 105 of Google Solution Challenge India 2025. AetherLearn aggregates 1,000+ learning resources behind a universal search (Google Custom Search API) and generates quizzes and flashcards with Gemini. Containerized with Docker and hosted on Google Cloud Run.",
      tags: ["React", "MongoDB", "Gemini API", "Docker", "Google Cloud"],
      githubUrl: "https://github.com/ItsPriyamSri/Aether-Learn",
      liveUrl: "https://itspriyamsri.github.io/Aether-Learn/",
      imgSrc: "/Aether-Learn.png"
    }
  ];

  const sandboxProjects: Project[] = [
    {
      name: "RapidRX",
      badge: "Flutter",
      color: "bg-[#DDF4FD]", accentHex: "#5BB4E5",
      desc: "Prescription agent that never guesses a dose: cross-checks four sources, offline-first, Hindi + English.",
      fullDesc: "Built by Team AfterBurners at the Hack-e-Awadh hackathon (UP AI Labs, Lucknow). RapidRX reads a prescription without ever guessing a dose. It checks four sources against each other: what the doctor said, the prescription photo, the printed pharmacy bill and the chemist's note. A fixed-rule merge engine marks each medicine green, yellow or red, and a person decides wherever the sources disagree. The printed bill is read on the phone with ML Kit, and handwriting goes to Gemini only with consent. It works offline, in Hindi and English, and has 271 tests.",
      tags: ["Flutter", "Dart", "ML Kit", "Gemini"],
      githubUrl: "https://github.com/ItsPriyamSri/RapidRX"
    },
    {
      name: "Second Click",
      badge: "WebMCP",
      color: "bg-[#E6FEEA]", accentHex: "#5FD974",
      desc: "WebMCP demo: you and an AI agent share a trap-filled download page. The agent exposes the traps; only you can start the download.",
      fullDesc: "A deliberately hostile download page, with walls, fake buttons and a second-click URL, shared between you and an AI agent in the same tab. The page registers 10 WebMCP site tools through document.modelContext.registerTool, so the agent can peel back overlays and paint which click is real and where it actually leads, right in your session. Only the human can start the (dummy) download.",
      tags: ["TypeScript", "Vite", "WebMCP", "AI Agents"],
      githubUrl: "https://github.com/ItsPriyamSri/second-click",
      liveUrl: "https://itspriyamsri.github.io/second-click/"
    },
    {
      name: "InterviewOS",
      badge: "AI Agent",
      color: "bg-[#FDE7F0]", accentHex: "#E878A8",
      desc: "Interview-prep agent that researches a role, builds a cited evidence ledger and checks it against your resume.",
      fullDesc: "An interview-prep agent built on the open-source TrueForge agent harness. Given a company, role, job description and optional resume, it researches real interview expectations on the web, records every finding in a cited evidence ledger, compares that against your resume, and publishes a prep workspace (brief, gaps, plan) only after you approve. It uses dynamic subagents for role, interview-loop and DSA research, plus a custom MCP server.",
      tags: ["JavaScript", "Python", "MCP", "AI Agents"],
      githubUrl: "https://github.com/ItsPriyamSri/interviewos"
    },
    {
      name: "Lazy Susan",
      badge: "AI Agent",
      color: "bg-[#FFF9E5]", accentHex: "#F7D046",
      desc: "Fills a web form from a folder of documents, and refuses to write any value it can't point to.",
      fullDesc: "Point it at a folder of PDFs, Word files and text notes. It opens the form in a browser with Playwright, types only what the documents can prove, and asks you for the rest. Every filled field has a Show me button that draws a box around the source words. Each field gets one of five verdicts: filled, asked, conflict, expired or unreadable. Nothing is submitted for you.",
      tags: ["TypeScript", "Python", "Playwright", "Ollama"],
      githubUrl: "https://github.com/ItsPriyamSri/lazy-susan"
    },
    {
      name: "SprintFlow",
      badge: "Used by 5+ Teams",
      color: "bg-[#F3E8FF]", accentHex: "#A78BFA",
      desc: "Scrum + Kanban platform that turns Excel task workbooks into live sprint boards. Rolled out to 5+ teams at GETI.",
      fullDesc: "Built during my AI internship at GETI. SprintFlow converts teams' Excel task workbooks into live sprint boards, backlog and capacity views, and was rolled out to 5+ internal teams, including IT and non-technical staff. It's a Turborepo monorepo with a Next.js frontend and an Express + Prisma + PostgreSQL backend, secured with JWT auth, Argon2 password hashing and Zod validation, and deployed with Docker.",
      tags: ["Next.js", "Express", "Prisma", "PostgreSQL", "Turborepo", "Docker"],
      githubUrl: "https://github.com/ItsPriyamSri/Sprint-Flow"
    },
    {
      name: "Milegi",
      badge: "Full-Stack",
      color: "bg-[#FFEDD5]", accentHex: "#FB923C",
      desc: "Prototype of UP's Saksham scholarship workflow where no case can sit without a named owner and a deadline.",
      fullDesc: "Built for Build What Moves India (2026). An independent prototype of Uttar Pradesh's Saksham scholarship service, covering student, institute and district-officer stages. Its core rule, that a case can never sit in a stage without a named owner and a deadline, is enforced in code. Drafts autosave on every keystroke, and fees come from the college's published data instead of being typed in. Synthetic data only; not a government site.",
      tags: ["Next.js", "React", "TypeScript", "PostgreSQL"],
      githubUrl: "https://github.com/ItsPriyamSri/milegi",
      liveUrl: "https://milegi.vercel.app"
    },
    {
      name: "Cadence",
      badge: "PWA",
      color: "bg-[#DDF4FD]", accentHex: "#5BB4E5",
      desc: "Mobile-first productivity PWA: tasks, a time-blocked calendar, habits, notes and a focus timer.",
      fullDesc: "A personal daily driver built as an installable, mobile-first PWA. It has tasks, a drag-and-drop day calendar, habits (a habit is just a repeating task, so completing it anywhere is one write), autosaving notes with goals, and a single live focus timer. Updates are optimistic with Zustand and sync through Firebase Auth and Firestore. Light, dark and AMOLED themes.",
      tags: ["Next.js", "React", "Zustand", "Firebase", "PWA"],
      githubUrl: "https://github.com/ItsPriyamSri/Cadence",
      liveUrl: "https://cadence-tasks.vercel.app"
    },
    {
      name: "Saksham AI",
      badge: "SIH Qualifier",
      color: "bg-[#E6FEEA]", accentHex: "#5FD974",
      desc: "AI internship recommender for the PM Internship Scheme, with voice-enabled onboarding for first-generation students.",
      fullDesc: "Saksham (\"capable\" in Hindi) recommends internships under the PM Internship Scheme to rural and underserved students who find existing portals hard to use. Voice-enabled, multilingual profile onboarding feeds the recommendation engine, and the app ships as an accessible PWA. A team project that qualified at the college level of Smart India Hackathon 2025.",
      tags: ["Next.js", "Express", "MongoDB", "PWA"],
      githubUrl: "https://github.com/ItsPriyamSri/Saksham-AI",
      liveUrl: "https://saksham-ai-inky.vercel.app/"
    }
  ];

  return (
    <SectionWrapper id="projects" className="py-24 px-10 container mx-auto">
      <div className="flex flex-col items-center mb-16">
        <h2 className="text-4xl md:text-5xl font-outfit font-bold text-black mb-4">Projects</h2>
        <div className="h-2 w-24 bg-[#E878A8] border-2 border-black rounded-full shadow-[2px_2px_0px_#000000]"></div>
      </div>

      <motion.div 
        variants={containerVariants}
        initial="hidden"
        whileInView="visible"
        viewport={{ once: true }}
        className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-10"
      >
        {mainProjects.map((p, idx) => (
          <motion.div key={idx} variants={itemVariants}>
            <div onClick={() => setSelectedProject(p)} className="cursor-pointer h-full group">
              <BrutalistCard bgColor={p.color} className="h-full flex flex-col" hasMockup={!!p.imgSrc} imgSrc={p.imgSrc}>
                <div className="flex justify-between items-start mb-4">
                  <h3 className="text-2xl font-outfit font-bold text-black">{p.name}</h3>
                  <span className="px-3 py-1 bg-white border-2 border-black text-[10px] font-black rounded-full uppercase tracking-tighter shadow-[2px_2px_0px_#000000] hover:shadow-[4px_4px_0px_#000000] hover:-translate-y-0.5 transition-all whitespace-nowrap ml-2">{p.badge}</span>
                </div>
                <p className="text-black font-jakarta font-semibold mb-6 flex-grow leading-snug">
                  {p.desc}
                </p>
                <div className="flex flex-wrap gap-2 mb-6">
                  {p.tags.slice(0, 4).map(t => (
                    <span key={t} className="text-[10px] font-black uppercase tracking-widest px-2 py-1 bg-white/50 border border-black rounded hover:-translate-y-0.5 hover:bg-white hover:shadow-[2px_2px_0px_#000000] transition-all">{t}</span>
                  ))}
                  {p.tags.length > 4 && <span className="text-[10px] font-black uppercase tracking-widest px-2 py-1 bg-white/50 border border-black rounded hover:-translate-y-0.5 hover:bg-white hover:shadow-[2px_2px_0px_#000000] transition-all">+{p.tags.length - 4}</span>}
                </div>
                <div className="flex items-center gap-2 font-black text-black/75 uppercase text-sm tracking-widest mt-auto group-hover:text-black transition-colors">
                  View Details <ExternalLink size={18} className="group-hover:translate-x-1 group-hover:-translate-y-1 transition-transform" />
                </div>
              </BrutalistCard>
            </div>
          </motion.div>
        ))}
      </motion.div>

      <div className="mt-12 flex flex-col items-center">
        <AnimatePresence>
          {showSandbox && (
            <motion.div
              initial={{ opacity: 0, height: 0 }}
              animate={{ opacity: 1, height: "auto" }}
              exit={{ opacity: 0, height: 0 }}
              transition={{ duration: 0.5, ease: "easeInOut" }}
              className="overflow-hidden w-full pb-10 px-4"
            >
              <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 pt-10">
                {sandboxProjects.map((p, idx) => (
                  <motion.div
                    key={idx}
                    initial={{ opacity: 0, y: 20 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ delay: idx * 0.1 }}
                  >
                    <div onClick={() => setSelectedProject(p)} className="cursor-pointer h-full group">
                      <BrutalistCard bgColor={p.color} className="h-full flex flex-col">
                        <h4 className="text-xl font-outfit font-bold text-black mb-2">{p.name}</h4>
                        <p className="text-sm font-jakarta font-medium text-gray-800 mb-4 flex-grow">{p.desc}</p>
                        <div className="flex flex-wrap gap-2 mb-4">
                          {p.tags.map(t => (
                            <span key={t} className="text-[10px] font-black uppercase tracking-widest px-2 py-0.5 bg-white/50 border border-black rounded hover:-translate-y-0.5 hover:bg-white hover:shadow-[2px_2px_0px_#000000] transition-all">{t}</span>
                          ))}
                        </div>
                        <div className="flex items-center gap-1 font-black text-black/75 uppercase text-xs tracking-widest mt-auto group-hover:text-black transition-colors">
                          View Details <ExternalLink size={14} className="group-hover:translate-x-1 group-hover:-translate-y-1 transition-transform" />
                        </div>
                      </BrutalistCard>
                    </div>
                  </motion.div>
                ))}
              </div>
            </motion.div>
          )}
        </AnimatePresence>

        <motion.button
          whileHover={{ scale: 1.05 }}
          whileTap={{ scale: 0.95 }}
          onClick={() => setShowSandbox(!showSandbox)}
          className="mt-10 px-8 py-3 bg-black text-white font-black tracking-widest rounded-full border-2 border-black shadow-[4px_4px_0px_#000000] hover:shadow-none hover:translate-x-[4px] hover:translate-y-[4px] transition-all"
        >
          {showSandbox ? "Show less" : "Explore Other Projects"}
        </motion.button>
      </div>

      <AnimatePresence>
        {selectedProject && (
          <ProjectModal 
            project={selectedProject} 
            onClose={() => setSelectedProject(null)} 
          />
        )}
      </AnimatePresence>
    </SectionWrapper>
  );
};

const Leadership = () => {
  const experiences: Array<{
    title: string;
    org: string;
    period: string;
    color: string;
    cardColor: string;
    icon: React.ReactNode;
    desc: string;
    url?: string;
    points?: string[];
  }> = [
    {
      title: "Fellow", org: "Lucknow AI Labs", period: "Jul 2026 – Present",
      color: "bg-[#5BB4E5]", cardColor: "bg-[#DDF4FD]", icon: <Cpu size={24} />,
      desc: "",
      points: [
        "Cut Loki LLM's time-to-first-token 3× (60 s to ~20 s) and APK size 43% via per-ARM llama.cpp CPU builds (JNI) and KV-cache reuse.",
        "Architected and built Lucknow Live Events from v0: a FastAPI + PostgreSQL engine that ingests the city's tech events daily from Luma, Unstop and GDG with change detection."
      ]
    },
    {
      title: "AI Intern", org: "GETI", period: "May 2026 – Jul 2026",
      color: "bg-[#5FD974]", cardColor: "bg-[#E6FEEA]", icon: <Layers size={24} />,
      desc: "",
      points: [
        "Rolled out SprintFlow to 5+ internal teams, including IT and non-technical staff: a Scrum + Kanban platform that turns Excel task workbooks into live sprint boards, backlog and capacity views.",
        "Built it as a Turborepo monorepo (Next.js, Express, Prisma, PostgreSQL) with JWT auth, Argon2 hashing and Zod validation, deployed via Docker.",
        "Launched Tito, an AI-powered gamified Hindi phonics app for ages 4–10 built on ALFA pedagogy."
      ]
    },
    {
      title: "Organizer (Lead), formerly Technical Co-Head", org: "GDG on Campus SRMCEM", period: "Sep 2024 – Oct 2026",
      color: "bg-[#E878A8]", cardColor: "bg-[#FDE7F0]", icon: <Users size={24} />,
      desc: "",
      points: [
        "Led 5 cross-functional teams delivering 20+ programs and 15+ technical events to 1,000+ students.",
        "Co-organized a city-wide hackathon with AI Community Lucknow across 6 venues with 350+ participants.",
        "Delivered 8+ technical sessions on Gemini, Google AI Studio, ADK and GCP to 800+ student developers."
      ]
    },
    {
      title: "2nd Place | Avinya 2K26", org: "IIT Kanpur", period: "Oct 2026",
      color: "bg-[#F7D046]", cardColor: "bg-[#FFF9E5]", icon: <Award size={24} />,
      desc: "Built MetaFor, an AI learning game (React PWA on Firebase) that teaches any topic through analogies drawn from the user's own interests, then has the learner explain it back.",
      url: "https://github.com/ItsPriyamSri/MetaFor"
    },
    {
      title: "3rd Place | HackCBS 8.0", org: "India's Largest Student-Run Hackathon", period: "Nov 2025",
      color: "bg-[#A78BFA]", cardColor: "bg-[#ECE6FF]", icon: <Award size={24} />,
      desc: "Placed 3rd with Project SHIELD as a two-person team against four-member teams, at the event billed as India's largest student-run hackathon (15,800+ registrations).",
      url: "https://drive.google.com/file/d/1sDpKvMRnnj7iTZYAlRVRAqCeO_44zI6z/view?usp=sharing"
    },
    {
      title: "Community Volunteer", org: "DevFest Lucknow", period: "2024 & 2025",
      color: "bg-[#FB923C]", cardColor: "bg-[#FFECDD]", icon: <Users size={24} />,
      desc: "Contributed behind the scenes to organizing DevFest Lucknow: Google's large-scale flagship event and supported the growth of the local developer community.",
      url: "https://drive.google.com/file/d/1AAtT1OYVw9Fd_nzWJM3rO1OKR03kr-jR/view?usp=drivesdk"
    },
    {
      title: "College Qualifier", org: "Smart India Hackathon", period: "2024 & 2025",
      color: "bg-[#5BB4E5]", cardColor: "bg-[#DDF4FD]", icon: <Zap size={24} />,
      desc: "Qualified at the institutional level for two consecutive years with CPPCloak and Saksham AI."
    },
    {
      title: "Top 105 Nationally", org: "Google Solution Challenge India 2025", period: "Jan 2025",
      color: "bg-[#5FD974]", cardColor: "bg-[#E6FEEA]", icon: <Globe size={24} />,
      desc: "Led a 4-member team building AetherLearn, an AI learning platform aggregating 1,000+ resources with Gemini-generated quizzes.",
      url: "https://drive.google.com/file/d/1MvjVXvmRrLIK0c_Lt2jw9w9_eUjNmNiR/view?usp=drivesdk"
    }
  ];

  return (
    <SectionWrapper id="experience" className="py-24 px-6 container mx-auto">
      <div className="flex flex-col items-center mb-24">
        <h2 className="text-4xl md:text-5xl font-outfit font-bold text-black mb-4">Experience & Achievements</h2>
        <div className="h-2 w-24 bg-[#5BB4E5] border-2 border-black rounded-full shadow-[2px_2px_0px_#000000]"></div>
      </div>
      
      <div className="relative max-w-5xl mx-auto">
        {/* Spine */}
        <div className="absolute left-1/2 transform -translate-x-1/2 h-full w-0.5 border-l-2 border-dashed border-gray-300 hidden md:block"></div>
        
        <div className="space-y-24">
          {experiences.map((exp, idx) => (
            <div key={idx} className={`relative flex items-center justify-between w-full ${idx % 2 === 0 ? 'md:flex-row' : 'md:flex-row-reverse'} flex-col gap-8 md:gap-0`}>
              
              {/* Timeline Card */}
              <motion.div 
                initial={{ opacity: 0, x: idx % 2 === 0 ? 50 : -50 }}
                whileInView={{ opacity: 1, x: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.6, delay: 0.2 }}
                className="w-full md:w-[45%]"
              >
                {exp.url ? (
                  <a href={exp.url} target="_blank" rel="noopener noreferrer" className="block h-full group">
                    <PastelCard bgColor={exp.cardColor} className="relative hover:scale-[1.02] transition-transform duration-300 border-2 border-black shadow-[4px_4px_0px_#000000]">
                      <div className="absolute top-6 right-6 opacity-0 group-hover:opacity-100 transition-opacity">
                        <ExternalLink size={20} className="text-black/40" />
                      </div>
                      <span className="text-xs font-black text-black/40 uppercase tracking-widest mb-2 block font-jakarta">{exp.period}</span>
                      <h3 className="text-2xl font-outfit font-bold text-black mb-1">{exp.title}</h3>
                      <p className="text-lg font-outfit font-bold text-[#4285F4] mb-4">{exp.org}</p>
                      {exp.desc && (
                        <p className="text-base font-jakarta font-medium text-gray-800 leading-relaxed">
                          {exp.desc}
                        </p>
                      )}
                      {exp.points && exp.points.length > 0 && (
                        <ul className="mt-3 space-y-2 list-disc pl-5 text-base font-jakarta font-medium text-gray-800">
                          {exp.points.map((pt, i) => (
                            <li key={i}>{pt}</li>
                          ))}
                        </ul>
                      )}
                    </PastelCard>
                  </a>
                ) : (
                  <PastelCard bgColor={exp.cardColor} className="hover:scale-[1.02] transition-transform duration-300 border-2 border-black shadow-[4px_4px_0px_#000000]">
                    <span className="text-xs font-black text-black/40 uppercase tracking-widest mb-2 block font-jakarta">{exp.period}</span>
                    <h3 className="text-2xl font-outfit font-bold text-black mb-1">{exp.title}</h3>
                    <p className="text-lg font-outfit font-bold text-[#4285F4] mb-4">{exp.org}</p>
                    {exp.desc && (
                      <p className="text-base font-jakarta font-medium text-gray-800 leading-relaxed">
                        {exp.desc}
                      </p>
                    )}
                    {exp.points && exp.points.length > 0 && (
                      <ul className="mt-3 space-y-2 list-disc pl-5 text-base font-jakarta font-medium text-gray-800">
                        {exp.points.map((pt, i) => (
                          <li key={i}>{pt}</li>
                        ))}
                      </ul>
                    )}
                  </PastelCard>
                )}
              </motion.div>

              {/* Node */}
              <div className="absolute left-1/2 transform -translate-x-1/2 z-10 hidden md:block">
                <motion.div 
                  initial={{ scale: 0 }}
                  whileInView={{ scale: 1 }}
                  viewport={{ once: true }}
                  className={`w-14 h-14 rounded-full border-2 border-black ${exp.color} flex items-center justify-center shadow-[4px_4px_0px_#000000]`}
                >
                  {exp.icon}
                </motion.div>
              </div>

              {/* Empty space for alternating layout */}
              <div className="hidden md:block w-[45%]"></div>
            </div>
          ))}
        </div>
      </div>
    </SectionWrapper>
  );
};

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
    <SectionWrapper id="certifications" className="py-24 px-10 container mx-auto">
      <div className="flex flex-col items-center mb-16">
        <h2 className="text-4xl md:text-5xl font-outfit font-bold text-black mb-4">Professional training</h2>
        <div className="h-2 w-24 bg-[#F7D046] border-2 border-black rounded-full shadow-[2px_2px_0px_#000000]"></div>
      </div>
      
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-8">
        {mainCerts.map((cert, idx) => {
          const theme = certColors[idx % certColors.length];
          return (
            <a href={cert.url} target="_blank" rel="noopener noreferrer" key={cert.name} className="block h-full group">
              <PastelCard bgColor={theme.bg} className="relative flex flex-col gap-6 hover:scale-105 transition-transform border-2 border-black shadow-[4px_4px_0px_#000000] !rounded-2xl h-full">
                <div className={`w-12 h-12 ${theme.iconBg} rounded-xl flex items-center justify-center ${theme.icon} border-2 border-black`}>
                  <Award size={24} />
                </div>
                <div className="absolute top-6 right-6 opacity-0 group-hover:opacity-100 transition-opacity">
                  <ExternalLink size={20} className="text-black/40" />
                </div>
                <div>
                  <h4 className="font-outfit font-bold text-black text-lg leading-tight">{cert.name}</h4>
                  <p className={`text-sm ${theme.icon} font-black mt-3 font-jakarta uppercase tracking-wider`}>VERIFIED BY COURSERA</p>
                </div>
              </PastelCard>
            </a>
          );
        })}
      </div>

      <div className="mt-12 flex flex-col items-center">
        <AnimatePresence>
          {showDesignCerts && (
            <motion.div
              initial={{ opacity: 0, height: 0 }}
              animate={{ opacity: 1, height: "auto" }}
              exit={{ opacity: 0, height: 0 }}
              transition={{ duration: 0.5, ease: "easeInOut" }}
              className="overflow-hidden w-full pb-10 px-4"
            >
              <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-8 pt-10">
                {designCerts.map((cert, idx) => {
                  // Offset by mainCerts.length to continue alternating
                  const theme = certColors[(idx + mainCerts.length) % certColors.length];
                  return (
                    <motion.div
                      key={cert.name}
                      initial={{ opacity: 0, y: 20 }}
                      animate={{ opacity: 1, y: 0 }}
                    >
                      <a href={cert.url} target="_blank" rel="noopener noreferrer" className="block h-full group">
                        <PastelCard bgColor={theme.bg} className="relative flex flex-col gap-6 hover:scale-105 transition-transform border-2 border-black shadow-[4px_4px_0px_#000000] !rounded-2xl h-full">
                          <div className={`w-12 h-12 ${theme.iconBg} rounded-xl flex items-center justify-center ${theme.icon} border-2 border-black`}>
                            <Award size={24} />
                          </div>
                          <div className="absolute top-6 right-6 opacity-0 group-hover:opacity-100 transition-opacity">
                            <ExternalLink size={20} className="text-black/40" />
                          </div>
                          <div>
                            <h4 className="font-outfit font-bold text-black text-lg leading-tight">{cert.name}</h4>
                            <p className={`text-sm ${theme.icon} font-black mt-3 font-jakarta uppercase tracking-wider`}>VERIFIED BY COURSERA</p>
                          </div>
                        </PastelCard>
                      </a>
                    </motion.div>
                  );
                })}
              </div>
            </motion.div>
          )}
        </AnimatePresence>

        <motion.button
          whileHover={{ scale: 1.05 }}
          whileTap={{ scale: 0.95 }}
          onClick={() => setShowDesignCerts(!showDesignCerts)}
          className="mt-10 px-8 py-3 bg-black text-white font-black tracking-widest rounded-full border-2 border-black shadow-[4px_4px_0px_#000000] hover:shadow-none hover:translate-x-[4px] hover:translate-y-[4px] transition-all"
        >
          {showDesignCerts ? "Show less" : "Explore Other Certificates"}
        </motion.button>
      </div>
    </SectionWrapper>
  );
};

const Footer = () => {
  const mouseX = useMotionValue(0);
  const mouseY = useMotionValue(0);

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
      {/* Spotlight Grid Reveal Layer - Punchier Physics */}
      <motion.div
        className="pointer-events-none absolute inset-0 z-0"
        style={{
          // Static green grid lines
          backgroundImage: "linear-gradient(to right, rgba(95, 217, 116, 0.3) 1.5px, transparent 1.5px), linear-gradient(to bottom, rgba(95, 217, 116, 0.3) 1.5px, transparent 1.5px)",
          backgroundSize: "40px 40px",
          // Static soft green background tint that becomes a dynamic radial glow via the mask
          backgroundColor: "rgba(95, 217, 116, 0.04)",
          // Dynamic radial mask: center is fully opaque (1.0), falling off to 0.4 at 40%, completely invisible at 100% (200px radius)
          maskImage: useMotionTemplate`radial-gradient(200px circle at ${mouseX}px ${mouseY}px, rgba(0,0,0,1) 0%, rgba(0,0,0,0.4) 40%, rgba(0,0,0,0) 100%)`,
          WebkitMaskImage: useMotionTemplate`radial-gradient(200px circle at ${mouseX}px ${mouseY}px, rgba(0,0,0,1) 0%, rgba(0,0,0,0.4) 40%, rgba(0,0,0,0) 100%)`,
        }}
      />

      <div className="container mx-auto px-10 relative z-10">
        <motion.div 
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true }}
          variants={containerVariants}
          className="grid grid-cols-1 lg:grid-cols-3 gap-16 mb-20"
        >
          {/* Left Column: Branding */}
          <motion.div variants={itemVariants} className="space-y-6">
            <div className="flex items-center gap-3">
              <div className="w-12 h-12 rounded-xl bg-[#4285F4] border-2 border-black flex items-center justify-center text-white font-bold text-xl shadow-[4px_4px_0px_#000000]">P</div>
              <span className="text-3xl font-outfit font-bold text-black tracking-tighter">Priyam Srivastava</span>
            </div>
            <p className="text-gray-600 font-jakarta font-bold text-lg leading-relaxed max-w-sm">
              Building full-stack, mobile and on-device AI apps. From the API to the UI.
            </p>
          </motion.div>

          {/* Middle Column: Quick Links */}
          <motion.div variants={itemVariants} className="flex flex-col gap-4">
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
          </motion.div>

          {/* Right Column: CTA Card */}
          <motion.div variants={itemVariants} className="space-y-8">
            <div className="p-8 bg-white border-2 border-black rounded-2xl shadow-[8px_8px_0px_#000000] relative group">
              <h4 className="text-3xl font-outfit font-bold text-black mb-6">Ready to build?</h4>
              <motion.a 
                whileHover={{ x: -2, y: -2, boxShadow: "6px 6px 0px #000000" }}
                whileTap={{ scale: 0.95 }}
                transition={{ type: "spring", stiffness: 400, damping: 25 }}
                href="mailto:priyamsrivastava33347@gmail.com"
                className="inline-flex items-center gap-3 px-8 py-3 bg-[#4285F4] text-white border-2 border-black rounded-xl font-bold font-jakarta shadow-[4px_4px_0px_#000000]"
              >
                Email Me <Terminal size={20} />
              </motion.a>
            </div>

            <div className="flex gap-4">
              {[
                { icon: <Terminal size={20} />, href: "mailto:priyamsrivastava33347@gmail.com" },
                { icon: <Github size={20} />, href: "https://github.com/itspriyamsri" },
                { icon: <Linkedin size={20} />, href: "https://linkedin.com/in/itspriyamsri" }
              ].map((social, idx) => (
                <motion.a
                  key={idx}
                  whileHover={{ x: -2, y: -2, boxShadow: "6px 6px 0px #000000" }}
                  transition={{ type: "spring", stiffness: 400, damping: 25 }}
                  href={social.href}
                  target={social.href.startsWith('http') ? "_blank" : undefined}
                  rel={social.href.startsWith('http') ? "noopener noreferrer" : undefined}
                  className="p-3 bg-white border-2 border-black rounded-xl shadow-[4px_4px_0px_#000000] text-black hover:bg-[#F7D046] transition-colors"
                >
                  {social.icon}
                </motion.a>
              ))}
            </div>
          </motion.div>
        </motion.div>

        {/* Bottom Bar */}
        <motion.div 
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
        </motion.div>
      </div>
    </footer>
  );
};

// --- Main App ---

export default function App() {
  return (
    <div className="min-h-screen bg-[#fafafa] selection:bg-[#4285F4] selection:text-white relative">
      <ScrollIndicator />
      {/* Background Pattern */}
      <div className="fixed inset-0 z-0 opacity-[0.03] pointer-events-none" 
        style={{ backgroundImage: `radial-gradient(#000 1px, transparent 0)`, backgroundSize: '40px 40px' }}
      ></div>

      <Navbar />
      
      <main className="relative z-10">
        <Hero />
        <TheJourney />
        <TechnicalExpertise />
        <Projects />
        <Leadership />
        <CertificationsGrid />
        
        <SectionWrapper className="py-24 px-6 text-center container mx-auto">
          <BrutalistCard bgColor="bg-[#F7D046]" className="max-w-4xl mx-auto py-16">
            <h2 className="text-5xl font-outfit font-bold text-black mb-8 leading-none">Let's build something the <span className="underline decoration-black decoration-4 underline-offset-8">web</span> hasn't seen yet.</h2>
            <p className="text-2xl font-jakarta font-bold text-black/80 mb-12 max-w-2xl mx-auto">
              Open to full-stack, mobile and AI engineering internships and full-time roles.
            </p>
            <div className="flex flex-wrap justify-center gap-6">
              <motion.a 
                whileHover={{ x: -2, y: -2, boxShadow: "8px 8px 0px #4285F4" }}
                whileTap={{ scale: 0.95 }}
                transition={{ type: "spring", stiffness: 400, damping: 25 }}
                href="mailto:priyamsrivastava33347@gmail.com"
                className="px-10 py-5 bg-black text-white border-2 border-black rounded-xl font-bold font-jakarta text-lg shadow-[4px_4px_0px_#4285F4] flex items-center gap-3"
              >
                <Send size={24} /> Get in Touch
              </motion.a>
              <motion.a 
                whileHover={{ x: -2, y: -2, boxShadow: "8px 8px 0px #000000" }}
                whileTap={{ scale: 0.95 }}
                transition={{ type: "spring", stiffness: 400, damping: 25 }}
                href="https://drive.google.com/file/d/1IVQCxMBDpxIYqXLnI0BMMM70X31rwkwm/view"
                target="_blank"
                rel="noopener noreferrer"
                className="px-10 py-5 bg-white text-black border-2 border-black rounded-xl font-bold font-jakarta text-lg shadow-[4px_4px_0px_#000000] flex items-center gap-3"
              >
                <Download size={24} /> Resume
              </motion.a>
            </div>
          </BrutalistCard>
        </SectionWrapper>
      </main>
      
      <Footer />
    </div>
  );
}
