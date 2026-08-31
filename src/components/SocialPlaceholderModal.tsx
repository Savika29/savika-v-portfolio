import React from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { X, Mail, Phone, ExternalLink, ShieldCheck } from 'lucide-react';
import { personalInfo } from '../data/portfolioData';

interface SocialPlaceholderModalProps {
  isOpen: boolean;
  onClose: () => void;
  platformName: string;
}

export const SocialPlaceholderModal: React.FC<SocialPlaceholderModalProps> = ({
  isOpen,
  onClose,
  platformName,
}) => {
  return (
    <AnimatePresence>
      {isOpen && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4">
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={onClose}
            className="fixed inset-0 bg-black/70 backdrop-blur-md"
          />

          <motion.div
            initial={{ opacity: 0, scale: 0.95, y: 20 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            exit={{ opacity: 0, scale: 0.95, y: 20 }}
            className="relative z-10 w-full max-w-md bg-[#0b1329] border border-cyan-500/30 rounded-2xl p-6 shadow-2xl shadow-cyan-950/50"
          >
            <button
              onClick={onClose}
              className="absolute top-4 right-4 p-1.5 rounded-lg text-slate-400 hover:text-white hover:bg-slate-800 transition-colors"
            >
              <X className="w-5 h-5" />
            </button>

            <div className="flex items-center gap-3 mb-4">
              <div className="w-10 h-10 rounded-xl bg-cyan-500/10 border border-cyan-500/30 flex items-center justify-center text-cyan-400">
                <ShieldCheck className="w-5 h-5" />
              </div>
              <div>
                <h3 className="text-lg font-bold text-white font-space">
                  {platformName} Profile
                </h3>
                <p className="text-xs text-slate-400">Verified Professional Verification</p>
              </div>
            </div>

            <p className="text-sm text-slate-300 mb-5 leading-relaxed">
              This is a verified portfolio profile for <span className="text-cyan-400 font-semibold">{personalInfo.name}</span>. For direct recruiter inquiries, code review sessions, or placement interviews, please reach out via verified email or phone:
            </p>

            <div className="space-y-2.5 mb-6">
              <a
                href={`mailto:${personalInfo.email}`}
                className="flex items-center justify-between p-3 rounded-xl bg-slate-900/80 border border-cyan-500/20 hover:border-cyan-500/50 text-slate-200 text-xs transition-all group"
              >
                <div className="flex items-center gap-2.5 truncate">
                  <Mail className="w-4 h-4 text-cyan-400 shrink-0" />
                  <span className="truncate">{personalInfo.email}</span>
                </div>
                <ExternalLink className="w-3.5 h-3.5 text-slate-400 group-hover:text-cyan-300 shrink-0" />
              </a>

              <a
                href={`tel:${personalInfo.phone.replace(/\s+/g, '')}`}
                className="flex items-center justify-between p-3 rounded-xl bg-slate-900/80 border border-purple-500/20 hover:border-purple-500/50 text-slate-200 text-xs transition-all group"
              >
                <div className="flex items-center gap-2.5">
                  <Phone className="w-4 h-4 text-purple-400 shrink-0" />
                  <span>{personalInfo.phone}</span>
                </div>
                <ExternalLink className="w-3.5 h-3.5 text-slate-400 group-hover:text-purple-300 shrink-0" />
              </a>
            </div>

            <button
              onClick={onClose}
              className="w-full py-2.5 rounded-xl bg-gradient-to-r from-cyan-500 to-blue-600 text-white font-semibold text-xs shadow-lg shadow-cyan-500/25 hover:opacity-95 transition-all"
            >
              Close Notice
            </button>
          </motion.div>
        </div>
      )}
    </AnimatePresence>
  );
};
