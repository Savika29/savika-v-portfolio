import React from 'react';
import { motion } from 'framer-motion';
import { 
  FolderGit2, 
  Github, 
  Eye, 
  Calendar, 
  CheckCircle2, 
  Lock
} from 'lucide-react';
import { projectsData } from '../data/portfolioData';
import { ProjectItem } from '../types';

interface ProjectsProps {
  onSelectProject: (project: ProjectItem) => void;
  onOpenSocialPlaceholder: (platform: string) => void;
}

export const Projects: React.FC<ProjectsProps> = ({
  onSelectProject,
  onOpenSocialPlaceholder,
}) => {
  return (
    <section id="projects" className="py-20 px-4 sm:px-6 lg:px-8 relative z-10">
      <div className="max-w-7xl mx-auto">
        
        {/* Section Heading */}
        <div className="flex flex-col items-center text-center mb-16">
          <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-purple-500/10 border border-purple-500/20 text-purple-300 text-xs font-semibold uppercase tracking-wider mb-3">
            <FolderGit2 className="w-3.5 h-3.5" />
            <span>Featured Engineering</span>
          </div>
          <h2 className="text-3xl sm:text-4xl lg:text-5xl font-extrabold font-space text-white">
            Featured <span className="text-gradient">Projects</span>
          </h2>
          <div className="w-20 h-1 bg-gradient-to-r from-purple-400 to-cyan-500 rounded-full mt-4" />
        </div>

        {/* Project Cards Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {projectsData.map((project, index) => (
            <motion.div
              key={project.id}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6, delay: index * 0.15 }}
              className="glass-panel h-full rounded-2xl border border-cyan-500/20 flex flex-col justify-between overflow-hidden group glass-panel-hover p-6 sm:p-7 relative shadow-xl"
            >
              {/* Subtle neon corner highlight */}
              <div className="absolute top-0 right-0 w-32 h-32 bg-gradient-to-br from-cyan-500/10 to-purple-500/0 rounded-bl-full pointer-events-none group-hover:scale-110 transition-transform" />

              <div>
                {/* Top Duration & Index Tag */}
                <div className="flex items-center justify-between gap-2 mb-4">
                  <span className="inline-flex items-center gap-1.5 text-xs font-semibold text-cyan-400 bg-cyan-950/50 px-2.5 py-1 rounded-md border border-cyan-500/20">
                    <Calendar className="w-3 h-3" />
                    <span>{project.duration}</span>
                  </span>
                  <span className="text-xs font-bold font-space text-slate-500">
                    0{index + 1}
                  </span>
                </div>

                {/* Project Title */}
                <h3 className="text-xl sm:text-2xl font-bold text-white font-space mb-3 group-hover:text-cyan-300 transition-colors">
                  {project.title}
                </h3>

                {/* Description */}
                <p className="text-slate-300 text-xs sm:text-sm leading-relaxed mb-6">
                  {project.description}
                </p>

                {/* Features List */}
                <div className="space-y-1.5 mb-6 bg-slate-900/50 p-3 rounded-xl border border-slate-800">
                  <span className="text-[11px] font-semibold text-slate-400 uppercase tracking-wider block mb-1">
                    Key Features:
                  </span>
                  <div className="grid grid-cols-2 gap-1.5">
                    {project.features.map((feature, fIdx) => (
                      <div key={fIdx} className="flex items-center gap-1.5 text-xs text-slate-300">
                        <CheckCircle2 className="w-3 h-3 text-cyan-400 shrink-0" />
                        <span className="truncate">{feature}</span>
                      </div>
                    ))}
                  </div>
                </div>

                {/* Tech Stack Badges */}
                <div className="flex flex-wrap gap-1.5 mb-6">
                  {project.techStack.map((tech) => (
                    <span
                      key={tech}
                      className="px-2.5 py-1 rounded-md bg-slate-800/80 border border-slate-700 text-slate-300 text-[11px] font-medium"
                    >
                      {tech}
                    </span>
                  ))}
                </div>
              </div>

              {/* Action Buttons */}
              <div className="pt-4 border-t border-slate-800/80 flex items-center justify-between gap-2">
                <div className="flex items-center gap-2">
                  {/* GitHub Button */}
                  <button
                    onClick={() => onOpenSocialPlaceholder('GitHub')}
                    className="p-2 rounded-lg bg-slate-800 hover:bg-slate-700 border border-slate-700 text-slate-200 text-xs font-semibold flex items-center gap-1.5 hover:text-cyan-300 transition-all"
                    title="View GitHub Repository"
                  >
                    <Github className="w-3.5 h-3.5" />
                    <span>GitHub</span>
                  </button>

                  {/* Disabled Live Demo button */}
                  <button
                    disabled
                    title="Live Demo is disabled per verified profile rules"
                    className="p-2 rounded-lg bg-slate-900/50 border border-slate-800 text-slate-500 text-xs font-medium flex items-center gap-1.5 cursor-not-allowed opacity-60"
                  >
                    <Lock className="w-3 h-3" />
                    <span>Demo</span>
                  </button>
                </div>

                {/* Details Button */}
                <button
                  onClick={() => onSelectProject(project)}
                  className="px-3.5 py-2 rounded-lg bg-cyan-500/15 hover:bg-cyan-500/25 border border-cyan-500/40 text-cyan-300 text-xs font-semibold flex items-center gap-1.5 shadow-sm transition-all hover:scale-105"
                >
                  <Eye className="w-3.5 h-3.5" />
                  <span>Details</span>
                </button>
              </div>

            </motion.div>
          ))}
        </div>

      </div>
    </section>
  );
};
