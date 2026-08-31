import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Terminal, Sparkles } from 'lucide-react';

interface LoadingScreenProps {
  onComplete: () => void;
}

export const LoadingScreen: React.FC<LoadingScreenProps> = ({ onComplete }) => {
  const [progress, setProgress] = useState(0);
  const [statusText, setStatusText] = useState('BOOTING AI CORE...');

  useEffect(() => {
    const statusMessages = [
      'BOOTING AI CORE...',
      'CALIBRATING NEURAL MODELS...',
      'LOADING SAVIKA.AI MATRIX...',
      'SYSTEM READY'
    ];

    const timer = setInterval(() => {
      setProgress((prev) => {
        if (prev >= 100) {
          clearInterval(timer);
          setTimeout(onComplete, 400);
          return 100;
        }
        const next = prev + Math.floor(Math.random() * 15) + 8;
        const msgIdx = Math.min(Math.floor((next / 100) * statusMessages.length), statusMessages.length - 1);
        setStatusText(statusMessages[msgIdx]);
        return Math.min(next, 100);
      });
    }, 90);

    return () => clearInterval(timer);
  }, [onComplete]);

  return (
    <AnimatePresence>
      <motion.div
        initial={{ opacity: 1 }}
        exit={{ opacity: 0, scale: 1.02 }}
        transition={{ duration: 0.5, ease: 'easeInOut' }}
        className="fixed inset-0 z-50 flex flex-col items-center justify-center bg-[#050816] text-white select-none px-4"
      >
        {/* Ambient Glowing Orbs */}
        <div className="absolute w-72 h-72 rounded-full bg-cyan-500/20 blur-[100px] pointer-events-none animate-pulse" />
        <div className="absolute w-72 h-72 rounded-full bg-purple-500/20 blur-[100px] pointer-events-none" />

        {/* Center Tech Logo */}
        <div className="relative mb-8 flex flex-col items-center">
          <div className="w-16 h-16 rounded-2xl bg-gradient-to-tr from-cyan-400 via-sky-400 to-purple-600 p-[2px] shadow-[0_0_40px_rgba(56,189,248,0.5)] mb-4 animate-bounce">
            <div className="w-full h-full bg-[#050816] rounded-[14px] flex items-center justify-center">
              <Terminal className="w-8 h-8 text-cyan-400" />
            </div>
          </div>

          <h1 className="text-2xl sm:text-3xl font-extrabold font-space tracking-wider text-white">
            SAVIKA
          </h1>
          <p className="text-xs text-slate-400 font-mono mt-1 flex items-center gap-1.5">
            <Sparkles className="w-3 h-3 text-cyan-400 animate-spin-slow" />
            <span>AI & DATA SCIENCE PORTFOLIO • 2026</span>
          </p>
        </div>

        {/* Progress Bar Container */}
        <div className="w-full max-w-xs sm:max-w-sm flex flex-col items-center gap-3">
          <div className="w-full h-1.5 bg-slate-900 rounded-full overflow-hidden border border-cyan-500/30 p-[1px]">
            <motion.div
              className="h-full bg-gradient-to-r from-cyan-400 via-sky-400 to-purple-500 rounded-full shadow-[0_0_12px_#38bdf8]"
              style={{ width: `${progress}%` }}
            />
          </div>

          {/* Status & Percentage */}
          <div className="w-full flex items-center justify-between text-[11px] font-mono text-slate-400">
            <span className="text-cyan-300">{statusText}</span>
            <span className="text-white font-bold">{progress}%</span>
          </div>
        </div>
      </motion.div>
    </AnimatePresence>
  );
};
