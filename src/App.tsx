import { useState, useEffect } from 'react';
import { LoadingScreen } from './components/LoadingScreen';
import { ParticleBackground } from './components/ParticleBackground';
import { CursorGlow } from './components/CursorGlow';
import { Navbar } from './components/Navbar';
import { Hero } from './components/Hero';
import { About } from './components/About';
import { Education } from './components/Education';
import { Experience } from './components/Experience';
import { Skills } from './components/Skills';
import { Projects } from './components/Projects';
import { Certifications } from './components/Certifications';
import { Achievements } from './components/Achievements';
import { Extracurricular } from './components/Extracurricular';
import { Contact } from './components/Contact';
import { Footer } from './components/Footer';
import { ProjectModal } from './components/ProjectModal';
import { ResumeModal } from './components/ResumeModal';
import { SocialPlaceholderModal } from './components/SocialPlaceholderModal';
import { ProjectItem } from './types';

export function App() {
  const [loading, setLoading] = useState<boolean>(true);
  const [isDark, setIsDark] = useState<boolean>(true);
  const [selectedProject, setSelectedProject] = useState<ProjectItem | null>(null);
  const [resumeModalOpen, setResumeModalOpen] = useState<boolean>(false);
  const [socialModalPlatform, setSocialModalPlatform] = useState<string | null>(null);

  // Sync theme with html root class
  useEffect(() => {
    const root = document.documentElement;
    if (isDark) {
      root.classList.add('dark');
      root.classList.remove('light');
    } else {
      root.classList.remove('dark');
      root.classList.add('light');
    }
  }, [isDark]);

  return (
    <>
      {loading && <LoadingScreen onComplete={() => setLoading(false)} />}

      <div className="min-h-screen relative selection:bg-cyan-500/30 selection:text-cyan-200">
        {/* Dynamic AI Canvas Particle Network */}
        <ParticleBackground isDark={isDark} />

        {/* Smooth Cursor Glow Follower (desktop) */}
        <CursorGlow />

        {/* Sticky Glass Navbar */}
        <Navbar
          isDark={isDark}
          setIsDark={setIsDark}
          onOpenResume={() => setResumeModalOpen(true)}
        />

        {/* Main Page Flow */}
        <main className="relative z-10">
          <Hero
            onOpenSocialPlaceholder={(platform) => setSocialModalPlatform(platform)}
          />
          
          <About />

          <Education />

          <Experience />

          <Skills />

          <Projects
            onSelectProject={(proj) => setSelectedProject(proj)}
            onOpenSocialPlaceholder={(platform) => setSocialModalPlatform(platform)}
          />

          <Certifications />

          <Achievements />

          <Extracurricular />

          <Contact
            onOpenSocialPlaceholder={(platform) => setSocialModalPlatform(platform)}
          />
        </main>

        {/* Premium Minimal Footer */}
        <Footer />

        {/* Interactive Project Details Modal */}
        <ProjectModal
          project={selectedProject}
          onClose={() => setSelectedProject(null)}
          onOpenSocialPlaceholder={(platform) => setSocialModalPlatform(platform)}
        />

        {/* ATS Resume Viewer & Print Modal */}
        <ResumeModal
          isOpen={resumeModalOpen}
          onClose={() => setResumeModalOpen(false)}
        />

        {/* Social Verification Notice Modal */}
        <SocialPlaceholderModal
          isOpen={!!socialModalPlatform}
          onClose={() => setSocialModalPlatform(null)}
          platformName={socialModalPlatform || ''}
        />
      </div>
    </>
  );
}

export default App;
