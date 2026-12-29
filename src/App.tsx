import React, { lazy, Suspense, useEffect } from 'react';
import { BrowserRouter as Router, Routes, Route } from 'react-router-dom';
import { motion } from 'framer-motion';
import { FiArrowDown } from 'react-icons/fi';
import { initAnalytics, trackPageView } from './utils/analytics';
import { injectStructuredData } from './utils/seo';
import TimelineNavbar from './components/TimelineNavbar';
import Projects from './components/Projects';
import About from './components/About';
import Skills from './components/Skills';
import Contact from './components/Contact';

const ProjectDetail = lazy(() => import('./components/projects/ProjectDetail'));

const HomePage: React.FC = () => (
  <>
    {/* Atmospheric Hero — Matches Reference Mockup */}
    <section
      id="hero"
      className="relative pt-24 sm:pt-28 pb-10 px-6 sm:px-10 overflow-hidden"
    >
      {/* Subtle ice-blue atmospheric halo behind the right glass cube */}
      <div className="hero-ambient absolute inset-0 pointer-events-none" />

      <div className="relative z-10 max-w-7xl mx-auto">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-6 items-center min-h-[58vh]">
          {/* Left Typography */}
          <motion.div
            initial={{ opacity: 0, y: 18 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, ease: [0.22, 1, 0.36, 1] }}
            className="lg:col-span-6"
          >
            <div className="inline-flex items-center px-3.5 py-1 rounded-full bg-white/[0.06] border border-white/[0.1] text-xs font-medium text-zinc-300 mb-6">
              Mayuresh Mankar
            </div>

            <h1 className="font-display text-5xl sm:text-6xl lg:text-[64px] font-bold tracking-[-0.035em] leading-[1.04] text-white mb-6">
              Building Intelligent
              <br />
              Software.
            </h1>

            <p className="text-[15px] sm:text-base leading-relaxed text-zinc-400 max-w-lg mb-8">
              Computer Science student at University of Mumbai. Engineering full-stack systems,
              resilient AI architecture, and products that feel effortless.
            </p>

            {/* Pill CTAs */}
            <div className="flex flex-wrap items-center gap-3 mb-7">
              <a
                href="#projects"
                className="inline-flex items-center justify-center rounded-full bg-white text-zinc-950 font-medium text-sm px-6 py-2.5 hover:bg-sky-50 transition-all shadow-[0_0_30px_rgba(255,255,255,0.22)]"
              >
                Explore Work
              </a>
              <a
                href="/resume.pdf"
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center justify-center rounded-full bg-white/[0.06] hover:bg-white/[0.12] text-zinc-200 border border-white/[0.14] font-medium text-sm px-6 py-2.5 transition-all"
              >
                Resume
              </a>
            </div>

            {/* Inline dot-separated links */}
            <div className="flex items-center gap-3 text-[13px] text-zinc-400">
              <a
                href="https://github.com/MayureshMankar"
                target="_blank"
                rel="noopener noreferrer"
                className="hover:text-white transition-colors"
              >
                GitHub
              </a>
              <span className="text-zinc-700">·</span>
              <a
                href="https://linkedin.com/in/mankarmayuresh"
                target="_blank"
                rel="noopener noreferrer"
                className="hover:text-white transition-colors"
              >
                LinkedIn
              </a>
              <span className="text-zinc-700">·</span>
              <a
                href="mailto:mankar2045@gmail.com"
                className="hover:text-white transition-colors"
              >
                Email
              </a>
            </div>
          </motion.div>

          {/* Right Luminous Glass Cube Hero Visual */}
          <motion.div
            initial={{ opacity: 0, scale: 0.94 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.85, ease: [0.22, 1, 0.36, 1] }}
            className="lg:col-span-6 flex items-center justify-center lg:justify-end"
          >
            <div className="relative w-full max-w-[440px] lg:max-w-[500px] aspect-square flex items-center justify-center">
              <img
                src="/assets/hero-core.jpg"
                alt="Glowing translucent crystalline glass cube inside luminous orbital rings"
                className="w-full h-full object-contain animate-hero-float select-none pointer-events-none"
                style={{
                  mixBlendMode: 'screen',
                  maskImage: 'radial-gradient(circle at center, #000 58%, transparent 96%)',
                  WebkitMaskImage: 'radial-gradient(circle at center, #000 58%, transparent 96%)',
                }}
              />
            </div>
          </motion.div>
        </div>

        {/* Bottom Scroll Cue */}
        <div className="mt-6 flex items-center">
          <a
            href="#projects"
            className="inline-flex items-center gap-2 text-xs text-zinc-500 hover:text-zinc-300 transition-colors"
          >
            <FiArrowDown className="w-3.5 h-3.5" />
            <span>Scroll to discover projects</span>
          </a>
        </div>
      </div>
    </section>

    <Projects />
    <About />
    <Skills />
    <Contact />
  </>
);

const App: React.FC = () => {
  useEffect(() => {
    initAnalytics();
    injectStructuredData();
    trackPageView(window.location.pathname);
  }, []);

  return (
    <Router>
      <div className="min-h-screen bg-[#030508] text-zinc-100 flex flex-col">
        <TimelineNavbar />
        <main className="flex-1">
          <Routes>
            <Route path="/" element={<HomePage />} />
            <Route
              path="/projects/:projectId"
              element={
                <Suspense
                  fallback={
                    <div className="min-h-screen flex items-center justify-center bg-[#030508] text-sm text-zinc-500">
                      Loading...
                    </div>
                  }
                >
                  <ProjectDetail />
                </Suspense>
              }
            />
            <Route path="*" element={<HomePage />} />
          </Routes>
        </main>

        <footer className="border-t border-white/[0.06] py-8 px-6 sm:px-10">
          <div className="max-w-7xl mx-auto flex flex-col sm:flex-row items-center justify-between gap-4 text-xs text-zinc-500">
            <p className="font-mono">© {new Date().getFullYear()} Mayuresh Mankar</p>
            <div className="flex items-center gap-6">
              <a
                href="https://github.com/MayureshMankar"
                target="_blank"
                rel="noopener noreferrer"
                className="hover:text-zinc-200 transition-colors"
              >
                GitHub
              </a>
              <a
                href="https://linkedin.com/in/mankarmayuresh"
                target="_blank"
                rel="noopener noreferrer"
                className="hover:text-zinc-200 transition-colors"
              >
                LinkedIn
              </a>
              <a href="mailto:mankar2045@gmail.com" className="hover:text-zinc-200 transition-colors">
                Email
              </a>
            </div>
          </div>
        </footer>
      </div>
    </Router>
  );
};

export default App;
