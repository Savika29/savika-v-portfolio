import React from 'react';
import { motion } from 'framer-motion';
import { Palette, HeartHandshake, Sparkles, Feather, Users } from 'lucide-react';
import { extracurricularData } from '../data/portfolioData';

export const Extracurricular: React.FC = () => {
  return (
    <section id="extracurricular" className="py-20 px-4 sm:px-6 lg:px-8 relative z-10">
      <div className="max-w-6xl mx-auto">
        
        {/* Section Heading */}
        <div className="flex flex-col items-center text-center mb-16">
          <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-cyan-500/10 border border-cyan-500/20 text-cyan-300 text-xs font-semibold uppercase tracking-wider mb-3">
            <Feather className="w-3.5 h-3.5" />
            <span>Beyond Academics</span>
          </div>
          <h2 className="text-3xl sm:text-4xl lg:text-5xl font-extrabold font-space text-white">
            Extracurricular <span className="text-gradient">Activities</span>
          </h2>
          <div className="w-20 h-1 bg-gradient-to-r from-cyan-400 to-purple-500 rounded-full mt-4" />
        </div>

        {/* Cards Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
          {extracurricularData.map((item, index) => (
            <motion.div
              key={index}
              initial={{ opacity: 0, y: 25 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6, delay: index * 0.15 }}
              className="glass-panel p-6 sm:p-8 rounded-3xl border border-cyan-500/20 glass-panel-hover flex flex-col justify-between relative overflow-hidden group"
            >
              {/* Background ambient radial */}
              <div className="absolute top-0 right-0 w-40 h-40 bg-gradient-to-br from-purple-500/10 to-transparent rounded-full pointer-events-none" />

              <div>
                {/* Header with Icon & Tag */}
                <div className="flex items-center justify-between gap-3 mb-5">
                  <div className="p-3 rounded-2xl bg-[#0b142d] border border-cyan-400/30 text-cyan-400 group-hover:scale-105 transition-transform shadow-inner">
                    {index === 0 ? (
                      <HeartHandshake className="w-6 h-6 text-cyan-400" />
                    ) : (
                      <Palette className="w-6 h-6 text-purple-400" />
                    )}
                  </div>

                  <span className="px-3 py-1 rounded-full bg-cyan-950/60 border border-cyan-500/30 text-cyan-300 text-xs font-semibold">
                    {item.tag}
                  </span>
                </div>

                {/* Title */}
                <h3 className="text-xl sm:text-2xl font-bold font-space text-white mb-3 group-hover:text-cyan-300 transition-colors">
                  {item.title}
                </h3>

                {/* Description */}
                <p className="text-slate-300 text-sm leading-relaxed">
                  {item.description}
                </p>
              </div>

              {/* Bottom decorative bar */}
              <div className="mt-8 pt-4 border-t border-slate-800/80 flex items-center justify-between text-xs text-slate-400">
                <span className="flex items-center gap-1.5 text-cyan-400 font-medium">
                  {index === 0 ? (
                    <Users className="w-3.5 h-3.5" />
                  ) : (
                    <Sparkles className="w-3.5 h-3.5" />
                  )}
                  <span>{index === 0 ? 'Social & Civic Service' : 'Creative Precision'}</span>
                </span>
                <span className="text-[11px] text-slate-400">Verified</span>
              </div>

            </motion.div>
          ))}
        </div>

      </div>
    </section>
  );
};
