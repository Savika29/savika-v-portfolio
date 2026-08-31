import React, { useState, useEffect } from 'react';
import { motion } from 'framer-motion';
import { 
  ArrowRight, 
  FileDown, 
  Mail, 
  Linkedin, 
  Github, 
  Code, 
  BrainCircuit, 
  Cpu, 
  Terminal,
  CheckCircle2
} from 'lucide-react';
import { personalInfo } from '../data/portfolioData';

interface HeroProps {
  onOpenSocialPlaceholder: (platform: string) => void;
}

export const Hero: React.FC<HeroProps> = ({ onOpenSocialPlaceholder }) => {
  const [roleIndex, setRoleIndex] = useState(0);
  const [displayText, setDisplayText] = useState('');
  const [isDeleting, setIsDeleting] = useState(false);
  const [typingSpeed, setTypingSpeed] = useState(100);

  // Typewriter effect for animated roles
  useEffect(() => {
    const currentRole = personalInfo.animatedRoles[roleIndex];

    const handleType = () => {
      if (!isDeleting) {
        setDisplayText(currentRole.substring(0, displayText.length + 1));
        if (displayText === currentRole) {
          setTimeout(() => setIsDeleting(true), 1800);
          setTypingSpeed(50);
        }
      } else {
        setDisplayText(currentRole.substring(0, displayText.length - 1));
        if (displayText === '') {
          setIsDeleting(false);
          setRoleIndex((prev) => (prev + 1) % personalInfo.animatedRoles.length);
          setTypingSpeed(100);
        }
      }
    };

    const timer = setTimeout(handleType, typingSpeed);
    return () => clearTimeout(timer);
  }, [displayText, isDeleting, roleIndex, typingSpeed]);

  const scrollToSection = (id: string) => {
    const el = document.getElementById(id);
    if (el) {
      el.scrollIntoView({ behavior: 'smooth' });
    }
  };

  return (
    <section
      id="hero"
      className="relative min-h-[92vh] flex items-center justify-center pt-28 sm:pt-32 pb-16 px-4 sm:px-6 lg:px-8 overflow-hidden cyber-grid"
    >
      <div className="max-w-7xl mx-auto w-full grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-8 items-center relative z-10">
        
        {/* Left Column: Greeting, Name, Typing Text, Tagline & CTAs */}
        <motion.div
          initial={{ opacity: 0, x: -30 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ duration: 0.8, ease: 'easeOut' }}
          className="lg:col-span-7 flex flex-col items-start text-left"
        >
          {/* Status Badge */}
          <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-cyan-500/10 border border-cyan-500/30 text-cyan-300 text-xs font-semibold mb-6 shadow-sm shadow-cyan-500/20 backdrop-blur-md">
            <span className="w-2 h-2 rounded-full bg-cyan-400 animate-ping" />
            <span className="w-2 h-2 rounded-full bg-cyan-400 -ml-4" />
            <span>Available for Opportunities • B.Tech AI & DS</span>
          </div>

          {/* Greeting */}
          <p className="text-slate-400 text-base sm:text-lg font-medium mb-1 tracking-wide">
            {personalInfo.greeting}
          </p>

          {/* Large Gradient Name */}
          <h1 className="text-4xl sm:text-6xl xl:text-7xl font-extrabold tracking-tight font-space mb-4 leading-none">
            <span className="text-white">SAVIKA </span>
            <span className="text-gradient">V</span>
          </h1>

          {/* Animated Role Text */}
          <div className="flex items-center gap-2 text-xl sm:text-2xl lg:text-3xl font-bold font-space text-cyan-400 mb-6 min-h-[40px]">
            <Terminal className="w-6 h-6 text-purple-400 shrink-0" />
            <span>{displayText}</span>
            <span className="w-2.5 h-6 bg-cyan-400 inline-block animate-pulse" />
          </div>

          {/* Professional Tagline */}
          <p className="text-slate-300 text-base sm:text-lg max-w-2xl mb-8 leading-relaxed font-normal">
            {personalInfo.tagline}
          </p>

          {/* Action Buttons */}
          <div className="flex flex-col sm:flex-row flex-wrap items-stretch sm:items-center gap-3.5 sm:gap-4 mb-10 w-full sm:w-auto">
            {/* View Projects */}
            <button
              onClick={() => scrollToSection('projects')}
              className="w-full sm:w-auto px-6 py-3.5 rounded-xl bg-gradient-to-r from-cyan-500 via-sky-500 to-blue-600 text-white font-semibold text-sm flex items-center justify-center gap-2.5 shadow-lg shadow-cyan-500/30 hover:shadow-cyan-500/50 hover:scale-[1.02] active:scale-95 transition-all"
            >
              <span>View Projects</span>
              <ArrowRight className="w-4 h-4" />
            </button>

            {/* Download Resume */}
            <a
              href="/SAVIKA_V_Resume.pdf"
              download="SAVIKA_V_Resume.pdf"
              className="w-full sm:w-auto px-6 py-3.5 rounded-xl bg-purple-600/15 hover:bg-purple-600/25 border border-purple-500/40 text-purple-300 font-semibold text-sm flex items-center justify-center gap-2.5 shadow-lg shadow-purple-500/10 hover:shadow-purple-500/30 hover:scale-[1.02] active:scale-95 transition-all backdrop-blur-md"
            >
              <FileDown className="w-4 h-4 text-purple-400" />
              <span>Download Resume</span>
            </a>

            {/* Contact Me */}
            <button
              onClick={() => scrollToSection('contact')}
              className="w-full sm:w-auto px-6 py-3.5 rounded-xl bg-slate-900/60 hover:bg-slate-800/80 border border-slate-700/60 text-slate-200 font-semibold text-sm flex items-center justify-center gap-2.5 hover:border-cyan-500/40 active:scale-95 transition-all"
            >
              <Mail className="w-4 h-4 text-cyan-400" />
              <span>Contact Me</span>
            </button>
          </div>

          {/* Placeholder Social Links with Modal Trigger */}
          <div className="flex items-center gap-3 pt-4 border-t border-slate-800/80 w-full">
            <span className="text-xs font-medium text-slate-400 tracking-wider uppercase">
              Profiles & Connect:
            </span>
            <div className="flex items-center gap-2">
              <button
                onClick={() => onOpenSocialPlaceholder('LinkedIn')}
                title="LinkedIn Profile Placeholder"
                className="p-2.5 rounded-lg bg-slate-900/80 border border-slate-700/60 text-slate-300 hover:text-cyan-400 hover:border-cyan-500/40 transition-all hover:scale-105"
              >
                <Linkedin className="w-4 h-4" />
              </button>

              <button
                onClick={() => onOpenSocialPlaceholder('GitHub')}
                title="GitHub Profile Placeholder"
                className="p-2.5 rounded-lg bg-slate-900/80 border border-slate-700/60 text-slate-300 hover:text-cyan-400 hover:border-cyan-500/40 transition-all hover:scale-105"
              >
                <Github className="w-4 h-4" />
              </button>

              <button
                onClick={() => onOpenSocialPlaceholder('LeetCode')}
                title="LeetCode Profile Placeholder"
                className="p-2.5 rounded-lg bg-slate-900/80 border border-slate-700/60 text-slate-300 hover:text-cyan-400 hover:border-cyan-500/40 transition-all hover:scale-105"
              >
                <Code className="w-4 h-4" />
              </button>

              <a
                href={`mailto:${personalInfo.email}`}
                title={`Email: ${personalInfo.email}`}
                className="p-2.5 rounded-lg bg-slate-900/80 border border-slate-700/60 text-slate-300 hover:text-cyan-400 hover:border-cyan-500/40 transition-all hover:scale-105"
              >
                <Mail className="w-4 h-4" />
              </a>
            </div>
          </div>
        </motion.div>

        {/* Right Column: ONLY ONE Perfect Circular Profile Frame + AI Neural Atmosphere */}
        <motion.div
          initial={{ opacity: 0, scale: 0.92 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 0.9, delay: 0.2, ease: 'easeOut' }}
          className="lg:col-span-5 flex items-center justify-center relative py-6"
        >
          {/* Surrounding AI Glowing Atmosphere & Neural Ring Canvas */}
          <div className="relative flex items-center justify-center">
            
            {/* Background Ambient Cyan & Purple Glowing Blobs */}
            <div className="absolute -inset-8 rounded-full bg-gradient-to-tr from-cyan-500/25 via-purple-600/20 to-sky-400/25 blur-3xl opacity-70 animate-pulse pointer-events-none" />
            <div className="absolute -inset-16 rounded-full bg-cyan-400/10 blur-[90px] pointer-events-none" />

            {/* Futuristic Tech HUD / Constellation Rings */}
            <svg
              className="absolute -inset-12 w-[calc(100%+6rem)] h-[calc(100%+6rem)] pointer-events-none opacity-40 animate-spin-slow"
              viewBox="0 0 500 500"
            >
              <circle
                cx="250"
                cy="250"
                r="240"
                fill="none"
                stroke="url(#hero-gradient-ring)"
                strokeWidth="1.5"
                strokeDasharray="8 12"
              />
              <circle
                cx="250"
                cy="250"
                r="215"
                fill="none"
                stroke="rgba(56, 189, 248, 0.3)"
                strokeWidth="1"
                strokeDasharray="4 8"
              />
              <defs>
                <linearGradient id="hero-gradient-ring" x1="0%" y1="0%" x2="100%" y2="100%">
                  <stop offset="0%" stopColor="#38bdf8" />
                  <stop offset="50%" stopColor="#8b5cf6" />
                  <stop offset="100%" stopColor="#22d3ee" />
                </linearGradient>
              </defs>
            </svg>

            {/* Orbiting Tech Light Particle */}
            <div className="absolute inset-0 rounded-full animate-spin-slow pointer-events-none">
              <div className="absolute top-2 left-1/2 -translate-x-1/2 w-3 h-3 rounded-full bg-cyan-300 shadow-[0_0_15px_#22d3ee] border-2 border-white" />
            </div>

            {/* The ONLY ONE Perfect Circular Profile Photo Frame */}
            <div className="relative w-[270px] h-[270px] sm:w-[360px] sm:h-[360px] lg:w-[430px] lg:h-[430px] xl:w-[450px] xl:h-[450px] aspect-square rounded-full p-2.5 sm:p-3.5 bg-gradient-to-tr from-cyan-500 via-purple-500 to-sky-400 shadow-[0_0_50px_rgba(56,189,248,0.35),0_0_30px_rgba(139,92,246,0.3)] transition-transform duration-500 hover:scale-[1.01]">
              
              {/* Outer Glassmorphic Border Ring */}
              <div className="w-full h-full rounded-full p-1.5 bg-[#050816] backdrop-blur-xl border border-cyan-400/30 flex items-center justify-center overflow-hidden">
                
                {/* Inner Image Container with Perfectly Centered Photo */}
                <div className="w-full h-full rounded-full overflow-hidden relative bg-[#091024]">
                  {/* Single Exact Uploaded Photo - Centered, Natural crop showing head and shoulders */}
                  <img
                    src={personalInfo.photo}
                    alt="SAVIKA V — AI & Data Science Portrait"
                    className="w-full h-full object-cover object-[center_20%] select-none pointer-events-none transition-transform duration-700 hover:scale-105"
                  />

                  {/* Soft Vignette & Reflection for High-End Glass Polish */}
                  <div className="absolute inset-0 rounded-full bg-gradient-to-b from-white/10 via-transparent to-black/30 pointer-events-none" />
                </div>

              </div>

            </div>

            {/* Floating AI Pill 1: AI & ML (Top Right) */}
            <motion.div
              animate={{ y: [0, -8, 0] }}
              transition={{ duration: 4, repeat: Infinity, ease: 'easeInOut' }}
              className="absolute -top-2 -right-1 sm:-right-4 px-3.5 py-2 rounded-xl bg-[#0b1329]/95 border border-cyan-400/40 backdrop-blur-xl shadow-xl shadow-cyan-950/70 flex items-center gap-2 text-xs font-semibold text-cyan-300 z-20"
            >
              <BrainCircuit className="w-4 h-4 text-cyan-400" />
              <span>AI & ML Enthusiast</span>
            </motion.div>

            {/* Floating AI Pill 2: Python Dev (Bottom Left) */}
            <motion.div
              animate={{ y: [0, 8, 0] }}
              transition={{ duration: 4.5, repeat: Infinity, ease: 'easeInOut', delay: 1 }}
              className="absolute -bottom-2 -left-1 sm:-left-4 px-3.5 py-2 rounded-xl bg-[#0b1329]/95 border border-purple-400/40 backdrop-blur-xl shadow-xl shadow-purple-950/70 flex items-center gap-2 text-xs font-semibold text-purple-300 z-20"
            >
              <Cpu className="w-4 h-4 text-purple-400" />
              <span>Python Developer</span>
            </motion.div>

            {/* Floating AI Pill 3: Verified Badge (Bottom Right) */}
            <motion.div
              animate={{ scale: [1, 1.05, 1] }}
              transition={{ duration: 3, repeat: Infinity, ease: 'easeInOut', delay: 0.5 }}
              className="absolute bottom-4 right-2 sm:right-6 px-3 py-1.5 rounded-full bg-[#050816]/90 border border-cyan-400/50 backdrop-blur-md shadow-lg shadow-cyan-900/50 flex items-center gap-1.5 text-[11px] font-bold text-cyan-300 z-20"
            >
              <CheckCircle2 className="w-3.5 h-3.5 text-cyan-400" />
              <span>Verified Profile</span>
            </motion.div>

            {/* Futuristic Corner HUD Accents */}
            <div className="absolute -top-6 -left-6 text-cyan-500/40 font-mono text-[10px] select-none pointer-events-none hidden sm:block">
              + [ AI.DS.2026 ]
            </div>
            <div className="absolute -bottom-6 -right-6 text-purple-500/40 font-mono text-[10px] select-none pointer-events-none hidden sm:block">
              [ SYS.ACTIVE ] +
            </div>

          </div>
        </motion.div>

      </div>
    </section>
  );
};
