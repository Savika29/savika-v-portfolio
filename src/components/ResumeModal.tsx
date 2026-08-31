import React, { useRef } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { 
  X, 
  Printer, 
  Download,
  Mail, 
  Phone, 
  Copy, 
  Check 
} from 'lucide-react';
import { 
  personalInfo, 
  educationData, 
  internshipData, 
  skillsData, 
  projectsData, 
  certificationsData, 
  achievementsData, 
  extracurricularData 
} from '../data/portfolioData';

interface ResumeModalProps {
  isOpen: boolean;
  onClose: () => void;
}

export const ResumeModal: React.FC<ResumeModalProps> = ({ isOpen, onClose }) => {
  const [copied, setCopied] = React.useState(false);
  const printRef = useRef<HTMLDivElement>(null);

  if (!isOpen) return null;

  const handlePrint = () => {
    window.print();
  };

  const handleCopyText = () => {
    const resumeText = `
SAVIKA V - AI & Data Science Student
Email: ${personalInfo.email}
Phone: ${personalInfo.phone}

SUMMARY:
${personalInfo.aboutBio}

EDUCATION:
- Dr. Mahalingam College of Engineering and Technology: B.Tech Artificial Intelligence and Data Science (Jun 2025 – Sep 2027) | CGPA: 8.55 (Ongoing)
- Metro Matriculation Higher Secondary School: HSC (Apr 2023) | Percentage: 89.83%

INTERNSHIP:
- Python with Data Science (Onsite) at Accent Techno Soft, Coimbatore (Jun 2025)
  * Learned Pandas and NumPy.
  * Applied Machine Learning concepts.
  * Performed Data Validation.
  * Worked on Exploratory Data Analysis tasks.

TECHNICAL SKILLS:
- Programming: Python, Java
- AI & Data Science: Machine Learning, Exploratory Data Analysis, Data Validation
- Databases: MySQL, MongoDB (Basics)
- Tools: Power BI, VS Code, IntelliJ IDEA
- Soft Skills: Analytical Thinking, Logical Thinking, Verbal Communication, Written Communication

PROJECTS:
1. HR AI Website (Dec 2024 – Mar 2025) [Python, Flask, Rasa, SQLite]
   * Developed an AI-powered HR chatbot using Rasa, Flask and SQLite to automate employee queries and HR workflow management.
2. Deepfake Detection on Image (Aug 2025 – Nov 2025) [Python, TensorFlow, OpenCV]
   * Designed a Dense CNN model using Python and TensorFlow to detect manipulated facial images. Implemented image preprocessing and feature extraction using OpenCV.
3. Zoo Management System (Aug 2023 – Sep 2023) [Java, MySQL]
   * Built a Java and MySQL application to manage animal records using CRUD operations.

CERTIFICATIONS:
- Lingua Skills — CEFR B1 Grade | Cambridge Assessment English (2024)
- Communication, Teamwork and Professional Skills | NPTEL, IIT Roorkee
- Exploratory Data Analysis and Data Visualization | Coursera (2025)

ACHIEVEMENTS:
- Secured 3rd Prize in Quiz Mania conducted by AI & DS Department, MCET (2024)
- Participated in Smart India Hackathon (2025)
- Merit Award for Highest Mark in French (2023)

EXTRACURRICULAR:
- NSS Volunteer for Two Years
- Professional Pencil Sketch Artist focused on expressive and detail-oriented artwork
    `.trim();

    navigator.clipboard.writeText(resumeText);
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  };

  return (
    <AnimatePresence>
      <div className="fixed inset-0 z-50 flex items-center justify-center p-2 sm:p-4 md:p-6 overflow-y-auto">
        {/* Backdrop */}
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          onClick={onClose}
          className="fixed inset-0 bg-black/80 backdrop-blur-md no-print"
        />

        {/* Modal Window */}
        <motion.div
          initial={{ opacity: 0, scale: 0.95, y: 15 }}
          animate={{ opacity: 1, scale: 1, y: 0 }}
          exit={{ opacity: 0, scale: 0.95, y: 15 }}
          className="relative z-10 w-full max-w-4xl bg-[#091024] border border-cyan-500/30 rounded-3xl p-4 sm:p-8 shadow-2xl my-6 max-h-[92vh] flex flex-col"
        >
          {/* Top Modal Controls */}
          <div className="flex items-center justify-between pb-4 border-b border-slate-800 shrink-0 no-print">
            <div className="flex items-center gap-2">
              <span className="w-3 h-3 rounded-full bg-cyan-400 animate-pulse" />
              <h3 className="text-base sm:text-lg font-bold text-white font-space">
                ATS-Optimized Resume Preview
              </h3>
            </div>

            <div className="flex items-center gap-2">
              <button
                onClick={handleCopyText}
                className="flex items-center gap-1.5 px-3 py-1.5 rounded-lg bg-slate-800 hover:bg-slate-700 text-slate-200 text-xs font-semibold transition-colors"
                title="Copy plain text for job applications"
              >
                {copied ? <Check className="w-3.5 h-3.5 text-emerald-400" /> : <Copy className="w-3.5 h-3.5" />}
                <span className="hidden sm:inline">{copied ? 'Copied!' : 'Copy Text'}</span>
              </button>

              <a
                href="/SAVIKA_V_Resume.pdf"
                download="SAVIKA_V_Resume.pdf"
                className="flex items-center gap-1.5 px-3.5 py-1.5 rounded-lg bg-gradient-to-r from-purple-500 to-indigo-600 text-white text-xs font-semibold shadow-md hover:opacity-95 transition-all"
                title="Download PDF File directly"
              >
                <Download className="w-3.5 h-3.5" />
                <span>Download PDF</span>
              </a>

              <button
                onClick={handlePrint}
                className="flex items-center gap-1.5 px-3.5 py-1.5 rounded-lg bg-gradient-to-r from-cyan-500 to-blue-600 text-white text-xs font-semibold shadow-md hover:opacity-95 transition-all"
                title="Print or Save as PDF"
              >
                <Printer className="w-3.5 h-3.5" />
                <span>Print</span>
              </button>

              <button
                onClick={onClose}
                className="p-1.5 rounded-lg text-slate-400 hover:text-white bg-slate-800/80 hover:bg-slate-700 transition-colors ml-2"
              >
                <X className="w-5 h-5" />
              </button>
            </div>
          </div>

          {/* Printable Resume Body */}
          <div
            ref={printRef}
            className="overflow-y-auto p-4 sm:p-8 bg-slate-950/60 rounded-2xl my-4 border border-slate-800 text-slate-200 font-poppins text-xs sm:text-sm space-y-6 print:bg-white print:text-black print:p-0 print:border-0"
          >
            {/* Header */}
            <div className="text-center pb-5 border-b border-slate-700 print:border-black">
              <h1 className="text-2xl sm:text-3xl font-extrabold font-space text-white print:text-black tracking-wide">
                {personalInfo.name}
              </h1>
              <p className="text-cyan-400 print:text-gray-700 font-semibold text-sm mt-0.5">
                {personalInfo.title}
              </p>
              <div className="flex flex-wrap items-center justify-center gap-x-4 gap-y-1 mt-2 text-xs text-slate-300 print:text-black">
                <span className="flex items-center gap-1">
                  <Mail className="w-3 h-3 text-cyan-400 print:text-black" />
                  {personalInfo.email}
                </span>
                <span>•</span>
                <span className="flex items-center gap-1">
                  <Phone className="w-3 h-3 text-cyan-400 print:text-black" />
                  {personalInfo.phone}
                </span>
              </div>
            </div>

            {/* Professional Summary */}
            <div>
              <h2 className="text-xs uppercase font-bold tracking-widest text-cyan-400 print:text-black pb-1 mb-2 border-b border-slate-800 print:border-black">
                Professional Summary
              </h2>
              <p className="text-slate-300 print:text-black leading-relaxed">
                {personalInfo.aboutBio}
              </p>
            </div>

            {/* Education */}
            <div>
              <h2 className="text-xs uppercase font-bold tracking-widest text-cyan-400 print:text-black pb-1 mb-3 border-b border-slate-800 print:border-black">
                Education
              </h2>
              <div className="space-y-3">
                {educationData.map((edu, idx) => (
                  <div key={idx} className="flex flex-col sm:flex-row sm:items-start justify-between gap-1">
                    <div>
                      <h3 className="font-bold text-white print:text-black">{edu.institution}</h3>
                      <p className="text-slate-300 print:text-gray-700">{edu.degree}</p>
                    </div>
                    <div className="sm:text-right text-xs">
                      <span className="font-bold text-cyan-300 print:text-black">{edu.scoreType}: {edu.score}</span>
                      <p className="text-slate-400 print:text-gray-600">{edu.duration}</p>
                    </div>
                  </div>
                ))}
              </div>
            </div>

            {/* Internship Experience */}
            <div>
              <h2 className="text-xs uppercase font-bold tracking-widest text-cyan-400 print:text-black pb-1 mb-3 border-b border-slate-800 print:border-black">
                Internship Experience
              </h2>
              {internshipData.map((exp, idx) => (
                <div key={idx} className="space-y-2">
                  <div className="flex flex-col sm:flex-row sm:items-start justify-between gap-1">
                    <div>
                      <h3 className="font-bold text-white print:text-black">{exp.role}</h3>
                      <p className="text-slate-300 print:text-gray-700">{exp.company} • {exp.location}</p>
                    </div>
                    <span className="text-xs text-slate-400 print:text-gray-600">{exp.duration}</span>
                  </div>
                  <ul className="list-disc list-inside space-y-1 text-slate-300 print:text-black pl-1">
                    {exp.description.map((item, dIdx) => (
                      <li key={dIdx}>{item}</li>
                    ))}
                  </ul>
                  <p className="text-xs text-slate-400 print:text-gray-700 mt-1">
                    <strong className="text-slate-300 print:text-black">Technologies:</strong> {exp.technologies.join(', ')}
                  </p>
                </div>
              ))}
            </div>

            {/* Technical Skills */}
            <div>
              <h2 className="text-xs uppercase font-bold tracking-widest text-cyan-400 print:text-black pb-1 mb-2 border-b border-slate-800 print:border-black">
                Technical & Soft Skills
              </h2>
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-2 text-xs">
                {skillsData.map((s, idx) => (
                  <div key={idx}>
                    <strong className="text-slate-200 print:text-black">{s.category}:</strong>{' '}
                    <span className="text-slate-300 print:text-gray-700">{s.skills.join(', ')}</span>
                  </div>
                ))}
              </div>
            </div>

            {/* Projects */}
            <div>
              <h2 className="text-xs uppercase font-bold tracking-widest text-cyan-400 print:text-black pb-1 mb-3 border-b border-slate-800 print:border-black">
                Key Engineering Projects
              </h2>
              <div className="space-y-3">
                {projectsData.map((proj) => (
                  <div key={proj.id} className="space-y-1">
                    <div className="flex flex-col sm:flex-row sm:items-start justify-between gap-1">
                      <h3 className="font-bold text-white print:text-black">
                        {proj.title} <span className="font-normal text-xs text-slate-400 print:text-gray-600">[{proj.techStack.join(', ')}]</span>
                      </h3>
                      <span className="text-xs text-slate-400 print:text-gray-600">{proj.duration}</span>
                    </div>
                    <p className="text-slate-300 print:text-black leading-relaxed">
                      {proj.description}
                    </p>
                  </div>
                ))}
              </div>
            </div>

            {/* Certifications & Achievements */}
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              <div>
                <h2 className="text-xs uppercase font-bold tracking-widest text-cyan-400 print:text-black pb-1 mb-2 border-b border-slate-800 print:border-black">
                  Certifications
                </h2>
                <ul className="space-y-1.5 text-xs text-slate-300 print:text-black">
                  {certificationsData.map((c, idx) => (
                    <li key={idx}>
                      • <strong className="text-white print:text-black">{c.title}</strong> — {c.organization} {c.year ? `(${c.year})` : ''}
                    </li>
                  ))}
                </ul>
              </div>

              <div>
                <h2 className="text-xs uppercase font-bold tracking-widest text-cyan-400 print:text-black pb-1 mb-2 border-b border-slate-800 print:border-black">
                  Achievements
                </h2>
                <ul className="space-y-1.5 text-xs text-slate-300 print:text-black">
                  {achievementsData.map((a, idx) => (
                    <li key={idx}>
                      • {a.title}
                    </li>
                  ))}
                </ul>
              </div>
            </div>

            {/* Extracurricular */}
            <div>
              <h2 className="text-xs uppercase font-bold tracking-widest text-cyan-400 print:text-black pb-1 mb-2 border-b border-slate-800 print:border-black">
                Extracurricular Activities
              </h2>
              <ul className="space-y-1 text-xs text-slate-300 print:text-black">
                {extracurricularData.map((ex, idx) => (
                  <li key={idx}>
                    • <strong className="text-white print:text-black">{ex.title}</strong>: {ex.description}
                  </li>
                ))}
              </ul>
            </div>

          </div>
        </motion.div>
      </div>
    </AnimatePresence>
  );
};
