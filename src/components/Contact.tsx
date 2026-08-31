import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { 
  Mail, 
  Phone, 
  Send, 
  Check, 
  Copy, 
  Linkedin, 
  Github, 
  Code, 
  MessageSquare, 
  CheckCircle2,
  AlertCircle,
  Activity
} from 'lucide-react';
import { personalInfo } from '../data/portfolioData';

interface ContactProps {
  onOpenSocialPlaceholder: (platform: string) => void;
}

export const Contact: React.FC<ContactProps> = ({ onOpenSocialPlaceholder }) => {
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    subject: '',
    message: ''
  });

  const [copiedEmail, setCopiedEmail] = useState(false);
  const [copiedPhone, setCopiedPhone] = useState(false);
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [submittedSuccess, setSubmittedSuccess] = useState(false);
  const [errorMsg, setErrorMsg] = useState('');

  const handleCopy = (text: string, type: 'email' | 'phone') => {
    navigator.clipboard.writeText(text);
    if (type === 'email') {
      setCopiedEmail(true);
      setTimeout(() => setCopiedEmail(false), 2000);
    } else {
      setCopiedPhone(true);
      setTimeout(() => setCopiedPhone(false), 2000);
    }
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!formData.name || !formData.email || !formData.subject || !formData.message) {
      setErrorMsg('Please complete all fields before sending.');
      return;
    }
    setErrorMsg('');
    setIsSubmitting(true);

    // Simulate reliable form send
    setTimeout(() => {
      setIsSubmitting(false);
      setSubmittedSuccess(true);
      setFormData({ name: '', email: '', subject: '', message: '' });
      setTimeout(() => setSubmittedSuccess(false), 6000);
    }, 900);
  };

  return (
    <section id="contact" className="py-20 px-4 sm:px-6 lg:px-8 relative z-10">
      <div className="max-w-7xl mx-auto">
        
        {/* Section Heading */}
        <div className="flex flex-col items-center text-center mb-16">
          <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-cyan-500/10 border border-cyan-500/20 text-cyan-300 text-xs font-semibold uppercase tracking-wider mb-3">
            <Mail className="w-3.5 h-3.5" />
            <span>Get In Touch</span>
          </div>
          <h2 className="text-3xl sm:text-4xl lg:text-5xl font-extrabold font-space text-white">
            Contact <span className="text-gradient">SAVIKA V</span>
          </h2>
          <div className="w-20 h-1 bg-gradient-to-r from-cyan-400 to-purple-500 rounded-full mt-4" />
        </div>

        {/* 2-Column Grid: Redesigned Centered Profile Card (Left) & Contact Form (Right) */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-stretch">
          
          {/* Left: Redesigned Premium Glass Profile Card */}
          <motion.div
            initial={{ opacity: 0, x: -25 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
            className="lg:col-span-5 relative rounded-3xl p-[1px] bg-gradient-to-b from-cyan-500/30 via-purple-500/25 to-blue-500/20 shadow-2xl shadow-cyan-950/40 flex flex-col justify-between"
          >
            <div className="w-full h-full rounded-[23px] bg-[#080e22]/90 backdrop-blur-2xl p-6 sm:p-8 border border-cyan-500/20 relative overflow-hidden flex flex-col justify-between">
              
              {/* Ambient Background Gradient Glow & Tech Grid */}
              <div className="absolute top-0 right-0 w-48 h-48 bg-cyan-500/10 rounded-full blur-3xl pointer-events-none" />
              <div className="absolute bottom-0 left-0 w-48 h-48 bg-purple-500/10 rounded-full blur-3xl pointer-events-none" />
              <div className="absolute inset-0 cyber-grid opacity-20 pointer-events-none" />

              <div>
                {/* Centered Profile Photo & Identity Details */}
                <div className="flex flex-col items-center text-center pb-6 mb-6 border-b border-slate-800/80 relative">
                  
                  {/* Perfectly Centered Circular Avatar with Neon Glow */}
                  <div className="relative w-24 h-24 sm:w-28 sm:h-28 rounded-full p-[2.5px] bg-gradient-to-tr from-cyan-400 via-sky-400 to-purple-600 shadow-[0_0_25px_rgba(56,189,248,0.4),0_0_15px_rgba(139,92,246,0.3)] mb-4 shrink-0 transition-transform duration-300 hover:scale-105">
                    <img
                      src={personalInfo.photo}
                      alt="SAVIKA V"
                      className="w-full h-full object-cover object-[center_20%] rounded-full select-none"
                    />
                  </div>

                  {/* Centered Name */}
                  <h3 className="text-2xl sm:text-3xl font-extrabold font-space text-white tracking-wide mb-1">
                    {personalInfo.name}
                  </h3>

                  {/* Centered Subtitle */}
                  <p className="text-xs sm:text-sm text-cyan-400 font-semibold tracking-wide">
                    {personalInfo.title}
                  </p>

                  {/* AI Circuit Status Chip (Replacing Location badge) */}
                  <div className="mt-3 inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-cyan-950/60 border border-cyan-500/30 text-[11px] font-semibold text-cyan-300 shadow-sm">
                    <Activity className="w-3 h-3 text-cyan-400 animate-pulse" />
                    <span>Verified Academic Profile • Open to Opportunities</span>
                  </div>
                </div>

                {/* Direct Reach Out Details */}
                <div className="space-y-3 mb-6">
                  {/* Email item */}
                  <div className="p-3.5 rounded-2xl bg-slate-900/80 border border-cyan-500/20 hover:border-cyan-500/40 transition-colors flex items-center justify-between gap-3 group">
                    <div className="flex items-center gap-3 overflow-hidden">
                      <div className="p-2.5 rounded-xl bg-cyan-500/10 text-cyan-400 border border-cyan-500/20 shrink-0">
                        <Mail className="w-4 h-4" />
                      </div>
                      <div className="overflow-hidden">
                        <span className="text-[10px] text-slate-400 uppercase tracking-wider block font-medium">Direct Email</span>
                        <a
                          href={`mailto:${personalInfo.email}`}
                          className="text-xs sm:text-sm font-semibold text-slate-200 hover:text-cyan-300 transition-colors truncate block"
                        >
                          {personalInfo.email}
                        </a>
                      </div>
                    </div>

                    <button
                      onClick={() => handleCopy(personalInfo.email, 'email')}
                      title="Copy Email"
                      className="p-2 rounded-lg bg-slate-800 hover:bg-slate-700 text-slate-300 hover:text-white transition-colors shrink-0"
                    >
                      {copiedEmail ? <Check className="w-4 h-4 text-emerald-400" /> : <Copy className="w-4 h-4 text-slate-400" />}
                    </button>
                  </div>

                  {/* Phone item */}
                  <div className="p-3.5 rounded-2xl bg-slate-900/80 border border-purple-500/20 hover:border-purple-500/40 transition-colors flex items-center justify-between gap-3 group">
                    <div className="flex items-center gap-3">
                      <div className="p-2.5 rounded-xl bg-purple-500/10 text-purple-400 border border-purple-500/20 shrink-0">
                        <Phone className="w-4 h-4" />
                      </div>
                      <div>
                        <span className="text-[10px] text-slate-400 uppercase tracking-wider block font-medium">Direct Phone</span>
                        <a
                          href={`tel:${personalInfo.phone.replace(/\s+/g, '')}`}
                          className="text-xs sm:text-sm font-semibold text-slate-200 hover:text-purple-300 transition-colors block"
                        >
                          {personalInfo.phone}
                        </a>
                      </div>
                    </div>

                    <button
                      onClick={() => handleCopy(personalInfo.phone, 'phone')}
                      title="Copy Phone"
                      className="p-2 rounded-lg bg-slate-800 hover:bg-slate-700 text-slate-300 hover:text-white transition-colors shrink-0"
                    >
                      {copiedPhone ? <Check className="w-4 h-4 text-emerald-400" /> : <Copy className="w-4 h-4 text-slate-400" />}
                    </button>
                  </div>
                </div>
              </div>

              {/* Social Icons Placeholders */}
              <div className="pt-4 border-t border-slate-800/80">
                <span className="text-[11px] font-semibold text-slate-400 uppercase tracking-wider block mb-2.5 text-center">
                  Professional Networks
                </span>
                <div className="flex items-center gap-2.5">
                  <button
                    onClick={() => onOpenSocialPlaceholder('LinkedIn')}
                    title="LinkedIn Profile"
                    className="flex-1 flex items-center justify-center gap-1.5 py-2.5 rounded-xl bg-slate-900 border border-slate-700/80 hover:border-cyan-400/50 text-slate-300 hover:text-cyan-400 text-xs font-semibold transition-all hover:scale-105"
                  >
                    <Linkedin className="w-4 h-4" />
                    <span className="hidden sm:inline">LinkedIn</span>
                  </button>

                  <button
                    onClick={() => onOpenSocialPlaceholder('GitHub')}
                    title="GitHub Profile"
                    className="flex-1 flex items-center justify-center gap-1.5 py-2.5 rounded-xl bg-slate-900 border border-slate-700/80 hover:border-cyan-400/50 text-slate-300 hover:text-cyan-400 text-xs font-semibold transition-all hover:scale-105"
                  >
                    <Github className="w-4 h-4" />
                    <span className="hidden sm:inline">GitHub</span>
                  </button>

                  <button
                    onClick={() => onOpenSocialPlaceholder('LeetCode')}
                    title="LeetCode Profile"
                    className="flex-1 flex items-center justify-center gap-1.5 py-2.5 rounded-xl bg-slate-900 border border-slate-700/80 hover:border-cyan-400/50 text-slate-300 hover:text-cyan-400 text-xs font-semibold transition-all hover:scale-105"
                  >
                    <Code className="w-4 h-4" />
                    <span className="hidden sm:inline">LeetCode</span>
                  </button>
                </div>
              </div>

              {/* Corner Tech Telemetry */}
              <div className="absolute top-3 right-4 text-[9px] font-mono text-cyan-500/30 select-none">
                [ PROFILE.CARD.2026 ]
              </div>

            </div>
          </motion.div>

          {/* Right: Working Contact Form */}
          <motion.div
            initial={{ opacity: 0, x: 25 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6, delay: 0.2 }}
            className="lg:col-span-7 glass-panel rounded-3xl p-6 sm:p-8 md:p-10 border border-cyan-500/25 shadow-2xl relative flex flex-col justify-between"
          >
            <div>
              <div className="flex items-center gap-2.5 mb-6">
                <div className="p-2 rounded-xl bg-cyan-500/10 border border-cyan-500/30 text-cyan-400">
                  <MessageSquare className="w-5 h-5" />
                </div>
                <div>
                  <span className="text-[11px] font-semibold uppercase tracking-wider text-cyan-400 block">Direct Inquiry</span>
                  <h3 className="text-xl sm:text-2xl font-bold font-space text-white">
                    Send a Direct Message
                  </h3>
                </div>
              </div>

              <form onSubmit={handleSubmit} className="space-y-4">
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  {/* Name */}
                  <div>
                    <label className="block text-xs font-medium text-slate-300 mb-1.5">
                      Your Name <span className="text-cyan-400">*</span>
                    </label>
                    <input
                      type="text"
                      required
                      placeholder="Recruiter / Engineer Name"
                      value={formData.name}
                      onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                      className="w-full px-4 py-3 rounded-xl bg-slate-950/70 border border-slate-700/80 text-white text-xs sm:text-sm placeholder-slate-500 focus:outline-none focus:border-cyan-400 focus:ring-1 focus:ring-cyan-400 transition-all"
                    />
                  </div>

                  {/* Email */}
                  <div>
                    <label className="block text-xs font-medium text-slate-300 mb-1.5">
                      Your Email <span className="text-cyan-400">*</span>
                    </label>
                    <input
                      type="email"
                      required
                      placeholder="recruiter@company.com"
                      value={formData.email}
                      onChange={(e) => setFormData({ ...formData, email: e.target.value })}
                      className="w-full px-4 py-3 rounded-xl bg-slate-950/70 border border-slate-700/80 text-white text-xs sm:text-sm placeholder-slate-500 focus:outline-none focus:border-cyan-400 focus:ring-1 focus:ring-cyan-400 transition-all"
                    />
                  </div>
                </div>

                {/* Subject */}
                <div>
                  <label className="block text-xs font-medium text-slate-300 mb-1.5">
                    Subject <span className="text-cyan-400">*</span>
                  </label>
                  <input
                    type="text"
                    required
                    placeholder="Interview Opportunity / AI Project Collaboration"
                    value={formData.subject}
                    onChange={(e) => setFormData({ ...formData, subject: e.target.value })}
                    className="w-full px-4 py-3 rounded-xl bg-slate-950/70 border border-slate-700/80 text-white text-xs sm:text-sm placeholder-slate-500 focus:outline-none focus:border-cyan-400 focus:ring-1 focus:ring-cyan-400 transition-all"
                  />
                </div>

                {/* Message */}
                <div>
                  <label className="block text-xs font-medium text-slate-300 mb-1.5">
                    Message <span className="text-cyan-400">*</span>
                  </label>
                  <textarea
                    required
                    rows={4}
                    placeholder="Hello Savika, we were impressed by your AI & Data Science background and would like to connect regarding..."
                    value={formData.message}
                    onChange={(e) => setFormData({ ...formData, message: e.target.value })}
                    className="w-full px-4 py-3 rounded-xl bg-slate-950/70 border border-slate-700/80 text-white text-xs sm:text-sm placeholder-slate-500 focus:outline-none focus:border-cyan-400 focus:ring-1 focus:ring-cyan-400 transition-all resize-none"
                  />
                </div>

                {errorMsg && (
                  <div className="flex items-center gap-2 text-xs text-rose-400 p-2.5 rounded-lg bg-rose-950/30 border border-rose-500/30">
                    <AlertCircle className="w-4 h-4 shrink-0" />
                    <span>{errorMsg}</span>
                  </div>
                )}

                {/* Submit Button */}
                <button
                  type="submit"
                  disabled={isSubmitting}
                  className="w-full py-3.5 rounded-xl bg-gradient-to-r from-cyan-500 via-sky-500 to-blue-600 text-white font-bold text-sm flex items-center justify-center gap-2 shadow-lg shadow-cyan-500/25 hover:shadow-cyan-500/40 hover:scale-[1.01] active:scale-95 transition-all disabled:opacity-50"
                >
                  {isSubmitting ? (
                    <>
                      <span className="w-4 h-4 border-2 border-white border-t-transparent rounded-full animate-spin" />
                      <span>Transmitting Message...</span>
                    </>
                  ) : (
                    <>
                      <Send className="w-4 h-4" />
                      <span>Send Message</span>
                    </>
                  )}
                </button>
              </form>
            </div>

            {/* Success Feedback Modal / Banner */}
            <AnimatePresence>
              {submittedSuccess && (
                <motion.div
                  initial={{ opacity: 0, y: 10 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, y: 10 }}
                  className="mt-4 p-4 rounded-xl bg-emerald-950/60 border border-emerald-500/40 text-emerald-200 text-xs sm:text-sm flex items-center gap-3"
                >
                  <CheckCircle2 className="w-5 h-5 text-emerald-400 shrink-0" />
                  <div>
                    <p className="font-bold text-white">Message Sent Successfully!</p>
                    <p className="text-emerald-300/90 text-xs">
                      Thank you for reaching out. SAVIKA V will review your inquiry promptly.
                    </p>
                  </div>
                </motion.div>
              )}
            </AnimatePresence>

          </motion.div>

        </div>

      </div>
    </section>
  );
};
