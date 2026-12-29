import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import {
  SiAmazonwebservices,
  SiAmazons3,
  SiAwslambda,
  SiAmazondynamodb,
  SiTerraform,
  SiApacheparquet,
  SiPython,
  SiPandas,
  SiPostgresql,
  SiSupabase,
  SiMysql,
  SiMongodb,
  SiFastapi,
  SiFlask,
  SiNodedotjs,
  SiExpress,
  SiSelenium,
  SiDocker,
  SiReact,
  SiNextdotjs,
  SiTypescript,
  SiJavascript,
  SiTailwindcss,
  SiVite,
  SiCloudflare,
  SiGoogle,
  SiOpenai,
  SiStripe,
  SiGit,
} from 'react-icons/si';

const CATEGORIES = ['All', 'Data & Cloud', 'Backend', 'Frontend', 'AI & SaaS'];

const TOOLS = [
  // Data & Cloud
  { name: 'AWS', role: 'Cloud Infra', category: 'Data & Cloud', Icon: SiAmazonwebservices },
  { name: 'AWS S3', role: 'Object Store', category: 'Data & Cloud', Icon: SiAmazons3 },
  { name: 'Lambda', role: 'Serverless', category: 'Data & Cloud', Icon: SiAwslambda },
  { name: 'DynamoDB', role: 'NoSQL', category: 'Data & Cloud', Icon: SiAmazondynamodb },
  { name: 'Terraform', role: 'IaC', category: 'Data & Cloud', Icon: SiTerraform },
  { name: 'Parquet', role: 'Columnar Data', category: 'Data & Cloud', Icon: SiApacheparquet },
  { name: 'Pandas', role: 'Data Ops', category: 'Data & Cloud', Icon: SiPandas },
  { name: 'Docker', role: 'Containers', category: 'Data & Cloud', Icon: SiDocker },

  // Backend
  { name: 'Python', role: 'Language', category: 'Backend', Icon: SiPython },
  { name: 'FastAPI', role: 'Async API', category: 'Backend', Icon: SiFastapi },
  { name: 'Flask', role: 'REST API', category: 'Backend', Icon: SiFlask },
  { name: 'Node.js', role: 'Runtime', category: 'Backend', Icon: SiNodedotjs },
  { name: 'Express', role: 'Server', category: 'Backend', Icon: SiExpress },
  { name: 'PostgreSQL', role: 'Neon / SQL', category: 'Backend', Icon: SiPostgresql },
  { name: 'MySQL', role: 'Relational', category: 'Backend', Icon: SiMysql },
  { name: 'MongoDB', role: 'Document DB', category: 'Backend', Icon: SiMongodb },

  // Frontend
  { name: 'React', role: 'UI Library', category: 'Frontend', Icon: SiReact },
  { name: 'Next.js', role: 'Framework', category: 'Frontend', Icon: SiNextdotjs },
  { name: 'TypeScript', role: 'Typed JS', category: 'Frontend', Icon: SiTypescript },
  { name: 'JavaScript', role: 'Language', category: 'Frontend', Icon: SiJavascript },
  { name: 'Tailwind CSS', role: 'Styling', category: 'Frontend', Icon: SiTailwindcss },
  { name: 'Vite', role: 'Bundler', category: 'Frontend', Icon: SiVite },

  // AI & SaaS
  { name: 'Gemini API', role: 'LLM Primary', category: 'AI & SaaS', Icon: SiGoogle },
  { name: 'OpenAI API', role: 'AI Models', category: 'AI & SaaS', Icon: SiOpenai },
  { name: 'Supabase', role: 'Auth & RLS', category: 'AI & SaaS', Icon: SiSupabase },
  { name: 'Cloudflare', role: 'Workers & Cron', category: 'AI & SaaS', Icon: SiCloudflare },
  { name: 'Stripe', role: 'Billing', category: 'AI & SaaS', Icon: SiStripe },
  { name: 'Selenium', role: 'Automation', category: 'AI & SaaS', Icon: SiSelenium },
  { name: 'Git', role: 'Version Ctrl', category: 'AI & SaaS', Icon: SiGit },
];

const Skills = () => {
  const [active, setActive] = useState('All');

  const visible = active === 'All' ? TOOLS : TOOLS.filter((t) => t.category === active);

  return (
    <section id="skills" className="py-24 px-6 sm:px-10 border-t border-white/[0.06]">
      <div className="max-w-7xl mx-auto">
        {/* Header + Filter Pills */}
        <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-6 mb-12">
          <div>
            <p className="font-mono text-[11px] uppercase tracking-[0.2em] text-zinc-500 mb-3">
              Capabilities
            </p>
            <h2 className="font-display text-3xl sm:text-4xl font-semibold tracking-tight text-white">
              Technical Stack
            </h2>
          </div>

          <div
            className="inline-flex flex-wrap gap-1.5 p-1 rounded-full border border-white/[0.08] bg-white/[0.025] self-start lg:self-auto"
            role="tablist"
            aria-label="Filter stack by category"
          >
            {CATEGORIES.map((cat) => {
              const isActive = active === cat;
              return (
                <button
                  key={cat}
                  type="button"
                  role="tab"
                  aria-selected={isActive}
                  onClick={() => setActive(cat)}
                  className={`px-3.5 py-1.5 rounded-full text-xs font-medium transition-all ${
                    isActive
                      ? 'bg-white text-zinc-950 shadow-[0_0_20px_rgba(255,255,255,0.18)]'
                      : 'text-zinc-400 hover:text-white'
                  }`}
                >
                  {cat}
                </button>
              );
            })}
          </div>
        </div>

        {/* Crisp Logo-Tile Grid */}
        <motion.div
          layout
          className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-6 gap-3"
        >
          <AnimatePresence mode="popLayout">
            {visible.map(({ name, role, Icon }) => (
              <motion.div
                layout
                key={name}
                initial={{ opacity: 0, scale: 0.94 }}
                animate={{ opacity: 1, scale: 1 }}
                exit={{ opacity: 0, scale: 0.94 }}
                transition={{ duration: 0.22, ease: [0.22, 1, 0.36, 1] }}
                className="group glass-card rounded-xl p-4 flex items-center gap-3.5 transition-all duration-300"
              >
                <div className="w-9 h-9 rounded-lg border border-white/[0.08] bg-black flex items-center justify-center shrink-0 transition-colors group-hover:border-sky-200/30">
                  <Icon className="w-[18px] h-[18px] text-zinc-400 group-hover:text-sky-200 transition-colors" />
                </div>
                <div className="min-w-0">
                  <p className="text-[13px] font-medium text-zinc-100 truncate">{name}</p>
                  <p className="font-mono text-[10px] text-zinc-500 truncate">{role}</p>
                </div>
              </motion.div>
            ))}
          </AnimatePresence>
        </motion.div>

        {/* Quiet footnote for non-logo tools */}
        <p className="mt-8 font-mono text-[11px] text-zinc-600 text-center">
          Also working daily with SQL · AWS Athena · API Gateway · Cognito &amp; IAM · OpenRouter · Alembic · WebSockets
        </p>
      </div>
    </section>
  );
};

export default Skills;
