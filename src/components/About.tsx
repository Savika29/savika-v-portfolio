import React from 'react';
import { motion } from 'framer-motion';
import { 
  GraduationCap, 
  Brain, 
  Briefcase,
  FolderGit2,
  Trophy,
  Sparkles,
  Cpu,
  Network,
  Activity,
  Workflow
} from 'lucide-react';
import { personalInfo, aboutCards } from '../data/portfolioData';

export const About: React.FC = () => {
  const getCardIcon = (iconName: string) => {
    switch (iconName) {
      case 'GraduationCap':
        return <GraduationCap className="w-4 h-4 text-cyan-400" />;
      case 'Briefcase':
        return <Briefcase className="w-4 h-4 text-purple-400" />;
      case 'FolderGit2':
        return <FolderGit2 className="w-4 h-4 text-sky-400" />;
      case 'Trophy':
        return <Trophy className="w-4 h-4 text-amber-400" />;
      default:
        return <Sparkles className="w-4 h-4 text-cyan-400" />;
    }
  };

  return (
    <section id="about" className="py-20 px-4 sm:px-6 lg:px-8 relative z-10">
      <div className="max-w-7xl mx-auto">
        
        {/* Section Heading */}
        <div className="flex flex-col items-center text-center mb-16">
          <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-cyan-500/10 border border-cyan-500/20 text-cyan-300 text-xs font-semibold uppercase tracking-wider mb-3">
            <Sparkles className="w-3.5 h-3.5" />
            <span>Profile Overview</span>
          </div>
          <h2 className="text-3xl sm:text-4xl lg:text-5xl font-extrabold font-space text-white">
            About <span className="text-gradient">Me</span>
          </h2>
          <div className="w-20 h-1 bg-gradient-to-r from-cyan-400 to-purple-500 rounded-full mt-4" />
        </div>

        {/* 50:50 Balanced Content Layout (Desktop) */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-10 items-stretch">
          
          {/* Left: Premium Animated AI Neural Graphic (No Profile Photo) */}
          <motion.div
            initial={{ opacity: 0, x: -30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.7 }}
            className="lg:col-span-6 flex flex-col justify-center"
          >
            <div className="relative w-full h-full min-h-[380px] sm:min-h-[460px] rounded-3xl p-6 sm:p-8 bg-[#080f28]/75 backdrop-blur-2xl border border-cyan-500/25 shadow-2xl overflow-hidden flex flex-col items-center justify-center group glass-panel-hover">
              
              {/* Background Glowing Orb & Ambient Radial Gradients */}
              <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-64 h-64 rounded-full bg-gradient-to-tr from-cyan-500/30 via-purple-600/25 to-blue-500/30 blur-3xl opacity-70 animate-pulse pointer-events-none" />
              <div className="absolute inset-0 bg-radial-gradient from-transparent via-[#080f28]/60 to-[#050816] pointer-events-none" />

              {/* Decorative Tech Circuit Grid Lines */}
              <div className="absolute inset-0 cyber-grid opacity-30 pointer-events-none" />

              {/* Central Animated Neural Network & Geometric Orbitals */}
              <div className="relative w-56 h-56 sm:w-64 sm:h-64 flex items-center justify-center my-4">
                
                {/* Outer Rotating Dashed Ring */}
                <svg className="absolute inset-0 w-full h-full animate-spin-slow pointer-events-none" viewBox="0 0 240 240">
                  <circle
                    cx="120"
                    cy="120"
                    r="112"
                    fill="none"
                    stroke="url(#about-circuit-gradient)"
                    strokeWidth="1.5"
                    strokeDasharray="6 10"
                  />
                  <circle
                    cx="120"
                    cy="120"
                    r="86"
                    fill="none"
                    stroke="rgba(34, 211, 238, 0.25)"
                    strokeWidth="1"
                    strokeDasharray="4 6"
                  />
                  <defs>
                    <linearGradient id="about-circuit-gradient" x1="0%" y1="0%" x2="100%" y2="100%">
                      <stop offset="0%" stopColor="#38bdf8" />
                      <stop offset="50%" stopColor="#8b5cf6" />
                      <stop offset="100%" stopColor="#22d3ee" />
                    </linearGradient>
                  </defs>
                </svg>

                {/* Counter-rotating Inner Ring */}
                <div 
                  className="absolute w-44 h-44 rounded-full border border-purple-500/30 pointer-events-none"
                  style={{ animation: 'spin 18s linear infinite reverse' }}
                />

                {/* Orbiting Tech Nodes */}
                <div className="absolute inset-0 rounded-full animate-spin-slow pointer-events-none">
                  <div className="absolute top-1 left-1/2 -translate-x-1/2 w-3 h-3 rounded-full bg-cyan-400 shadow-[0_0_12px_#22d3ee] border border-white" />
                  <div className="absolute bottom-1 left-1/2 -translate-x-1/2 w-2.5 h-2.5 rounded-full bg-purple-400 shadow-[0_0_12px_#8b5cf6] border border-white" />
                </div>

                {/* Central Holographic Neural Core */}
                <div className="relative w-24 h-24 sm:w-28 sm:h-28 rounded-2xl bg-[#091333] border-2 border-cyan-400/50 shadow-[0_0_30px_rgba(56,189,248,0.4)] flex items-center justify-center p-4 backdrop-blur-xl group-hover:scale-105 transition-transform duration-500">
                  <Brain className="w-12 h-12 text-cyan-300 animate-pulse" />
                  
                  {/* Subtle inner corner tech ticks */}
                  <span className="absolute top-1 left-1 w-1.5 h-1.5 bg-cyan-400" />
                  <span className="absolute top-1 right-1 w-1.5 h-1.5 bg-cyan-400" />
                  <span className="absolute bottom-1 left-1 w-1.5 h-1.5 bg-cyan-400" />
                  <span className="absolute bottom-1 right-1 w-1.5 h-1.5 bg-cyan-400" />
                </div>

              </div>

              {/* Floating Glassmorphic AI HUD Badges */}
              <motion.div
                animate={{ y: [0, -6, 0] }}
                transition={{ duration: 3.5, repeat: Infinity, ease: 'easeInOut' }}
                className="absolute top-4 left-4 sm:top-6 sm:left-6 px-3 py-1.5 rounded-xl bg-slate-900/90 border border-cyan-400/30 backdrop-blur-md shadow-lg shadow-cyan-950/50 flex items-center gap-2 text-xs font-semibold text-cyan-300"
              >
                <Network className="w-3.5 h-3.5 text-cyan-400" />
                <span>Neural Architecture</span>
              </motion.div>

              <motion.div
                animate={{ y: [0, 6, 0] }}
                transition={{ duration: 4, repeat: Infinity, ease: 'easeInOut', delay: 0.8 }}
                className="absolute top-4 right-4 sm:top-6 sm:right-6 px-3 py-1.5 rounded-xl bg-slate-900/90 border border-purple-400/30 backdrop-blur-md shadow-lg shadow-purple-950/50 flex items-center gap-2 text-xs font-semibold text-purple-300"
              >
                <Cpu className="w-3.5 h-3.5 text-purple-400" />
                <span>ML & Data Models</span>
              </motion.div>

              <motion.div
                animate={{ y: [0, -5, 0] }}
                transition={{ duration: 4.2, repeat: Infinity, ease: 'easeInOut', delay: 1.5 }}
                className="absolute bottom-4 sm:bottom-6 px-3.5 py-1.5 rounded-xl bg-slate-900/90 border border-sky-400/30 backdrop-blur-md shadow-lg shadow-sky-950/50 flex items-center gap-2 text-xs font-semibold text-sky-300"
              >
                <Activity className="w-3.5 h-3.5 text-sky-400" />
                <span>Intelligent Decision Systems</span>
              </motion.div>

              {/* Corner HUD Data Labels */}
              <div className="absolute bottom-2 left-4 text-[10px] font-mono text-cyan-500/40 select-none hidden sm:block">
                SYS::AI.CORE.ONLINE
              </div>
              <div className="absolute bottom-2 right-4 text-[10px] font-mono text-purple-500/40 select-none hidden sm:block">
                NODE_LATENCY &lt; 1ms
              </div>

            </div>
          </motion.div>

          {/* Right: Glass Card Bio & 4 Pillar Cards */}
          <motion.div
            initial={{ opacity: 0, x: 30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.7, delay: 0.2 }}
            className="lg:col-span-6 flex flex-col justify-between gap-6"
          >
            {/* Primary Bio Glass Card */}
            <div className="glass-panel rounded-3xl p-6 sm:p-8 border border-cyan-500/20 shadow-xl relative overflow-hidden flex-1 flex flex-col justify-center">
              <div className="absolute top-0 right-0 w-48 h-48 bg-cyan-500/5 rounded-full blur-3xl pointer-events-none" />
              
              <div className="flex items-center gap-2.5 mb-4">
                <div className="p-2 rounded-xl bg-cyan-500/10 border border-cyan-500/30 text-cyan-400">
                  <Workflow className="w-5 h-5" />
                </div>
                <div>
                  <span className="text-[11px] font-semibold uppercase tracking-wider text-cyan-400 block">Engineering Vision</span>
                  <h3 className="text-xl sm:text-2xl font-bold text-white font-space">
                    AI & Data Science Student
                  </h3>
                </div>
              </div>

              <div className="space-y-4 text-slate-300 text-sm sm:text-base leading-relaxed">
                {personalInfo.aboutBio.split('\n\n').map((paragraph, pIdx) => (
                  <p key={pIdx}>
                    {paragraph}
                  </p>
                ))}
              </div>
            </div>

            {/* 4 Glass Cards: Education, Internship, Projects, Achievements */}
            <div className="grid grid-cols-2 gap-3 sm:gap-4">
              {aboutCards.map((card) => (
                <div
                  key={card.title}
                  className="glass-panel p-4 sm:p-5 rounded-2xl border border-cyan-500/15 glass-panel-hover flex flex-col justify-between"
                >
                  <div className="flex items-center gap-2.5 mb-2">
                    <div className="p-2 rounded-lg bg-slate-900/90 border border-slate-700 text-cyan-400 shrink-0">
                      {getCardIcon(card.icon)}
                    </div>
                    <div>
                      <h4 className="text-xs sm:text-sm font-bold text-white leading-tight">
                        {card.title}
                      </h4>
                      <span className="text-[11px] font-medium text-cyan-400 block">
                        {card.subtitle}
                      </span>
                    </div>
                  </div>
                  <p className="text-[11px] text-slate-400 mt-1 font-medium">
                    {card.detail}
                  </p>
                </div>
              ))}
            </div>

          </motion.div>

        </div>

      </div>
    </section>
  );
};
