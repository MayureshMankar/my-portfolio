import React, { useState, useEffect } from 'react';
import { useParams, Link } from 'react-router-dom';
import { FiArrowLeft, FiArrowUpRight, FiGithub, FiCheck, FiX } from 'react-icons/fi';
import projectData from '../../projectData';

const ProjectDetail: React.FC = () => {
  const { projectId } = useParams<{ projectId: string }>();
  const project = projectData.find((p) => p.id === projectId);
  const [lightboxImg, setLightboxImg] = useState<string | null>(null);

  useEffect(() => {
    window.scrollTo(0, 0);
  }, [projectId]);

  if (!project) {
    return (
      <div className="min-h-screen flex flex-col items-center justify-center bg-[#030508] text-zinc-100 px-6">
        <p className="font-mono text-xs uppercase tracking-widest text-zinc-500 mb-3">404</p>
        <h1 className="font-display text-3xl font-semibold mb-6">Project not found</h1>
        <Link
          to="/"
          className="inline-flex items-center gap-2 text-sm font-medium text-zinc-950 bg-zinc-100 hover:bg-white rounded-lg px-5 py-2.5 transition-colors"
        >
          <FiArrowLeft className="w-4 h-4" />
          Back to portfolio
        </Link>
      </div>
    );
  }

  const cleanTitle = project.title.replace(/\s*\(Live\)\s*/i, '');

  return (
    <article className="min-h-screen bg-[#030508] text-zinc-100 pt-28 pb-24 px-6">
      <div className="max-w-4xl mx-auto">
        <Link
          to="/#projects"
          className="inline-flex items-center gap-2 text-sm text-zinc-400 hover:text-zinc-100 transition-colors mb-10"
        >
          <FiArrowLeft className="w-4 h-4" />
          Back to work
        </Link>

        {/* Header */}
        <header className="mb-12">
          <div className="flex flex-wrap items-center gap-3 mb-4">
            <span className="font-mono text-xs text-zinc-500">{project.timeline}</span>
            <span className="text-zinc-700">·</span>
            <span className="font-mono text-xs text-zinc-500">{project.role}</span>
            {project.demo && (
              <>
                <span className="text-zinc-700">·</span>
                <span className="inline-flex items-center gap-1.5 font-mono text-xs text-emerald-400">
                  <span className="w-1.5 h-1.5 rounded-full bg-emerald-400" />
                  Live
                </span>
              </>
            )}
          </div>

          <h1 className="font-display text-4xl sm:text-5xl font-semibold tracking-tight text-zinc-100 mb-5">
            {cleanTitle}
          </h1>

          <p className="text-lg leading-relaxed text-zinc-400 max-w-3xl mb-8">
            {project.fullDescription}
          </p>

          <div className="flex flex-wrap items-center gap-3">
            {project.demo && (
              <a
                href={project.demo}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 text-sm font-medium text-zinc-950 bg-zinc-100 hover:bg-white rounded-lg px-5 py-2.5 transition-colors"
              >
                Visit Live Site
                <FiArrowUpRight className="w-4 h-4" />
              </a>
            )}
            {project.github && (
              <a
                href={project.github}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 text-sm font-medium text-zinc-200 border border-zinc-700 hover:border-zinc-500 hover:bg-zinc-900 rounded-lg px-5 py-2.5 transition-colors"
              >
                <FiGithub className="w-4 h-4" />
                View Source
              </a>
            )}
          </div>
        </header>

        {/* Primary Preview */}
        {project.image && (
          <div className="mb-14 rounded-2xl border border-zinc-800/80 overflow-hidden bg-[#111113]">
            <img
              src={project.image}
              alt={cleanTitle}
              className="w-full h-auto max-h-[520px] object-cover object-top"
            />
          </div>
        )}

        {/* Metadata Strip */}
        <div className="grid grid-cols-2 sm:grid-cols-4 gap-6 py-6 border-y border-zinc-800/80 mb-14">
          <div>
            <p className="font-mono text-[11px] uppercase tracking-wider text-zinc-500 mb-1">Role</p>
            <p className="text-sm text-zinc-200">{project.role}</p>
          </div>
          <div>
            <p className="font-mono text-[11px] uppercase tracking-wider text-zinc-500 mb-1">Client</p>
            <p className="text-sm text-zinc-200">{project.client}</p>
          </div>
          <div>
            <p className="font-mono text-[11px] uppercase tracking-wider text-zinc-500 mb-1">Timeline</p>
            <p className="text-sm text-zinc-200">{project.timeline}</p>
          </div>
          <div>
            <p className="font-mono text-[11px] uppercase tracking-wider text-zinc-500 mb-1">Team</p>
            <p className="text-sm text-zinc-200">{project.team}</p>
          </div>
        </div>

        {/* Narrative */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-10 mb-14">
          <div>
            <h2 className="font-mono text-xs uppercase tracking-widest text-zinc-500 mb-3">Problem</h2>
            <p className="text-sm leading-7 text-zinc-300">{project.problem}</p>
          </div>
          <div>
            <h2 className="font-mono text-xs uppercase tracking-widest text-zinc-500 mb-3">Solution</h2>
            <p className="text-sm leading-7 text-zinc-300">{project.solution}</p>
          </div>
          <div>
            <h2 className="font-mono text-xs uppercase tracking-widest text-zinc-500 mb-3">Engineering Challenges</h2>
            <p className="text-sm leading-7 text-zinc-300">{project.challenges}</p>
          </div>
          <div>
            <h2 className="font-mono text-xs uppercase tracking-widest text-zinc-500 mb-3">Outcome</h2>
            <p className="text-sm leading-7 text-zinc-300">{project.results}</p>
          </div>
        </div>

        {/* Key Features */}
        {project.features && project.features.length > 0 && (
          <div className="mb-14">
            <h2 className="font-display text-2xl font-semibold tracking-tight text-zinc-100 mb-6">
              Key Features
            </h2>
            <ul className="grid grid-cols-1 md:grid-cols-2 gap-3">
              {project.features.map((feature, idx) => (
                <li
                  key={idx}
                  className="flex items-start gap-3 p-4 rounded-xl border border-zinc-800/80 bg-[#111113] text-sm leading-relaxed text-zinc-300"
                >
                  <FiCheck className="w-4 h-4 text-zinc-400 shrink-0 mt-0.5" />
                  <span>{feature}</span>
                </li>
              ))}
            </ul>
          </div>
        )}

        {/* Tech Stack */}
        {project.tech && project.tech.length > 0 && (
          <div className="mb-14">
            <h2 className="font-display text-2xl font-semibold tracking-tight text-zinc-100 mb-5">
              Technology Stack
            </h2>
            <div className="flex flex-wrap gap-2">
              {project.tech.map((t) => (
                <span
                  key={t}
                  className="font-mono text-xs px-3 py-1.5 rounded-lg border border-zinc-800 bg-[#111113] text-zinc-300"
                >
                  {t}
                </span>
              ))}
            </div>
          </div>
        )}

        {/* Gallery */}
        {project.gallery && project.gallery.length > 1 && (
          <div>
            <h2 className="font-display text-2xl font-semibold tracking-tight text-zinc-100 mb-6">
              Screenshots
            </h2>
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              {project.gallery.map((img, idx) => (
                <button
                  key={idx}
                  type="button"
                  onClick={() => setLightboxImg(img)}
                  className="group rounded-xl overflow-hidden border border-zinc-800/80 bg-[#111113] hover:border-zinc-600 transition-colors"
                >
                  <img
                    src={img}
                    alt={`${cleanTitle} screenshot ${idx + 1}`}
                    loading="lazy"
                    className="w-full h-52 object-cover object-top transition-transform duration-300 group-hover:scale-[1.03]"
                  />
                </button>
              ))}
            </div>
          </div>
        )}
      </div>

      {/* Lightbox */}
      {lightboxImg && (
        <div
          className="fixed inset-0 z-50 bg-black/90 backdrop-blur-sm flex items-center justify-center p-6"
          onClick={() => setLightboxImg(null)}
        >
          <button
            type="button"
            aria-label="Close preview"
            onClick={() => setLightboxImg(null)}
            className="absolute top-6 right-6 p-2 text-zinc-400 hover:text-white border border-zinc-800 rounded-lg transition-colors"
          >
            <FiX className="w-5 h-5" />
          </button>
          <img
            src={lightboxImg}
            alt="Enlarged screenshot"
            className="max-w-full max-h-[85vh] rounded-xl border border-zinc-800"
          />
        </div>
      )}
    </article>
  );
};

export default ProjectDetail;
