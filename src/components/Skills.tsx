import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { 
  Code2, 
  Brain, 
  Database, 
  Wrench, 
  Sparkles, 
  Check, 
  Layers,
  Terminal,
  Cpu
} from 'lucide-react';
import { skillsData } from '../data/portfolioData';

export const Skills: React.FC = () => {
  const [selectedCategory, setSelectedCategory] = useState<string>('All');

  const categories = ['All', ...skillsData.map((s) => s.category)];

  const getCategoryIcon = (category: string) => {
    switch (category) {
      case 'Programming':
        return <Code2 className="w-5 h-5 text-cyan-400" />;
      case 'AI & Data Science':
        return <Brain className="w-5 h-5 text-purple-400" />;
      case 'Database':
        return <Database className="w-5 h-5 text-sky-400" />;
      case 'Tools':
        return <Wrench className="w-5 h-5 text-amber-400" />;
      case 'Soft Skills':
        return <Sparkles className="w-5 h-5 text-emerald-400" />;
      default:
        return <Layers className="w-5 h-5 text-cyan-400" />;
    }
  };

  const filteredCategories = selectedCategory === 'All'
    ? skillsData
    : skillsData.filter((s) => s.category === selectedCategory);

  return (
    <section id="skills" className="py-20 px-4 sm:px-6 lg:px-8 relative z-10">
      <div className="max-w-7xl mx-auto">
        
        {/* Section Heading */}
        <div className="flex flex-col items-center text-center mb-12">
          <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-cyan-500/10 border border-cyan-500/20 text-cyan-300 text-xs font-semibold uppercase tracking-wider mb-3">
            <Cpu className="w-3.5 h-3.5" />
            <span>Technical & Professional Capabilities</span>
          </div>
          <h2 className="text-3xl sm:text-4xl lg:text-5xl font-extrabold font-space text-white">
            Core <span className="text-gradient">Skills</span>
          </h2>
          <div className="w-20 h-1 bg-gradient-to-r from-cyan-400 to-purple-500 rounded-full mt-4" />
        </div>

        {/* Filter Tabs */}
        <div className="flex flex-wrap items-center justify-center gap-2 mb-12">
          {categories.map((cat) => {
            const isActive = selectedCategory === cat;
            return (
              <button
                key={cat}
                onClick={() => setSelectedCategory(cat)}
                className={`px-3.5 py-1.5 rounded-xl text-xs sm:text-sm font-semibold transition-all duration-300 relative ${
                  isActive
                    ? 'text-white bg-gradient-to-r from-cyan-500 to-blue-600 shadow-lg shadow-cyan-500/30 scale-105'
                    : 'text-slate-300 bg-slate-900/70 border border-slate-700/60 hover:border-cyan-500/30 hover:text-white'
                }`}
              >
                {cat}
              </button>
            );
          })}
        </div>

        {/* Skills Cards Grid: 2 columns mobile/tablet, 4 columns desktop */}
        <motion.div 
          layout
          className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4 sm:gap-6"
        >
          <AnimatePresence>
            {filteredCategories.map((group) => (
              <motion.div
                key={group.category}
                layout
                initial={{ opacity: 0, scale: 0.95 }}
                animate={{ opacity: 1, scale: 1 }}
                exit={{ opacity: 0, scale: 0.95 }}
                transition={{ duration: 0.4 }}
                className="glass-panel p-5 sm:p-6 rounded-2xl border border-cyan-500/20 glass-panel-hover flex flex-col justify-between"
              >
                <div>
                  {/* Category Header */}
                  <div className="flex items-center gap-3 pb-3 mb-4 border-b border-slate-800/80">
                    <div className="p-2.5 rounded-xl bg-slate-900 border border-slate-700/80 shrink-0">
                      {getCategoryIcon(group.category)}
                    </div>
                    <div>
                      <h3 className="text-base sm:text-lg font-bold text-white font-space">
                        {group.category}
                      </h3>
                      <p className="text-[11px] text-slate-400">
                        {group.skills.length} competencies
                      </p>
                    </div>
                  </div>

                  {/* Skill Badges List */}
                  <div className="flex flex-col gap-2">
                    {group.skills.map((skill) => (
                      <div
                        key={skill}
                        className="group/skill flex items-center gap-2 px-3 py-2 rounded-xl bg-[#09112a] border border-cyan-500/15 hover:border-cyan-400/60 text-slate-200 text-xs sm:text-sm font-medium transition-all hover:translate-x-1 shadow-sm"
                      >
                        <div className="w-4 h-4 rounded-full bg-cyan-500/20 flex items-center justify-center text-cyan-400 group-hover/skill:bg-cyan-500 group-hover/skill:text-black transition-colors shrink-0">
                          <Check className="w-2.5 h-2.5 stroke-[3]" />
                        </div>
                        <span className="font-semibold text-slate-100 text-xs sm:text-sm">{skill}</span>
                      </div>
                    ))}
                  </div>
                </div>

                {/* Bottom verification bar */}
                <div className="mt-5 pt-3 border-t border-slate-800/60 flex items-center justify-between text-[10px] sm:text-[11px] text-slate-400">
                  <span className="flex items-center gap-1">
                    <Terminal className="w-3 h-3 text-cyan-400" />
                    <span>Verified Academic</span>
                  </span>
                  <span className="text-cyan-400 font-semibold">100%</span>
                </div>

              </motion.div>
            ))}
          </AnimatePresence>
        </motion.div>

      </div>
    </section>
  );
};
