import React, { lazy, Suspense, useEffect } from 'react';
import { BrowserRouter as Router, Routes, Route } from 'react-router-dom';
import { motion } from 'framer-motion';
import { FiArrowDown, FiArrowUpRight, FiGithub, FiLinkedin, FiMail } from 'react-icons/fi';
import { initAnalytics, trackPageView } from './utils/analytics';
import { injectStructuredData } from './utils/seo';
import TimelineNavbar from './components/TimelineNavbar';
import Projects from './components/Projects';
import About from './components/About';
import Skills from './components/Skills';
import Contact from './components/Contact';

const ProjectDetail = lazy(() => import('./components/projects/ProjectDetail'));

const HERO_METRICS = [
  { value: '5', label: 'Live apps & SaaS' },
  { value: 'AWS', label: 'S3 · Lambda · Terraform' },
  { value: 'AI', label: 'Gemini · OpenRouter · RLS' },
  { value: '8.43', label: 'B.Sc. CS · MCA (AI & ML)' },
];

const HomePage: React.FC = () => (
  <>
    {/* Centered Spotlight + Bento Horizon Hero */}
    <section
      id="hero"
      className="relative min-h-[92vh] flex flex-col justify-between pt-32 pb-10 px-6 sm:px-10 overflow-hidden"
    >
      {/* Overhead spotlight glow + subtle fading grid */}
      <div className="hero-ambient absolute inset-0 pointer-events-none" />
      <div className="hero-floor-grid absolute inset-0 pointer-events-none" />

      {/* Center Horizon Arc */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute left-1/2 -translate-x-1/2 bottom-[-420px] w-[1400px] h-[520px] rounded-[100%] border-t border-sky-200/20 shadow-[0_-24px_80px_rgba(56,189,248,0.12)]"
      />

      {/* Centered Monumental Copy */}
      <motion.div
        initial={{ opacity: 0, y: 18 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.65, ease: [0.22, 1, 0.36, 1] }}
        className="relative z-10 max-w-4xl mx-auto text-center my-auto py-8"
      >
        <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-white/[0.04] border border-white/[0.1] backdrop-blur-md text-xs font-mono text-zinc-300 mb-8">
          <span className="w-1.5 h-1.5 rounded-full bg-emerald-400 animate-pulse" />
          <span>Founder @ NEXTEREX · Junior Data Analyst @ BNF</span>
        </div>

        <h1 className="font-display text-5xl sm:text-7xl lg:text-[84px] font-bold tracking-[-0.04em] leading-[1.02] mb-4 bg-gradient-to-b from-white via-zinc-100 to-sky-200/80 bg-clip-text text-transparent">
          Mayuresh Mankar
        </h1>

        <p className="font-display text-xl sm:text-2xl font-medium tracking-tight text-zinc-200 mb-5">
          Data, Cloud &amp; AI Engineer
        </p>

        <p className="text-base sm:text-[17px] leading-relaxed text-zinc-400 max-w-2xl mx-auto mb-10">
          Based in Mumbai — automating AWS data pipelines at BNF, building NEXTEREX (a live B2B AI
          SaaS), and pursuing my MCA in AI &amp; ML at DY Patil.
        </p>

        {/* Pill CTA Row */}
        <div className="flex flex-wrap items-center justify-center gap-3 mb-8">
          <a
            href="#projects"
            className="inline-flex items-center gap-2 rounded-full bg-white text-zinc-950 font-medium text-sm px-6 py-3 hover:bg-sky-50 transition-all shadow-[0_0_32px_rgba(255,255,255,0.22)]"
          >
            Explore Work
            <FiArrowDown className="w-4 h-4" />
          </a>
          <a
            href="/resume.pdf"
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-1.5 rounded-full bg-white/[0.05] hover:bg-white/[0.1] text-zinc-200 border border-white/[0.14] font-medium text-sm px-6 py-3 backdrop-blur-md transition-all"
          >
            View Resume
            <FiArrowUpRight className="w-4 h-4" />
          </a>
        </div>

        {/* Quiet Icon Links */}
        <div className="flex items-center justify-center gap-5 text-zinc-500">
          <a
            href="https://github.com/MayureshMankar"
            target="_blank"
            rel="noopener noreferrer"
            aria-label="GitHub"
            className="hover:text-white transition-colors"
          >
            <FiGithub className="w-4 h-4" />
          </a>
          <span className="text-zinc-800">·</span>
          <a
            href="https://www.linkedin.com/in/mayuresh-mankar/"
            target="_blank"
            rel="noopener noreferrer"
            aria-label="LinkedIn"
            className="hover:text-white transition-colors"
          >
            <FiLinkedin className="w-4 h-4" />
          </a>
          <span className="text-zinc-800">·</span>
          <a
            href="mailto:mankar2045@gmail.com"
            aria-label="Email"
            className="hover:text-white transition-colors"
          >
            <FiMail className="w-4 h-4" />
          </a>
        </div>
      </motion.div>

      {/* Bottom Grounded Glass Metric Strip (real verified numbers) */}
      <motion.div
        initial={{ opacity: 0, y: 16 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.7, delay: 0.14, ease: [0.22, 1, 0.36, 1] }}
        className="relative z-10 max-w-5xl mx-auto w-full mt-12 grid grid-cols-2 lg:grid-cols-4 rounded-2xl border border-white/[0.08] bg-white/[0.025] backdrop-blur-xl overflow-hidden"
      >
        {HERO_METRICS.map((item, idx) => (
          <div
            key={item.label}
            className={`px-6 py-5 text-center ${
              idx < 3 ? 'lg:border-r lg:border-white/[0.07]' : ''
            } ${idx % 2 === 0 ? 'border-r border-white/[0.07]' : ''} ${
              idx < 2 ? 'border-b lg:border-b-0 border-white/[0.07]' : ''
            }`}
          >
            <p className="font-display text-2xl sm:text-3xl font-semibold tracking-tight text-white mb-1">
              {item.value}
            </p>
            <p className="font-mono text-[10.5px] uppercase tracking-wider text-zinc-500">
              {item.label}
            </p>
          </div>
        ))}
      </motion.div>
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
                href="https://www.linkedin.com/in/mayuresh-mankar/"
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
