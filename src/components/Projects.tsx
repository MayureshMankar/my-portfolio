import React from 'react';
import { Link } from 'react-router-dom';
import { motion } from 'framer-motion';
import { FiArrowRight, FiArrowUpRight, FiGithub } from 'react-icons/fi';
import projectData from '../projectData';

const FEATURED_COUNT = 3;

const Projects: React.FC = () => {
  const featured = projectData.slice(0, FEATURED_COUNT);
  const archive = projectData.slice(FEATURED_COUNT);

  return (
    <section id="projects" className="relative pt-10 pb-24 px-6 sm:px-10 border-t border-white/[0.06]">
      <div className="max-w-7xl mx-auto">
        <p className="font-mono text-[11px] uppercase tracking-[0.2em] text-zinc-500 mb-6">
          Featured Work
        </p>

        {/* 3-Column Horizontal Dark-Glass Cards (matching reference mockup) */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5">
          {featured.map((project, idx) => {
            const cleanTitle = project.title.replace(/\s*\(Live\)\s*/i, '');
            return (
              <motion.article
                key={project.id}
                initial={{ opacity: 0, y: 18 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.2 }}
                transition={{ duration: 0.45, delay: idx * 0.08, ease: [0.22, 1, 0.36, 1] }}
                className="group glass-card rounded-2xl p-5 flex flex-col justify-between transition-all duration-300 overflow-hidden"
              >
                <div className="grid grid-cols-12 gap-4 items-stretch mb-5">
                  {/* Left Text */}
                  <div className="col-span-7 flex flex-col min-w-0">
                    <Link to={`/projects/${project.id}`}>
                      <h3 className="font-display text-[17px] font-semibold tracking-tight text-white group-hover:text-sky-100 transition-colors mb-2 leading-snug">
                        <span className="font-mono text-zinc-500 font-normal mr-1.5">
                          0{idx + 1} /
                        </span>
                        {cleanTitle}
                      </h3>
                    </Link>

                    <p className="text-[12.5px] leading-relaxed text-zinc-400 line-clamp-3 mb-4">
                      {project.shortDescription}
                    </p>

                    <div className="flex flex-wrap gap-1.5 mt-auto">
                      {project.tech.slice(0, 4).map((t) => (
                        <span
                          key={t}
                          className="font-mono text-[10px] px-2 py-0.5 rounded-full border border-white/[0.09] bg-white/[0.04] text-zinc-300"
                        >
                          {t}
                        </span>
                      ))}
                    </div>
                  </div>

                  {/* Right Blank Visual Frame */}
                  <Link
                    to={`/projects/${project.id}`}
                    aria-label={`Open ${cleanTitle} case study`}
                    className="col-span-5 relative rounded-xl overflow-hidden border border-white/[0.07] bg-white/[0.02] min-h-[120px] transition-colors duration-300 group-hover:border-sky-200/20 group-hover:bg-white/[0.03]"
                  >
                    <div
                      className="absolute inset-0 pointer-events-none"
                      style={{
                        background:
                          'radial-gradient(ellipse at 50% 45%, rgba(125, 211, 252, 0.06), transparent 72%)',
                      }}
                    />
                  </Link>
                </div>

                {/* Bottom Action Links */}
                <div className="flex items-center gap-4 pt-3.5 border-t border-white/[0.07] text-[12.5px]">
                  {project.demo ? (
                    <a
                      href={project.demo}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center gap-1.5 font-medium text-white hover:text-sky-200 transition-colors"
                    >
                      View Live Demo
                      <FiArrowRight className="w-3.5 h-3.5" />
                    </a>
                  ) : (
                    <Link
                      to={`/projects/${project.id}`}
                      className="inline-flex items-center gap-1.5 font-medium text-white hover:text-sky-200 transition-colors"
                    >
                      View Project
                      <FiArrowRight className="w-3.5 h-3.5" />
                    </Link>
                  )}

                  {project.github ? (
                    <a
                      href={project.github}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="text-zinc-400 hover:text-white transition-colors"
                    >
                      Source Code
                    </a>
                  ) : null}

                  <Link
                    to={`/projects/${project.id}`}
                    className="ml-auto text-zinc-500 hover:text-zinc-200 transition-colors"
                  >
                    Details
                  </Link>
                </div>
              </motion.article>
            );
          })}
        </div>

        {/* Client & Additional Work — Clean Hairline Index */}
        <div className="mt-24">
          <div className="flex items-end justify-between mb-6">
            <p className="font-mono text-[11px] uppercase tracking-[0.2em] text-zinc-500">
              Client & Additional Work
            </p>
            <span className="font-mono text-xs text-zinc-600">
              {archive.length} projects
            </span>
          </div>

          <div className="border-t border-white/[0.07] divide-y divide-white/[0.07]">
            {archive.map((project, idx) => {
              const cleanTitle = project.title.replace(/\s*\(Live\)\s*/i, '');
              return (
                <div
                  key={project.id}
                  className="group py-5 grid grid-cols-1 md:grid-cols-12 gap-3 md:items-center hover:bg-white/[0.02] -mx-4 px-4 rounded-xl transition-colors"
                >
                  <div className="md:col-span-5 flex items-baseline gap-4">
                    <span className="font-mono text-xs text-zinc-600 shrink-0">
                      0{FEATURED_COUNT + idx + 1}
                    </span>
                    <Link
                      to={`/projects/${project.id}`}
                      className="font-display text-[17px] font-medium text-zinc-100 group-hover:text-sky-100 transition-colors"
                    >
                      {cleanTitle}
                    </Link>
                    {project.client !== 'Personal Project' && project.client !== 'Personal/Experimental' && (
                      <span className="font-mono text-[10px] uppercase tracking-wider px-2 py-0.5 rounded-full border border-sky-200/20 text-sky-200/80 bg-sky-300/[0.05] shrink-0">
                        Client
                      </span>
                    )}
                  </div>

                  <div className="md:col-span-4 flex flex-wrap gap-1.5">
                    {project.tech.slice(0, 4).map((t, i) => (
                      <span key={t} className="font-mono text-[11px] text-zinc-500">
                        {t}
                        {i < Math.min(project.tech.length, 4) - 1 ? ' ·' : ''}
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
                        className="inline-flex items-center gap-1 text-zinc-200 hover:text-sky-200 transition-colors"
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
                        aria-label={`${cleanTitle} GitHub`}
                        className="text-zinc-400 hover:text-white transition-colors"
                      >
                        <FiGithub className="w-4 h-4" />
                      </a>
                    )}
                  </div>
                </div>
              );
            })}
          </div>
        </div>
      </div>
    </section>
  );
};

export default Projects;
