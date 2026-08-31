import React from 'react';
import { Heart, ArrowUp, Sparkles, Terminal } from 'lucide-react';
import { personalInfo } from '../data/portfolioData';

export const Footer: React.FC = () => {
  const scrollToTop = () => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  return (
    <footer className="relative z-10 bg-[#030612]/95 backdrop-blur-2xl py-12 px-4 sm:px-6 lg:px-8">
      
      {/* Animated Glow Line on top of footer */}
      <div className="absolute top-0 left-0 right-0 h-[1.5px] bg-slate-800">
        <div className="w-full h-full bg-gradient-to-r from-transparent via-cyan-400 to-transparent opacity-80 shadow-[0_0_12px_#38bdf8] animate-pulse" />
      </div>

      <div className="max-w-7xl mx-auto flex flex-col sm:flex-row items-center justify-between gap-6">
        
        {/* Brand & Copyright */}
        <div className="flex flex-col sm:items-start items-center text-center sm:text-left gap-1">
          <div className="flex items-center gap-2 text-sm font-bold font-space text-white">
            <div className="w-5 h-5 rounded-md bg-gradient-to-tr from-cyan-500 to-purple-600 p-[1px] flex items-center justify-center">
              <div className="w-full h-full bg-[#050816] rounded-[5px] flex items-center justify-center">
                <Terminal className="w-3 h-3 text-cyan-400" />
              </div>
            </div>
            <span>{personalInfo.name}</span>
          </div>

          <p className="text-xs text-slate-400 flex items-center gap-1.5 mt-1">
            <span>Designed & Developed by</span>
            <strong className="text-cyan-400 font-semibold">{personalInfo.name}</strong>
          </p>

          <p className="text-[11px] text-slate-500 font-medium">
            AI & Data Science Portfolio • 2026
          </p>
        </div>

        {/* Center Tagline with Heart Micro-Animation */}
        <div className="flex items-center gap-2 px-4 py-2 rounded-full bg-slate-900/80 border border-slate-800 text-xs text-slate-300 shadow-inner">
          <Sparkles className="w-3.5 h-3.5 text-cyan-400" />
          <span>Built for High-Impact Software & AI Engineering</span>
          <Heart className="w-3.5 h-3.5 text-rose-500 animate-pulse fill-rose-500" />
        </div>

        {/* Back to top button */}
        <div>
          <button
            onClick={scrollToTop}
            aria-label="Back to Top"
            className="p-3 rounded-xl bg-slate-900/90 border border-cyan-500/30 text-cyan-300 hover:text-white hover:bg-cyan-500/20 hover:border-cyan-400 shadow-lg shadow-cyan-950/50 transition-all hover:scale-105 active:scale-95 group flex items-center gap-2 text-xs font-semibold"
          >
            <span>Back to Top</span>
            <ArrowUp className="w-4 h-4 group-hover:-translate-y-0.5 transition-transform" />
          </button>
        </div>

      </div>
    </footer>
  );
};
