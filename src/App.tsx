import React, { lazy, Suspense, useEffect } from 'react';
import { BrowserRouter as Router, Routes, Route } from 'react-router-dom';
import { motion } from 'framer-motion';
import { FiArrowDownRight, FiArrowUpRight, FiGithub, FiLinkedin, FiMail } from 'react-icons/fi';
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
    {/* Editorial Hero — Instant CSS Grid, Zero Heavy Canvas */}
    <section
      id="hero"
      className="relative min-h-[88vh] flex items-center pt-28 pb-20 px-6 overflow-hidden"
    >
      <div className="hero-grid absolute inset-0 pointer-events-none" />

      <div className="relative z-10 max-w-6xl mx-auto w-full grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-8 items-center">
        {/* Left Typography */}
        <motion.div
          initial={{ opacity: 0, y: 16 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.55, ease: [0.22, 1, 0.36, 1] }}
          className="lg:col-span-8"
        >
          <div className="inline-flex items-center gap-2 font-mono text-xs text-zinc-400 border border-zinc-800 bg-zinc-900/60 rounded-full px-3 py-1 mb-8">
            <span className="w-1.5 h-1.5 rounded-full bg-emerald-400" />
            <span>Open to Full-Stack & Software Engineering roles</span>
          </div>

          <h1 className="font-display text-5xl sm:text-6xl lg:text-7xl font-semibold tracking-[-0.03em] leading-[1.04] text-zinc-100 mb-6">
            Mayuresh Mankar
          </h1>

          <p className="text-lg sm:text-xl leading-relaxed text-zinc-400 max-w-2xl mb-10">
            Full-stack engineer building AI developer tools, SaaS platforms, and fast web products
            — from resilient FastAPI & Next.js backends to crisp, minimal interfaces.
          </p>

          <div className="flex flex-wrap items-center gap-3 mb-10">
            <a
              href="#projects"
              className="inline-flex items-center gap-2 text-sm font-medium text-zinc-950 bg-zinc-100 hover:bg-white rounded-lg px-5 py-3 transition-colors"
            >
              View Selected Work
              <FiArrowDownRight className="w-4 h-4" />
            </a>
            <a
              href="#contact"
              className="inline-flex items-center gap-2 text-sm font-medium text-zinc-200 border border-zinc-700 hover:border-zinc-500 hover:bg-zinc-900 rounded-lg px-5 py-3 transition-colors"
            >
              Get in Touch
            </a>
            <a
              href="/resume.pdf"
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-1 text-sm text-zinc-400 hover:text-zinc-100 px-3 py-3 transition-colors"
            >
              Resume
              <FiArrowUpRight className="w-3.5 h-3.5" />
            </a>
          </div>

          <div className="flex items-center gap-5 text-zinc-500">
            <a
              href="https://github.com/MayureshMankar"
              target="_blank"
              rel="noopener noreferrer"
              aria-label="GitHub"
              className="hover:text-zinc-100 transition-colors"
            >
              <FiGithub className="w-5 h-5" />
            </a>
            <a
              href="https://linkedin.com/in/mankarmayuresh"
              target="_blank"
              rel="noopener noreferrer"
              aria-label="LinkedIn"
              className="hover:text-zinc-100 transition-colors"
            >
              <FiLinkedin className="w-5 h-5" />
            </a>
            <a
              href="mailto:mankar2045@gmail.com"
              aria-label="Email"
              className="hover:text-zinc-100 transition-colors"
            >
              <FiMail className="w-5 h-5" />
            </a>
            <span className="h-4 w-px bg-zinc-800" />
            <span className="font-mono text-xs text-zinc-500">Mumbai, India</span>
          </div>
        </motion.div>

        {/* Right Portrait Frame */}
        <motion.div
          initial={{ opacity: 0, y: 16 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.65, delay: 0.08, ease: [0.22, 1, 0.36, 1] }}
          className="hidden lg:block lg:col-span-4"
        >
          <div className="relative rounded-2xl border border-zinc-800/80 bg-[#111113] overflow-hidden aspect-[4/5]">
            <img
              src="/assets/man5k.png"
              alt="Mayuresh Mankar"
              className="w-full h-full object-cover object-top grayscale contrast-110"
            />
            <div className="absolute inset-0 bg-gradient-to-t from-[#09090b]/80 via-transparent to-transparent pointer-events-none" />
            <div className="absolute bottom-4 left-4 right-4 flex items-center justify-between font-mono text-[11px] text-zinc-400">
              <span>B.Sc. CS · 2026</span>
              <span>Mumbai</span>
            </div>
          </div>
        </motion.div>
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
      <div className="min-h-screen bg-[#09090b] text-zinc-100 flex flex-col">
        <TimelineNavbar />
        <main className="flex-1">
          <Routes>
            <Route path="/" element={<HomePage />} />
            <Route
              path="/projects/:projectId"
              element={
                <Suspense
                  fallback={
                    <div className="min-h-screen flex items-center justify-center bg-[#09090b] text-sm text-zinc-500">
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

        <footer className="border-t border-zinc-900 py-8 px-6">
          <div className="max-w-6xl mx-auto flex flex-col sm:flex-row items-center justify-between gap-4 text-xs text-zinc-500">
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
