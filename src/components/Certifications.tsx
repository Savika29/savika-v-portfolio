import React from 'react';
import { motion } from 'framer-motion';
import { Award, CheckCircle2, ShieldCheck, Calendar, Building, Sparkles } from 'lucide-react';
import { certificationsData } from '../data/portfolioData';

export const Certifications: React.FC = () => {
  return (
    <section id="certifications" className="py-20 px-4 sm:px-6 lg:px-8 relative z-10">
      <div className="max-w-6xl mx-auto">
        
        {/* Section Heading */}
        <div className="flex flex-col items-center text-center mb-16">
          <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-cyan-500/10 border border-cyan-500/20 text-cyan-300 text-xs font-semibold uppercase tracking-wider mb-3">
            <Award className="w-3.5 h-3.5" />
            <span>Credentials & Accreditations</span>
          </div>
          <h2 className="text-3xl sm:text-4xl lg:text-5xl font-extrabold font-space text-white">
            Verified <span className="text-gradient">Certifications</span>
          </h2>
          <div className="w-20 h-1 bg-gradient-to-r from-cyan-400 to-purple-500 rounded-full mt-4" />
        </div>

        {/* Certifications Grid */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          {certificationsData.map((cert, index) => (
            <motion.div
              key={index}
              initial={{ opacity: 0, y: 25 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: index * 0.15 }}
              className="glass-panel p-6 sm:p-7 rounded-2xl border border-cyan-500/20 glass-panel-hover flex flex-col justify-between relative group"
            >
              {/* Verified Ribbon / Glow Badge */}
              <div className="flex items-center justify-between gap-2 mb-4">
                <div className="inline-flex items-center gap-1.5 px-2.5 py-1 rounded-full bg-emerald-500/15 border border-emerald-400/30 text-emerald-300 text-[11px] font-semibold">
                  <ShieldCheck className="w-3.5 h-3.5 text-emerald-400" />
                  <span>Verified Credential</span>
                </div>

                {cert.year && (
                  <span className="inline-flex items-center gap-1 text-xs text-slate-400">
                    <Calendar className="w-3 h-3 text-cyan-400" />
                    <span>{cert.year}</span>
                  </span>
                )}
              </div>

              {/* Certificate Title */}
              <div>
                <h3 className="text-lg sm:text-xl font-bold font-space text-white mb-2 group-hover:text-cyan-300 transition-colors">
                  {cert.title}
                </h3>

                {/* Organization */}
                <div className="space-y-1 mt-3">
                  <div className="flex items-center gap-2 text-sm text-cyan-400 font-medium">
                    <Building className="w-4 h-4 shrink-0 text-cyan-400" />
                    <span>{cert.organization}</span>
                  </div>
                  {cert.subOrg && (
                    <div className="text-xs text-purple-300 pl-6 font-medium">
                      {cert.subOrg}
                    </div>
                  )}
                </div>
              </div>

              {/* Bottom Verification Indicator */}
              <div className="mt-6 pt-4 border-t border-slate-800/80 flex items-center justify-between text-xs text-slate-400">
                <span className="flex items-center gap-1.5 text-emerald-400 font-medium">
                  <CheckCircle2 className="w-3.5 h-3.5" />
                  <span>Authenticated</span>
                </span>
                <Sparkles className="w-3.5 h-3.5 text-cyan-400 opacity-60" />
              </div>

            </motion.div>
          ))}
        </div>

      </div>
    </section>
  );
};
