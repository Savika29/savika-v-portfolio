import React from 'react';
import { motion } from 'framer-motion';
import { Trophy, Award, Sparkles, Calendar, Target, Flame } from 'lucide-react';
import { achievementsData } from '../data/portfolioData';

export const Achievements: React.FC = () => {
  return (
    <section id="achievements" className="py-20 px-4 sm:px-6 lg:px-8 relative z-10">
      <div className="max-w-6xl mx-auto">
        
        {/* Section Heading */}
        <div className="flex flex-col items-center text-center mb-16">
          <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-purple-500/10 border border-purple-500/20 text-purple-300 text-xs font-semibold uppercase tracking-wider mb-3">
            <Trophy className="w-3.5 h-3.5" />
            <span>Honors & Recognitions</span>
          </div>
          <h2 className="text-3xl sm:text-4xl lg:text-5xl font-extrabold font-space text-white">
            Key <span className="text-gradient">Achievements</span>
          </h2>
          <div className="w-20 h-1 bg-gradient-to-r from-purple-400 to-cyan-500 rounded-full mt-4" />
        </div>

        {/* Achievements Grid */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          {achievementsData.map((item, index) => (
            <motion.div
              key={index}
              initial={{ opacity: 0, scale: 0.95 }}
              whileInView={{ opacity: 1, scale: 1 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: index * 0.15 }}
              className="glass-panel p-6 sm:p-7 rounded-2xl border border-purple-500/25 glass-panel-hover flex flex-col justify-between relative overflow-hidden group shadow-lg shadow-purple-950/20"
            >
              {/* Top Accent Icon & Tag */}
              <div>
                <div className="flex items-center justify-between gap-2 mb-4">
                  <div className="p-2.5 rounded-xl bg-purple-500/15 border border-purple-400/30 text-purple-400 group-hover:scale-110 transition-transform">
                    {index === 0 ? (
                      <Trophy className="w-5 h-5 text-amber-400" />
                    ) : index === 1 ? (
                      <Flame className="w-5 h-5 text-cyan-400" />
                    ) : (
                      <Award className="w-5 h-5 text-purple-400" />
                    )}
                  </div>

                  <span className="inline-flex items-center gap-1 text-xs font-semibold text-cyan-400 bg-cyan-950/40 px-2.5 py-1 rounded-md border border-cyan-500/20">
                    <Calendar className="w-3 h-3" />
                    <span>{item.year}</span>
                  </span>
                </div>

                <div className="inline-block px-2.5 py-0.5 rounded-md bg-purple-500/10 text-purple-300 text-[11px] font-semibold uppercase tracking-wider mb-2 border border-purple-500/20">
                  {item.tag}
                </div>

                <h3 className="text-base sm:text-lg font-bold text-white font-space leading-snug group-hover:text-cyan-300 transition-colors">
                  {item.title}
                </h3>
              </div>

              {/* Bottom Subtle Bar */}
              <div className="mt-6 pt-4 border-t border-slate-800/80 flex items-center justify-between text-xs text-slate-400">
                <span className="flex items-center gap-1.5 text-slate-300 text-[11px]">
                  <Target className="w-3.5 h-3.5 text-purple-400" />
                  <span>Merit Validated</span>
                </span>
                <Sparkles className="w-3.5 h-3.5 text-purple-400 opacity-60" />
              </div>

            </motion.div>
          ))}
        </div>

      </div>
    </section>
  );
};
