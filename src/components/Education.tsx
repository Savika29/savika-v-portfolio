import React from 'react';
import { motion } from 'framer-motion';
import { 
  GraduationCap, 
  School, 
  Calendar, 
  Award, 
  CheckCircle2, 
  Sparkles, 
  BookOpen, 
  Binary, 
  Layers
} from 'lucide-react';
import { educationData } from '../data/portfolioData';

export const Education: React.FC = () => {
  return (
    <section id="education" className="py-24 px-4 sm:px-6 lg:px-8 relative z-10 overflow-hidden">
      
      {/* Background Ambient Glow & AI Circuit Decorations */}
      <div className="absolute top-1/3 left-10 w-80 h-80 bg-cyan-500/10 rounded-full blur-[110px] pointer-events-none" />
      <div className="absolute bottom-10 right-10 w-80 h-80 bg-purple-500/10 rounded-full blur-[110px] pointer-events-none" />

      {/* Floating Background Academic & Tech Particles */}
      <div className="absolute inset-0 pointer-events-none overflow-hidden opacity-25">
        <motion.div
          animate={{ y: [0, -15, 0], rotate: [0, 8, 0] }}
          transition={{ duration: 6, repeat: Infinity, ease: 'easeInOut' }}
          className="absolute top-16 left-[8%] text-cyan-400"
        >
          <BookOpen className="w-8 h-8" />
        </motion.div>

        <motion.div
          animate={{ y: [0, 18, 0], rotate: [0, -10, 0] }}
          transition={{ duration: 7, repeat: Infinity, ease: 'easeInOut', delay: 1 }}
          className="absolute bottom-20 left-[12%] text-purple-400"
        >
          <Binary className="w-7 h-7" />
        </motion.div>

        <motion.div
          animate={{ y: [0, -20, 0], rotate: [0, 12, 0] }}
          transition={{ duration: 8, repeat: Infinity, ease: 'easeInOut', delay: 2 }}
          className="absolute top-28 right-[10%] text-sky-400"
        >
          <Sparkles className="w-8 h-8" />
        </motion.div>

        <motion.div
          animate={{ y: [0, 15, 0], rotate: [0, -8, 0] }}
          transition={{ duration: 6.5, repeat: Infinity, ease: 'easeInOut', delay: 1.5 }}
          className="absolute bottom-28 right-[8%] text-indigo-400"
        >
          <Layers className="w-7 h-7" />
        </motion.div>
      </div>

      <div className="max-w-5xl mx-auto relative z-10">
        
        {/* Section Heading */}
        <div className="flex flex-col items-center text-center mb-16 sm:mb-20">
          <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-purple-500/10 border border-purple-500/20 text-purple-300 text-xs font-semibold uppercase tracking-wider mb-3 backdrop-blur-md shadow-sm">
            <GraduationCap className="w-4 h-4 text-purple-400" />
            <span>Academic Qualifications</span>
          </div>
          <h2 className="text-3xl sm:text-4xl lg:text-5xl font-extrabold font-space text-white">
            Education <span className="text-gradient">Timeline</span>
          </h2>
          <div className="w-20 h-1 bg-gradient-to-r from-purple-400 to-cyan-500 rounded-full mt-4" />
        </div>

        {/* Vertical Glowing Timeline Container */}
        <div className="relative pl-6 sm:pl-10 md:pl-44 space-y-12">
          
          {/* Continuous Vertical Glowing Line */}
          <div className="absolute left-[11px] sm:left-[19px] md:left-[143px] top-4 bottom-4 w-[3px] bg-gradient-to-b from-cyan-400 via-purple-500 to-sky-400 shadow-[0_0_12px_#38bdf8] rounded-full" />

          {/* Education Card 1: College (Dr. MCET) */}
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
            className="relative group"
          >
            {/* Timeline Dot Node */}
            <div className="absolute -left-[30px] sm:-left-[38px] md:-left-[43px] top-6 w-10 h-10 rounded-full bg-[#050816] border-2 border-cyan-400 flex items-center justify-center shadow-[0_0_20px_#22d3ee] z-20 group-hover:scale-110 transition-transform">
              <div className="w-4 h-4 rounded-full bg-cyan-400 animate-pulse" />
              <div className="absolute inset-0 rounded-full border border-cyan-400 animate-ping opacity-40" />
            </div>

            {/* Desktop Left Date Badge */}
            <div className="hidden md:flex flex-col items-end absolute -left-44 top-6 w-32 text-right pr-4">
              <span className="text-xs font-bold text-cyan-300 font-space tracking-wide">
                Jun 2025 – Sep 2027
              </span>
              <span className="text-[10px] text-emerald-400 font-semibold uppercase flex items-center gap-1 mt-0.5">
                <span className="w-1.5 h-1.5 rounded-full bg-emerald-400 animate-ping" />
                Ongoing
              </span>
            </div>

            {/* Card Content (College) */}
            <div className="relative rounded-3xl p-[1px] bg-gradient-to-r from-cyan-500/40 via-blue-500/30 to-purple-500/30 shadow-2xl shadow-cyan-950/40">
              <div className="rounded-[23px] bg-[#070f28]/85 backdrop-blur-2xl p-6 sm:p-8 border border-cyan-500/25 glass-panel-hover overflow-hidden">
                
                {/* Mobile Date & Status Pill */}
                <div className="flex md:hidden items-center justify-between gap-2 mb-4 pb-3 border-b border-slate-800">
                  <span className="inline-flex items-center gap-1.5 text-xs font-semibold text-cyan-300 bg-cyan-950/60 px-2.5 py-1 rounded-md border border-cyan-500/30">
                    <Calendar className="w-3.5 h-3.5" />
                    <span>Jun 2025 – Sep 2027</span>
                  </span>
                  <span className="inline-flex items-center gap-1 text-[11px] font-bold text-emerald-400 bg-emerald-950/50 px-2.5 py-1 rounded-full border border-emerald-500/30">
                    <span className="w-1.5 h-1.5 rounded-full bg-emerald-400 animate-ping" />
                    Ongoing
                  </span>
                </div>

                {/* Header Row: Title & Badges */}
                <div className="flex flex-col lg:flex-row lg:items-start justify-between gap-4 mb-4">
                  <div className="flex items-start gap-3.5">
                    <div className="p-3 rounded-2xl bg-cyan-500/10 border border-cyan-400/30 text-cyan-400 shrink-0 shadow-inner group-hover:scale-105 transition-transform">
                      <GraduationCap className="w-6 h-6" />
                    </div>
                    <div>
                      <h3 className="text-xl sm:text-2xl font-bold font-space text-white group-hover:text-cyan-300 transition-colors">
                        {educationData[0].institution}
                      </h3>
                      <p className="text-cyan-400 text-sm font-semibold mt-1">
                        {educationData[0].degree}
                      </p>
                    </div>
                  </div>

                  {/* Desktop Badges (CGPA & Status) */}
                  <div className="flex flex-wrap items-center gap-2 self-start lg:self-auto">
                    <span className="inline-flex items-center gap-1.5 px-3.5 py-1.5 rounded-xl bg-gradient-to-r from-cyan-500/20 to-blue-500/20 border border-cyan-400/40 text-cyan-200 text-xs sm:text-sm font-extrabold shadow-sm">
                      <Award className="w-4 h-4 text-cyan-400" />
                      <span>CGPA: <strong className="text-white">8.55</strong></span>
                    </span>

                    <span className="hidden md:inline-flex items-center gap-1.5 px-3 py-1.5 rounded-xl bg-emerald-950/60 border border-emerald-500/30 text-emerald-300 text-xs font-bold">
                      <span className="w-2 h-2 rounded-full bg-emerald-400 animate-pulse" />
                      <span>Ongoing</span>
                    </span>
                  </div>
                </div>

                {/* Highlights */}
                {educationData[0].details && (
                  <div className="space-y-2 mt-5 pt-4 border-t border-slate-800/80">
                    {educationData[0].details.map((detail, dIdx) => (
                      <div key={dIdx} className="flex items-start gap-2.5 text-xs sm:text-sm text-slate-300">
                        <CheckCircle2 className="w-4 h-4 text-cyan-400 shrink-0 mt-0.5" />
                        <span>{detail}</span>
                      </div>
                    ))}
                  </div>
                )}

                {/* Card Corner Tech Accent */}
                <div className="absolute top-2 right-3 text-[9px] font-mono text-cyan-500/30 select-none">
                  [ COLLEGE.NODE.01 ]
                </div>

              </div>
            </div>
          </motion.div>

          {/* Education Card 2: School (Metro Matriculation) */}
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6, delay: 0.15 }}
            className="relative group"
          >
            {/* Timeline Dot Node */}
            <div className="absolute -left-[30px] sm:-left-[38px] md:-left-[43px] top-6 w-10 h-10 rounded-full bg-[#050816] border-2 border-purple-400 flex items-center justify-center shadow-[0_0_20px_#8b5cf6] z-20 group-hover:scale-110 transition-transform">
              <div className="w-4 h-4 rounded-full bg-purple-400" />
            </div>

            {/* Desktop Left Date Badge */}
            <div className="hidden md:flex flex-col items-end absolute -left-44 top-6 w-32 text-right pr-4">
              <span className="text-xs font-bold text-purple-300 font-space tracking-wide">
                Apr 2023
              </span>
              <span className="text-[10px] text-slate-400 font-semibold uppercase">
                Completed
              </span>
            </div>

            {/* Card Content (School - Purple Gradient Card) */}
            <div className="relative rounded-3xl p-[1px] bg-gradient-to-r from-purple-500/40 via-indigo-500/30 to-cyan-500/30 shadow-2xl shadow-purple-950/40">
              <div className="rounded-[23px] bg-[#0c0926]/85 backdrop-blur-2xl p-6 sm:p-8 border border-purple-500/25 glass-panel-hover overflow-hidden">
                
                {/* Mobile Date Pill */}
                <div className="flex md:hidden items-center justify-between gap-2 mb-4 pb-3 border-b border-slate-800">
                  <span className="inline-flex items-center gap-1.5 text-xs font-semibold text-purple-300 bg-purple-950/60 px-2.5 py-1 rounded-md border border-purple-500/30">
                    <Calendar className="w-3.5 h-3.5" />
                    <span>Apr 2023</span>
                  </span>
                  <span className="text-[11px] font-bold text-slate-400 uppercase">
                    Completed
                  </span>
                </div>

                {/* Header Row: Title & Badges */}
                <div className="flex flex-col lg:flex-row lg:items-start justify-between gap-4 mb-4">
                  <div className="flex items-start gap-3.5">
                    <div className="p-3 rounded-2xl bg-purple-500/10 border border-purple-400/30 text-purple-400 shrink-0 shadow-inner group-hover:scale-105 transition-transform">
                      <School className="w-6 h-6" />
                    </div>
                    <div>
                      <h3 className="text-xl sm:text-2xl font-bold font-space text-white group-hover:text-purple-300 transition-colors">
                        {educationData[1].institution}
                      </h3>
                      <p className="text-purple-300 text-sm font-semibold mt-1">
                        {educationData[1].degree}
                      </p>
                    </div>
                  </div>

                  {/* Percentage Badge */}
                  <div className="self-start lg:self-auto">
                    <span className="inline-flex items-center gap-1.5 px-3.5 py-1.5 rounded-xl bg-gradient-to-r from-purple-500/20 to-indigo-500/20 border border-purple-400/40 text-purple-200 text-xs sm:text-sm font-extrabold shadow-sm">
                      <Award className="w-4 h-4 text-purple-400" />
                      <span>HSC Percentage: <strong className="text-white">89.83%</strong></span>
                    </span>
                  </div>
                </div>

                {/* Highlights */}
                {educationData[1].details && (
                  <div className="space-y-2 mt-5 pt-4 border-t border-slate-800/80">
                    {educationData[1].details.map((detail, dIdx) => (
                      <div key={dIdx} className="flex items-start gap-2.5 text-xs sm:text-sm text-slate-300">
                        <CheckCircle2 className="w-4 h-4 text-purple-400 shrink-0 mt-0.5" />
                        <span>{detail}</span>
                      </div>
                    ))}
                  </div>
                )}

                {/* Card Corner Tech Accent */}
                <div className="absolute top-2 right-3 text-[9px] font-mono text-purple-500/30 select-none">
                  [ SCHOOL.NODE.02 ]
                </div>

              </div>
            </div>
          </motion.div>

        </div>

      </div>
    </section>
  );
};
