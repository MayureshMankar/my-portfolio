import React from 'react';
import { FiDownload } from 'react-icons/fi';

const TIMELINE = [
  {
    period: '2025 – 2026',
    role: 'Independent Full-Stack & AI Engineer',
    org: 'Personal Products',
    summary:
      'Built AI Coding Assistant (tiered multi-provider LLM router across Gemini and OpenRouter on FastAPI, Neon Postgres, Vercel & Render), AI Lead Finder (Flask + Next.js 15 + Stripe), and NotesHub (Next.js 15 + MongoDB).',
  },
  {
    period: '2024',
    role: 'Freelance Full-Stack Developer',
    org: 'Softberry Cosmetics',
    summary:
      'Delivered a production MERN storefront with Razorpay checkout, promotional codes, and a real-time WebSocket admin dashboard for order and inventory management.',
  },
  {
    period: '2024',
    role: 'Freelance Full-Stack Developer',
    org: 'Shreedevi Engineers',
    summary:
      'Designed and launched the live business website for a surface grinding manufacturer, replacing a static site with dynamic product listings, forms, and document management.',
  },
  {
    period: '2023 – 2026',
    role: 'B.Sc. in Computer Science',
    org: 'University of Mumbai',
    summary:
      'Core coursework in Data Structures, Algorithms, Database Systems, and Computer Networks alongside hands-on full-stack software delivery.',
  },
];

const About = () => {
  return (
    <section id="about" className="py-24 px-6 sm:px-10 border-t border-white/[0.06]">
      <div className="max-w-7xl mx-auto grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-16">
        {/* Left Bio */}
        <div className="lg:col-span-5">
          <p className="font-mono text-xs uppercase tracking-widest text-zinc-500 mb-3">
            About
          </p>
          <h2 className="font-display text-3xl sm:text-4xl font-semibold tracking-tight text-zinc-100 mb-6">
            Engineering products that ship and stay running.
          </h2>
          <p className="text-sm sm:text-[15px] leading-7 text-zinc-400 mb-4">
            I&apos;m Mayuresh Mankar, a Computer Science student and full-stack developer based in
            Mumbai. I focus on turning ambiguous ideas into reliable web software — from API design
            and relational modeling to calm, fast user interfaces.
          </p>
          <p className="text-sm sm:text-[15px] leading-7 text-zinc-400 mb-8">
            I care about fundamentals that survive real usage: clean architecture, resilient failover,
            sensible data modeling, and zero unnecessary complexity.
          </p>

          <a
            href="/resume.pdf"
            download
            className="inline-flex items-center gap-2 text-sm font-medium text-zinc-100 border border-zinc-700 hover:border-zinc-500 hover:bg-zinc-900 rounded-lg px-4 py-2.5 transition-colors"
          >
            <FiDownload className="w-4 h-4" />
            Download Resume (PDF)
          </a>
        </div>

        {/* Right Timeline */}
        <div id="experience" className="lg:col-span-7 scroll-mt-24">
          <p className="font-mono text-xs uppercase tracking-widest text-zinc-500 mb-6">
            Experience & Education
          </p>
          <div className="border-t border-white/[0.08] divide-y divide-white/[0.08]">
            {TIMELINE.map((item) => (
              <div
                key={`${item.period}-${item.org}`}
                className="py-6 grid grid-cols-1 sm:grid-cols-12 gap-2 sm:gap-6"
              >
                <div className="sm:col-span-3 font-mono text-xs text-zinc-500 pt-1">
                  {item.period}
                </div>
                <div className="sm:col-span-9">
                  <h3 className="text-base font-medium text-zinc-100">{item.role}</h3>
                  <p className="text-sm text-zinc-500 mb-2">{item.org}</p>
                  <p className="text-sm leading-relaxed text-zinc-400">{item.summary}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
};

export default About;
