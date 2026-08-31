import React from 'react';
import { motion } from 'framer-motion';
import { Briefcase, Building2, MapPin, Calendar, CheckCircle2, Cpu } from 'lucide-react';
import { internshipData } from '../data/portfolioData';

export const Experience: React.FC = () => {
  return (
    <section id="experience" className="py-20 px-4 sm:px-6 lg:px-8 relative z-10">
      <div className="max-w-5xl mx-auto">
        
        {/* Section Heading */}
        <div className="flex flex-col items-center text-center mb-16">
          <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-cyan-500/10 border border-cyan-500/20 text-cyan-300 text-xs font-semibold uppercase tracking-wider mb-3">
            <Briefcase className="w-3.5 h-3.5" />
            <span>Practical Experience</span>
          </div>
          <h2 className="text-3xl sm:text-4xl lg:text-5xl font-extrabold font-space text-white">
            Internship <span className="text-gradient">Experience</span>
          </h2>
          <div className="w-20 h-1 bg-gradient-to-r from-cyan-400 to-purple-500 rounded-full mt-4" />
        </div>

        {/* Experience Cards */}
        <div className="space-y-8">
          {internshipData.map((exp, idx) => (
            <motion.div
              key={idx}
              initial={{ opacity: 0, y: 25 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6 }}
              className="relative group rounded-3xl p-[1px] bg-gradient-to-r from-cyan-500/30 via-purple-500/30 to-blue-500/30 shadow-2xl"
            >
              <div className="rounded-[23px] bg-[#080e22] p-6 sm:p-8 md:p-10 backdrop-blur-xl border border-cyan-500/20 glass-panel-hover">
                
                {/* Top Row: Role, Type, Company & Dates */}
                <div className="flex flex-col md:flex-row md:items-center justify-between gap-4 pb-6 border-b border-slate-800/80">
                  <div>
                    <div className="inline-flex items-center gap-2 px-2.5 py-1 rounded-md bg-cyan-500/15 border border-cyan-400/30 text-cyan-300 text-xs font-semibold mb-2">
                      <Cpu className="w-3.5 h-3.5" />
                      <span>{exp.type}</span>
                    </div>
                    <h3 className="text-2xl sm:text-3xl font-bold font-space text-white">
                      {exp.role}
                    </h3>
                    <div className="flex flex-wrap items-center gap-4 mt-2 text-sm text-slate-300">
                      <span className="flex items-center gap-1.5 font-medium text-purple-300">
                        <Building2 className="w-4 h-4 text-purple-400" />
                        {exp.company}
                      </span>
                      <span className="flex items-center gap-1.5 text-slate-400">
                        <MapPin className="w-4 h-4 text-cyan-400" />
                        {exp.location}
                      </span>
                    </div>
                  </div>

                  <div className="self-start md:self-auto">
                    <span className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-xl bg-slate-900/90 border border-slate-700/80 text-cyan-400 text-xs sm:text-sm font-semibold shadow-inner">
                      <Calendar className="w-4 h-4" />
                      {exp.duration}
                    </span>
                  </div>
                </div>

                {/* Description Bullets */}
                <div className="py-6 space-y-3">
                  <h4 className="text-xs uppercase font-semibold text-slate-400 tracking-wider">
                    Key Contributions & Learnings:
                  </h4>
                  <ul className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                    {exp.description.map((item, dIdx) => (
                      <li
                        key={dIdx}
                        className="flex items-start gap-3 p-3 rounded-xl bg-slate-900/50 border border-slate-800/80 text-sm text-slate-300"
                      >
                        <CheckCircle2 className="w-4 h-4 text-cyan-400 shrink-0 mt-0.5" />
                        <span>{item}</span>
                      </li>
                    ))}
                  </ul>
                </div>

                {/* Technology Badges */}
                <div className="pt-4 border-t border-slate-800/80 flex flex-wrap items-center gap-2.5">
                  <span className="text-xs font-semibold text-slate-400 uppercase tracking-wider mr-2">
                    Technologies:
                  </span>
                  {exp.technologies.map((tech) => (
                    <span
                      key={tech}
                      className="px-3 py-1.5 rounded-lg bg-gradient-to-r from-cyan-500/10 to-purple-500/10 border border-cyan-400/30 text-cyan-200 text-xs font-semibold tracking-wide hover:border-cyan-400 transition-colors shadow-sm"
                    >
                      {tech}
                    </span>
                  ))}
                </div>

              </div>
            </motion.div>
          ))}
        </div>

      </div>
    </section>
  );
};
