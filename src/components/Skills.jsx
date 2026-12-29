import React from 'react';

const STACK_GROUPS = [
  {
    index: '01',
    title: 'Frontend',
    description: 'Accessible, fast interfaces with strong component architecture.',
    items: ['React', 'Next.js', 'TypeScript', 'JavaScript', 'Tailwind CSS', 'Vite', 'Framer Motion'],
  },
  {
    index: '02',
    title: 'Backend & APIs',
    description: 'Async REST services, WebSockets, auth, and payment integrations.',
    items: ['Python', 'FastAPI', 'Flask', 'Node.js', 'Express', 'JWT Auth', 'WebSockets', 'Stripe & Razorpay'],
  },
  {
    index: '03',
    title: 'Data & Infrastructure',
    description: 'Relational & document stores, migrations, containers, and cloud hosting.',
    items: ['PostgreSQL (Neon)', 'MySQL', 'MongoDB', 'SQLAlchemy', 'Alembic', 'Docker', 'Vercel', 'Render'],
  },
  {
    index: '04',
    title: 'AI & Developer Tooling',
    description: 'Multi-provider LLM routing, automation, and editor extensions.',
    items: ['Gemini API', 'OpenRouter', 'OpenAI API', 'LLM Failover Routing', 'Selenium', 'Electron', 'VS Code API', 'Git'],
  },
];

const Skills = () => {
  return (
    <section id="skills" className="py-24 px-6 border-t border-zinc-900">
      <div className="max-w-6xl mx-auto">
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-4 mb-14">
          <div>
            <p className="font-mono text-xs uppercase tracking-widest text-zinc-500 mb-3">
              Capabilities
            </p>
            <h2 className="font-display text-3xl sm:text-4xl font-semibold tracking-tight text-zinc-100">
              Technical Stack
            </h2>
          </div>
          <p className="text-sm text-zinc-400 max-w-md">
            Tools I actively use across shipped projects — no filler buzzwords.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 border border-zinc-800/80 rounded-2xl overflow-hidden bg-zinc-900/20">
          {STACK_GROUPS.map((group, idx) => (
            <div
              key={group.title}
              className={`p-8 bg-[#0c0c0e] ${
                idx % 2 === 0 ? 'md:border-r md:border-zinc-800/80' : ''
              } ${idx < 2 ? 'border-b border-zinc-800/80' : ''} ${
                idx === 2 ? 'border-b md:border-b-0 border-zinc-800/80' : ''
              }`}
            >
              <div className="flex items-center justify-between mb-4">
                <h3 className="font-display text-lg font-semibold text-zinc-100">{group.title}</h3>
                <span className="font-mono text-xs text-zinc-600">{group.index}</span>
              </div>
              <p className="text-sm text-zinc-500 mb-6">{group.description}</p>
              <div className="flex flex-wrap gap-2">
                {group.items.map((item) => (
                  <span
                    key={item}
                    className="font-mono text-xs px-2.5 py-1 rounded-md border border-zinc-800 bg-zinc-950 text-zinc-300"
                  >
                    {item}
                  </span>
                ))}
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Skills;
