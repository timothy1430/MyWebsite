import { useState, useEffect, useCallback } from 'react';
import { useTheme } from './hooks/useTheme.js';
import { useProfile } from './hooks/useProfile.js';
import Navbar from './components/Navbar.jsx';
import Hero from './components/Hero.jsx';
import Projects from './components/Projects.jsx';
import Experience from './components/Experience.jsx';
import Skills from './components/Skills.jsx';
import Hobbies from './components/Hobbies.jsx';
import Goals from './components/Goals.jsx';
import Footer from './components/Footer.jsx';
import SearchModal from './components/SearchModal.jsx';
import ResumeView from './components/ResumeView.jsx';

const SECTION_IDS = ['home', 'projects', 'experience', 'skills', 'hobbies', 'goals'];

export default function App() {
  const { theme, toggleTheme } = useTheme();
  const { profile, loading, error } = useProfile();

  const [view, setView] = useState(() =>
    typeof window !== 'undefined' && window.location.hash === '#resume' ? 'resume' : 'home'
  );
  const [activeSection, setActiveSection] = useState('home');
  const [searchOpen, setSearchOpen] = useState(false);
  const [contactOpen, setContactOpen] = useState(false);
  const [selectedProject, setSelectedProject] = useState(null);

  // Global keyboard shortcut: Ctrl+K / Cmd+K for quick search
  useEffect(() => {
    const onKeyDown = (e) => {
      if ((e.metaKey || e.ctrlKey) && e.key.toLowerCase() === 'k') {
        e.preventDefault();
        setSearchOpen((prev) => !prev);
      }
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, []);

  // Sync browser back/forward with #resume hash
  useEffect(() => {
    const onHashChange = () => {
      setView(window.location.hash === '#resume' ? 'resume' : 'home');
    };
    window.addEventListener('hashchange', onHashChange);
    return () => window.removeEventListener('hashchange', onHashChange);
  }, []);

  // Scroll spy for active nav dot while on Home view
  useEffect(() => {
    if (view !== 'home' || !profile) return;

    const elements = SECTION_IDS.map((id) => document.getElementById(id)).filter(Boolean);
    if (!elements.length) return;

    const observer = new IntersectionObserver(
      (entries) => {
        const visible = entries
          .filter((entry) => entry.isIntersecting)
          .sort((a, b) => b.intersectionRatio - a.intersectionRatio);
        if (visible[0]?.target?.id) {
          setActiveSection(visible[0].target.id);
        }
      },
      { rootMargin: '-25% 0px -55% 0px', threshold: [0.1, 0.35, 0.6] }
    );

    elements.forEach((el) => observer.observe(el));
    return () => observer.disconnect();
  }, [view, profile]);

  const handleNavigate = useCallback(
    (target) => {
      if (target === 'resume') {
        setView('resume');
        if (window.location.hash !== '#resume') {
          window.history.pushState(null, '', '#resume');
        }
        window.scrollTo({ top: 0, behavior: 'smooth' });
        return;
      }

      const scrollToTarget = () => {
        if (target === 'home') {
          window.scrollTo({ top: 0, behavior: 'smooth' });
          setActiveSection('home');
          return;
        }
        const el = document.getElementById(target);
        if (el) {
          el.scrollIntoView({ behavior: 'smooth', block: 'start' });
          setActiveSection(target);
        }
      };

      if (view !== 'home') {
        setView('home');
        if (window.location.hash === '#resume') {
          window.history.pushState(null, '', target === 'home' ? '#' : `#${target}`);
        }
        setTimeout(scrollToTarget, 60);
      } else {
        scrollToTarget();
      }
    },
    [view]
  );

  if (loading) {
    return (
      <div className="center-state">
        <p style={{ fontSize: '0.9rem' }}>Loading...</p>
      </div>
    );
  }

  if (error || !profile) {
    return (
      <div className="center-state">
        <h1 style={{ fontSize: '1.25rem', marginBottom: 8, color: 'var(--text)' }}>
          Could not connect to the Express API
        </h1>
        <p style={{ maxWidth: 420, margin: '0 0 18px', fontSize: '0.9rem' }}>
          {error || 'Profile configuration was not returned.'} Make sure the Express server is
          running (`npm run dev`).
        </p>
        <button type="button" className="btn-primary" onClick={() => window.location.reload()}>
          Retry
        </button>
      </div>
    );
  }

  return (
    <>
      <Navbar
        name={profile.basics.name}
        activeSection={activeSection}
        view={view}
        theme={theme}
        onNavigate={handleNavigate}
        onOpenSearch={() => setSearchOpen(true)}
        onToggleTheme={toggleTheme}
      />

      <main>
        {view === 'resume' ? (
          <ResumeView profile={profile} onBack={() => handleNavigate('home')} />
        ) : (
          <>
            <Hero
              basics={profile.basics}
              onSeeWork={() => handleNavigate('projects')}
              onSayHello={() => setContactOpen(true)}
            />

            <div className="container">
              <hr className="section-divider" />
            </div>

            <Projects
              projects={profile.projects}
              selectedProject={selectedProject}
              onSelectProject={setSelectedProject}
            />

            <div className="container">
              <hr className="section-divider" />
            </div>

            <Experience
              experience={profile.experience}
              education={profile.education}
              onOpenResume={() => handleNavigate('resume')}
            />

            <div className="container">
              <hr className="section-divider" />
            </div>

            <Skills skills={profile.skills} />

            <div className="container">
              <hr className="section-divider" />
            </div>

            <Hobbies hobbies={profile.hobbies} />

            <div className="container">
              <hr className="section-divider" />
            </div>

            <Goals
              goals={profile.goals}
              callout={profile.callout}
              onOpenResume={() => handleNavigate('resume')}
              onOpenContact={() => setContactOpen(true)}
            />
          </>
        )}
      </main>

      <Footer
        basics={profile.basics}
        footer={profile.footer}
        socials={profile.socials}
        onNavigate={handleNavigate}
        contactOpen={contactOpen}
        onOpenContact={() => setContactOpen(true)}
        onCloseContact={() => setContactOpen(false)}
      />

      <SearchModal
        open={searchOpen}
        profile={profile}
        theme={theme}
        onClose={() => setSearchOpen(false)}
        onNavigate={handleNavigate}
        onSelectProject={setSelectedProject}
        onToggleTheme={toggleTheme}
        onOpenContact={() => setContactOpen(true)}
      />
    </>
  );
}
