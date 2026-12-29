import React from 'react';
import { FiDownload } from 'react-icons/fi';

const EXPERIENCE = [
  {
    period: 'Apr 2026 – Present',
    role: 'Founder & Full-Stack AI Engineer',
    org: 'Nexterex',
    meta: 'Startup SaaS · nexterex.com · Remote',
    url: 'https://www.nexterex.com',
    current: true,
    highlights: [
      'Launched NEXTEREX — a live multi-tenant B2B lead intelligence & autonomous outreach SaaS with DNS MX verification, website auditing, Gemini/Cloudflare AI scoring, Gmail OAuth dispatch, Supabase RLS, and Stripe billing.',
    ],
    tags: ['Next.js', 'TypeScript', 'Supabase', 'Cloudflare', 'Gemini', 'Stripe'],
  },
  {
    period: 'May 2026 – Present',
    role: 'Junior Data Analyst',
    org: 'Business NextGen Finance Private Limited (BNF)',
    meta: 'Apprenticeship · Mumbai · On-site',
    current: true,
    highlights: [
      'Automating financial reporting pipelines (Python, Pandas, SQL), multi-GB AWS S3/Athena/Parquet workflows, and a serverless Status Tracker provisioned with Terraform.',
    ],
    tags: ['Python', 'SQL', 'AWS', 'Terraform', 'Athena', 'Parquet', 'DynamoDB', 'Docker'],
  },
  {
    period: '2024',
    role: 'Freelance Full-Stack Developer',
    org: 'Softberry Cosmetics',
    meta: 'Client Project · Remote',
    current: false,
    highlights: [
      'Delivered a production MERN storefront with Razorpay checkout, promo codes, and a real-time WebSocket admin dashboard for order and inventory tracking.',
    ],
    tags: ['React', 'TypeScript', 'Node.js', 'MongoDB', 'Razorpay', 'WebSockets'],
  },
  {
    period: '2024',
    role: 'Full-Stack Developer Intern',
    org: 'Shreedevi Engineers',
    meta: 'Internship',
    current: false,
    highlights: [
      'Built and launched the live business website for a surface grinding manufacturer, replacing a static site with dynamic product listings, forms, and certificate management.',
    ],
    tags: ['React', 'Node.js', 'Express', 'MongoDB', 'Tailwind CSS'],
  },
];

const EDUCATION = [
  {
    period: 'Jul 2026 – Jun 2028',
    degree: 'MCA, AI & Machine Learning',
    school: 'DY Patil University',
    meta: 'Online MCA alongside full-time role',
    detail: 'Focused on software engineering, database systems, cloud computing, and applied AI.',
    tags: ['AI & ML', 'Cloud', 'DBMS'],
  },
  {
    period: 'Jun 2023 – Mar 2026',
    degree: 'B.Sc. in Computer Science',
    school: 'Kirti College, University of Mumbai',
    meta: '8.43 CGPA · Technical Lead, Final Year Project',
    detail: 'Core coursework in DSA, DBMS, Operating Systems, Networks, and Data Warehousing.',
    tags: ['DSA', 'DBMS', 'OS', 'Networks'],
  },
];

const About = () => {
  return (
    <section id="about" className="py-24 px-6 sm:px-10 border-t border-white/[0.06]">
      <div className="max-w-7xl mx-auto grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-16">
        {/* Left Bio + Sticky Education (no dead vertical gap) */}
        <div className="lg:col-span-5 lg:sticky lg:top-24 lg:self-start flex flex-col gap-10">
          <div>
            <p className="font-mono text-[11px] uppercase tracking-[0.2em] text-zinc-500 mb-3">
              About
            </p>
            <h2 className="font-display text-3xl sm:text-4xl font-semibold tracking-tight text-white mb-6 leading-[1.12]">
              Data pipelines, cloud infra, and products that stay running.
            </h2>
            <p className="text-sm sm:text-[15px] leading-7 text-zinc-400 mb-4">
              I&apos;m Mayuresh Mankar — a Junior Data Analyst at Business NextGen Finance (BNF)
              and MCA (AI &amp; ML) student at DY Patil, based in Mumbai.
            </p>
            <p className="text-sm sm:text-[15px] leading-7 text-zinc-400 mb-8">
              Day to day I automate financial reporting, build serverless AWS platforms with
              Terraform, and query multi-GB datasets — while shipping full-stack web apps and AI
              tooling end-to-end.
            </p>

            <a
              href="/Mayuresh_Mankar_Resume_Public.pdf"
              download
              className="inline-flex items-center gap-2 text-sm font-medium text-zinc-100 bg-white/[0.05] hover:bg-white/[0.1] border border-white/[0.14] hover:border-white/25 rounded-full px-5 py-2.5 transition-all"
            >
              <FiDownload className="w-4 h-4" />
              Download Resume (PDF)
            </a>
          </div>

          {/* Education History Cards */}
          <div>
            <p className="font-mono text-[11px] uppercase tracking-[0.2em] text-zinc-500 mb-4">
              Education
            </p>
            <div className="space-y-3.5">
              {EDUCATION.map((edu) => (
                <div
                  key={edu.degree}
                  className="glass-card rounded-2xl p-5 transition-all duration-300"
                >
                  <div className="flex flex-wrap items-baseline justify-between gap-2 mb-1">
                    <h3 className="font-display text-[15px] font-semibold text-white">
                      {edu.degree}
                    </h3>
                    <span className="font-mono text-[10.5px] text-zinc-500 shrink-0">
                      {edu.period}
                    </span>
                  </div>
                  <p className="text-[13px] text-zinc-300">{edu.school}</p>
                  <p className="font-mono text-[10.5px] text-sky-200/80 mt-1">{edu.meta}</p>
                  <p className="text-[12.5px] leading-relaxed text-zinc-400 mt-2.5">
                    {edu.detail}
                  </p>
                  <div className="flex flex-wrap gap-1.5 mt-3.5">
                    {edu.tags.map((tag) => (
                      <span
                        key={tag}
                        className="font-mono text-[10px] px-2 py-0.5 rounded-full border border-white/[0.08] bg-white/[0.03] text-zinc-400"
                      >
                        {tag}
                      </span>
                    ))}
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>

        {/* Right Experience Timeline */}
        <div id="experience" className="lg:col-span-7 scroll-mt-24">
          <p className="font-mono text-[11px] uppercase tracking-[0.2em] text-zinc-500 mb-6">
            Experience
          </p>

          <div className="space-y-5">
            {EXPERIENCE.map((item) => (
              <div
                key={`${item.org}-${item.role}`}
                className="glass-card rounded-2xl p-6 sm:p-7 transition-all duration-300"
              >
                <div className="flex flex-wrap items-start justify-between gap-3 mb-4">
                  <div>
                    <div className="flex flex-wrap items-center gap-2.5">
                      <h3 className="font-display text-lg font-semibold text-white">
                        {item.role}
                      </h3>
                      {item.current && (
                        <span className="inline-flex items-center gap-1.5 font-mono text-[10px] uppercase tracking-wider px-2.5 py-0.5 rounded-full border border-emerald-400/25 bg-emerald-400/10 text-emerald-300">
                          <span className="w-1.5 h-1.5 rounded-full bg-emerald-400 animate-pulse" />
                          Present
                        </span>
                      )}
                    </div>
                    <p className="text-sm text-zinc-300 mt-1">
                      {item.url ? (
                        <a
                          href={item.url}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="hover:text-sky-200 transition-colors"
                        >
                          {item.org}
                        </a>
                      ) : (
                        item.org
                      )}
                    </p>
                    <p className="text-xs text-zinc-500 mt-0.5">{item.meta}</p>
                  </div>
                  <span className="font-mono text-[11px] text-zinc-500 shrink-0 pt-0.5">
                    {item.period}
                  </span>
                </div>

                <ul className="space-y-2.5 mb-5">
                  {item.highlights.map((point, idx) => (
                    <li key={idx} className="flex items-start gap-2.5 text-[13.5px] leading-relaxed text-zinc-400">
                      <span className="w-1 h-1 rounded-full bg-sky-300/70 shrink-0 mt-2" />
                      <span>{point}</span>
                    </li>
                  ))}
                </ul>

                <div className="flex flex-wrap gap-1.5 pt-4 border-t border-white/[0.06]">
                  {item.tags.map((tag) => (
                    <span
                      key={tag}
                      className="font-mono text-[10.5px] px-2.5 py-0.5 rounded-full border border-white/[0.08] bg-white/[0.03] text-zinc-300"
                    >
                      {tag}
                    </span>
                  ))}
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
