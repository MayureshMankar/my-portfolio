import React from 'react';
import { Link } from 'react-router-dom';
import { motion } from 'framer-motion';
import { FiArrowUpRight, FiGithub } from 'react-icons/fi';
import projectData from '../projectData';

const FEATURED_COUNT = 3;

const Projects: React.FC = () => {
  const featured = projectData.slice(0, FEATURED_COUNT);
  const archive = projectData.slice(FEATURED_COUNT);

  return (
    <section id="projects" className="py-24 px-6 border-t border-zinc-900">
      <div className="max-w-6xl mx-auto">
        {/* Section Heading */}
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-4 mb-16">
          <div>
            <p className="font-mono text-xs uppercase tracking-widest text-zinc-500 mb-3">
              Selected Work
            </p>
            <h2 className="font-display text-3xl sm:text-4xl font-semibold tracking-tight text-zinc-100">
              Flagship Projects
            </h2>
          </div>
          <p className="text-sm text-zinc-400 max-w-md">
            Full-stack products, AI developer tooling, and real client sites shipped end-to-end.
          </p>
        </div>

        {/* Featured 3 — Large Editorial Showcase Cards */}
        <div className="space-y-12">
          {featured.map((project, idx) => (
            <motion.article
              key={project.id}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.15 }}
              transition={{ duration: 0.5, ease: [0.22, 1, 0.36, 1] }}
              className="group grid grid-cols-1 lg:grid-cols-12 rounded-2xl border border-zinc-800/80 bg-[#111113] overflow-hidden hover:border-zinc-700 transition-colors"
            >
              {/* Preview Image */}
              <Link
                to={`/projects/${project.id}`}
                className="lg:col-span-7 relative aspect-[16/10] lg:aspect-auto lg:min-h-[340px] bg-zinc-950 overflow-hidden border-b lg:border-b-0 lg:border-r border-zinc-800/80"
              >
                <img
                  src={project.image}
                  alt={project.title}
                  loading="lazy"
                  className="w-full h-full object-cover object-top transition-transform duration-500 ease-out group-hover:scale-[1.03]"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-black/30 via-transparent to-transparent pointer-events-none" />
              </Link>

              {/* Details */}
              <div className="lg:col-span-5 p-7 sm:p-9 flex flex-col justify-between">
                <div>
                  <div className="flex items-center justify-between gap-4 mb-5">
                    <span className="font-mono text-xs text-zinc-500">
                      0{idx + 1} / {project.timeline}
                    </span>
                    {project.demo && (
                      <span className="inline-flex items-center gap-1.5 font-mono text-[11px] text-emerald-400">
                        <span className="w-1.5 h-1.5 rounded-full bg-emerald-400" />
                        Live
                      </span>
                    )}
                  </div>

                  <Link to={`/projects/${project.id}`}>
                    <h3 className="font-display text-2xl font-semibold tracking-tight text-zinc-100 group-hover:text-white transition-colors mb-3">
                      {project.title.replace(/\s*\(Live\)\s*/i, '')}
                    </h3>
                  </Link>

                  <p className="text-sm leading-relaxed text-zinc-400 mb-6">
                    {project.shortDescription}
                  </p>

                  <div className="flex flex-wrap gap-1.5 mb-8">
                    {project.tech.slice(0, 6).map((item) => (
                      <span
                        key={item}
                        className="font-mono text-[11px] px-2.5 py-1 rounded-md border border-zinc-800 bg-zinc-900/60 text-zinc-300"
                      >
                        {item}
                      </span>
                    ))}
                    {project.tech.length > 6 && (
                      <span className="font-mono text-[11px] px-2 py-1 text-zinc-500">
                        +{project.tech.length - 6}
                      </span>
                    )}
                  </div>
                </div>

                {/* Actions */}
                <div className="flex flex-wrap items-center gap-3 pt-5 border-t border-zinc-800/80">
                  <Link
                    to={`/projects/${project.id}`}
                    className="inline-flex items-center gap-1.5 text-sm font-medium text-zinc-950 bg-zinc-100 hover:bg-white rounded-lg px-4 py-2 transition-colors"
                  >
                    Case Study
                    <FiArrowUpRight className="w-4 h-4" />
                  </Link>
                  {project.demo && (
                    <a
                      href={project.demo}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center gap-1.5 text-sm text-zinc-300 hover:text-white border border-zinc-800 hover:border-zinc-600 rounded-lg px-3.5 py-2 transition-colors"
                    >
                      Live Site
                      <FiArrowUpRight className="w-3.5 h-3.5" />
                    </a>
                  )}
                  {project.github && (
                    <a
                      href={project.github}
                      target="_blank"
                      rel="noopener noreferrer"
                      aria-label={`${project.title} GitHub`}
                      className="inline-flex items-center justify-center p-2 text-zinc-400 hover:text-white border border-zinc-800 hover:border-zinc-600 rounded-lg transition-colors ml-auto"
                    >
                      <FiGithub className="w-4 h-4" />
                    </a>
                  )}
                </div>
              </div>
            </motion.article>
          ))}
        </div>

        {/* Client & Additional Work — Clean Hairline Index */}
        <div className="mt-24">
          <div className="flex items-end justify-between mb-8">
            <h3 className="font-display text-xl font-semibold tracking-tight text-zinc-100">
              Client & Additional Work
            </h3>
            <span className="font-mono text-xs text-zinc-500">
              {archive.length} projects
            </span>
          </div>

          <div className="border-t border-zinc-800/80 divide-y divide-zinc-800/80">
            {archive.map((project, idx) => (
              <div
                key={project.id}
                className="group py-6 grid grid-cols-1 md:grid-cols-12 gap-4 md:items-center hover:bg-zinc-900/30 -mx-4 px-4 rounded-lg transition-colors"
              >
                <div className="md:col-span-5 flex items-baseline gap-4">
                  <span className="font-mono text-xs text-zinc-600 shrink-0">
                    0{FEATURED_COUNT + idx + 1}
                  </span>
                  <Link
                    to={`/projects/${project.id}`}
                    className="font-display text-lg font-medium text-zinc-100 group-hover:text-white transition-colors"
                  >
                    {project.title.replace(/\s*\(Live\)\s*/i, '')}
                  </Link>
                  {project.client !== 'Personal Project' && project.client !== 'Personal/Experimental' && (
                    <span className="font-mono text-[10px] uppercase tracking-wider px-2 py-0.5 rounded border border-zinc-800 text-zinc-400 shrink-0">
                      Client
                    </span>
                  )}
                </div>

                <div className="md:col-span-4 flex flex-wrap gap-1.5">
                  {project.tech.slice(0, 4).map((t) => (
                    <span key={t} className="font-mono text-[11px] text-zinc-500">
                      {t}
                      {t !== project.tech.slice(0, 4).at(-1) ? ' ·' : ''}
                    </span>
                  ))}
                </div>

                <div className="md:col-span-3 flex items-center md:justify-end gap-4 text-sm">
                  <Link
                    to={`/projects/${project.id}`}
                    className="text-zinc-400 hover:text-zinc-100 transition-colors"
                  >
                    Details
                  </Link>
                  {project.demo && (
                    <a
                      href={project.demo}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center gap-1 text-zinc-200 hover:text-white transition-colors"
                    >
                      Live
                      <FiArrowUpRight className="w-3.5 h-3.5" />
                    </a>
                  )}
                  {project.github && (
                    <a
                      href={project.github}
                      target="_blank"
                      rel="noopener noreferrer"
                      aria-label={`${project.title} GitHub`}
                      className="text-zinc-400 hover:text-white transition-colors"
                    >
                      <FiGithub className="w-4 h-4" />
                    </a>
                  )}
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
};

export default Projects;
