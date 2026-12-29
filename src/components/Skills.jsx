import React from 'react';

const STACK_GROUPS = [
  {
    index: '01',
    title: 'Data & Cloud Engineering',
    description: 'Serverless infrastructure, multi-GB pipelines, and automated financial reporting.',
    items: ['AWS S3', 'Lambda', 'API Gateway', 'Athena', 'DynamoDB', 'Cognito & IAM', 'Terraform', 'Apache Parquet'],
  },
  {
    index: '02',
    title: 'Backend, SQL & Automation',
    description: 'Query optimization, async APIs, data ingestion, and resilient workflows.',
    items: ['Python', 'Pandas', 'SQL', 'FastAPI', 'Flask', 'Node.js', 'Express', 'Selenium', 'Docker'],
  },
  {
    index: '03',
    title: 'Frontend & Product UI',
    description: 'Fast, responsive web applications with clean component architecture.',
    items: ['React', 'Next.js', 'TypeScript', 'JavaScript', 'Tailwind CSS', 'Vite', 'Framer Motion'],
  },
  {
    index: '04',
    title: 'Databases & AI Systems',
    description: 'Relational & document modeling, migrations, and multi-provider LLM routing.',
    items: ['PostgreSQL (Neon)', 'Supabase', 'MySQL', 'MongoDB', 'Cloudflare Workers', 'Alembic', 'Gemini API', 'OpenRouter'],
  },
];

const Skills = () => {
  return (
    <section id="skills" className="py-24 px-6 sm:px-10 border-t border-white/[0.06]">
      <div className="max-w-7xl mx-auto">
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-4 mb-14">
          <div>
            <p className="font-mono text-[11px] uppercase tracking-[0.2em] text-zinc-500 mb-3">
              Capabilities
            </p>
            <h2 className="font-display text-3xl sm:text-4xl font-semibold tracking-tight text-white">
              Technical Stack
            </h2>
          </div>
          <p className="text-sm text-zinc-400 max-w-md">
            Tools I actively use across production data engineering, client delivery, and AI products.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 glass-card rounded-2xl overflow-hidden">
          {STACK_GROUPS.map((group, idx) => (
            <div
              key={group.title}
              className={`p-8 bg-transparent ${
                idx % 2 === 0 ? 'md:border-r md:border-white/[0.07]' : ''
              } ${idx < 2 ? 'border-b border-white/[0.07]' : ''} ${
                idx === 2 ? 'border-b md:border-b-0 border-white/[0.07]' : ''
              }`}
            >
              <div className="flex items-center justify-between mb-4">
                <h3 className="font-display text-lg font-semibold text-white">{group.title}</h3>
                <span className="font-mono text-xs text-zinc-600">{group.index}</span>
              </div>
              <p className="text-sm text-zinc-500 mb-6">{group.description}</p>
              <div className="flex flex-wrap gap-2">
                {group.items.map((item) => (
                  <span
                    key={item}
                    className="font-mono text-xs px-2.5 py-1 rounded-md border border-white/[0.08] bg-white/[0.03] text-zinc-300"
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
