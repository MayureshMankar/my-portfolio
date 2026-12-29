import React from 'react';

interface ProjectVisualProps {
  projectId: string;
}

const NexterexVisual: React.FC = () => (
  <div className="relative w-full h-full flex flex-col justify-between p-3 overflow-hidden select-none">
    <div
      className="absolute inset-0 pointer-events-none opacity-65 group-hover:opacity-100 transition-opacity duration-500"
      style={{
        background:
          'radial-gradient(circle at 50% 42%, rgba(125, 211, 252, 0.14), transparent 65%)',
      }}
    />

    <div className="relative z-10 flex items-center justify-between font-mono text-[8.5px] text-zinc-500">
      <span>PIPELINE</span>
      <span className="inline-flex items-center gap-1 text-emerald-300">
        <span className="w-1.5 h-1.5 rounded-full bg-emerald-400 animate-pulse" />
        LIVE
      </span>
    </div>

    <div className="relative z-10 space-y-1.5 my-auto">
      {[
        { label: 'DISCOVER', state: 'active' },
        { label: 'MX CHECK', state: 'active' },
        { label: 'AI PITCH', state: 'active' },
        { label: 'DISPATCH', state: 'standby' },
      ].map((step, idx) => (
        <div
          key={step.label}
          style={{ transitionDelay: `${idx * 35}ms` }}
          className="flex items-center justify-between rounded-md border border-white/[0.08] bg-white/[0.025] px-2 py-1 transition-transform duration-300 group-hover:translate-x-0.5"
        >
          <span className="font-mono text-[8px] tracking-wider text-zinc-300">{step.label}</span>
          <span
            className={`w-1.5 h-1.5 rounded-full ${
              step.state === 'active'
                ? 'bg-sky-300 shadow-[0_0_6px_rgba(125,211,252,0.85)]'
                : 'bg-emerald-400/90'
            }`}
          />
        </div>
      ))}
    </div>

    <div className="relative z-10 font-mono text-[8px] text-zinc-500 text-center tracking-wider">
      GEMINI · RLS · STRIPE
    </div>
  </div>
);

const LeadFinderVisual: React.FC = () => (
  <div className="relative w-full h-full flex flex-col justify-center gap-2 p-3 overflow-hidden select-none">
    {/* Subtle concentric radar sweep */}
    <div className="absolute -right-8 -top-8 w-36 h-36 rounded-full border border-sky-200/[0.08] pointer-events-none" />
    <div className="absolute -right-3 -top-3 w-24 h-24 rounded-full border border-sky-200/[0.12] pointer-events-none" />
    <div
      className="absolute inset-0 pointer-events-none opacity-60 group-hover:opacity-100 transition-opacity duration-500"
      style={{
        background:
          'radial-gradient(circle at 80% 20%, rgba(125, 211, 252, 0.14), transparent 55%)',
      }}
    />

    {[
      { score: '94', w: '88%', dot: 'bg-sky-300 shadow-[0_0_8px_rgba(125,211,252,0.8)]' },
      { score: '88', w: '72%', dot: 'bg-sky-200/70' },
      { score: '81', w: '56%', dot: 'bg-zinc-400/60' },
    ].map((row, idx) => (
      <div
        key={row.score}
        style={{ transitionDelay: `${idx * 40}ms` }}
        className="relative z-10 flex items-center gap-2 rounded-lg border border-white/[0.08] bg-white/[0.025] px-2.5 py-2 transition-transform duration-300 group-hover:translate-x-0.5"
      >
        <span className={`w-1.5 h-1.5 rounded-full shrink-0 ${row.dot}`} />
        <div className="flex-1 h-1.5 rounded-full bg-white/[0.06] overflow-hidden">
          <div
            className="h-full rounded-full bg-gradient-to-r from-sky-300/70 to-white/60 transition-all duration-500"
            style={{ width: row.w }}
          />
        </div>
        <span className="font-mono text-[9.5px] text-sky-200/90 shrink-0">{row.score}</span>
      </div>
    ))}

    <div className="relative z-10 mt-1 flex items-center justify-between px-0.5 font-mono text-[9px] text-zinc-500">
      <span>MATCH SCORE</span>
      <span className="text-sky-300/80">LIVE</span>
    </div>
  </div>
);

const AIAssistantVisual: React.FC = () => (
  <div className="relative w-full h-full flex items-center justify-center overflow-hidden select-none">
    <div
      className="absolute inset-0 pointer-events-none opacity-65 group-hover:opacity-100 transition-opacity duration-500"
      style={{
        background:
          'radial-gradient(circle at 50% 48%, rgba(125, 211, 252, 0.14), transparent 62%)',
      }}
    />

    <svg
      viewBox="0 0 140 160"
      className="w-full h-full"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      aria-hidden="true"
    >
      {/* Animated signal lines from Auto hub to providers */}
      <path
        d="M70 50 L36 112"
        stroke="rgba(125,211,252,0.55)"
        strokeWidth="1.1"
        strokeDasharray="3 4"
        className="animate-route-dash"
      />
      <path
        d="M70 50 L104 112"
        stroke="rgba(255,255,255,0.16)"
        strokeWidth="1"
        strokeDasharray="3 4"
        className="animate-route-dash-slow"
      />

      {/* Orbital ring behind Auto hub */}
      <circle cx="70" cy="48" r="24" stroke="rgba(125,211,252,0.18)" strokeWidth="0.9" />
      <circle cx="70" cy="48" r="16" fill="rgba(125,211,252,0.08)" stroke="rgba(186,230,253,0.45)" strokeWidth="1" />

      {/* Center Auto node */}
      <text
        x="70"
        y="51"
        textAnchor="middle"
        fill="#f4f4f5"
        fontSize="8.5"
        fontFamily="JetBrains Mono, monospace"
        fontWeight="500"
      >
        AUTO
      </text>

      {/* Active Gemini node */}
      <rect
        x="12"
        y="112"
        width="48"
        height="22"
        rx="6"
        fill="rgba(125,211,252,0.08)"
        stroke="rgba(125,211,252,0.4)"
        strokeWidth="0.9"
      />
      <circle cx="21" cy="123" r="2.2" fill="#7dd3fc" />
      <text
        x="40"
        y="126"
        textAnchor="middle"
        fill="#e0f2fe"
        fontSize="7"
        fontFamily="JetBrains Mono, monospace"
      >
        Gemini
      </text>

      {/* Standby OpenRouter node */}
      <rect
        x="80"
        y="112"
        width="48"
        height="22"
        rx="6"
        fill="rgba(255,255,255,0.03)"
        stroke="rgba(255,255,255,0.14)"
        strokeWidth="0.9"
      />
      <circle cx="89" cy="123" r="2" fill="rgba(161,161,170,0.6)" />
      <text
        x="108"
        y="126"
        textAnchor="middle"
        fill="#a1a1aa"
        fontSize="6.5"
        fontFamily="JetBrains Mono, monospace"
      >
        Router
      </text>

      {/* Subtle latency readout */}
      <text
        x="70"
        y="150"
        textAnchor="middle"
        fill="rgba(161,161,170,0.65)"
        fontSize="6.5"
        fontFamily="JetBrains Mono, monospace"
        letterSpacing="1"
      >
        FAILOVER · 2.0S
      </text>
    </svg>
  </div>
);

const NotesHubVisual: React.FC = () => (
  <div className="relative w-full h-full flex items-center justify-center overflow-hidden select-none">
    <div
      className="absolute inset-0 pointer-events-none opacity-60 group-hover:opacity-100 transition-opacity duration-500"
      style={{
        background:
          'radial-gradient(circle at 50% 55%, rgba(125, 211, 252, 0.12), transparent 62%)',
      }}
    />

    <div className="relative w-[84px] h-[106px]">
      {/* Back sheet */}
      <div className="absolute inset-0 rounded-lg border border-white/[0.08] bg-white/[0.02] -rotate-6 -translate-x-2.5 translate-y-1 transition-transform duration-500 ease-out group-hover:-rotate-12 group-hover:-translate-x-4" />
      {/* Middle sheet */}
      <div className="absolute inset-0 rounded-lg border border-white/[0.11] bg-white/[0.03] rotate-3 translate-x-2 -translate-y-0.5 transition-transform duration-500 ease-out group-hover:rotate-6 group-hover:translate-x-3.5" />
      {/* Front active sheet */}
      <div className="absolute inset-0 rounded-lg border border-sky-200/25 bg-[#080b10] p-2.5 flex flex-col justify-between shadow-[0_8px_24px_rgba(0,0,0,0.7)]">
        <div className="flex items-center justify-between">
          <span className="font-mono text-[7px] tracking-wider text-sky-200/80">PDF</span>
          <span className="w-1.5 h-1.5 rounded-full bg-sky-300/90 shadow-[0_0_6px_rgba(125,211,252,0.8)]" />
        </div>
        <div className="space-y-1.5">
          <div className="h-1 w-full rounded-full bg-white/25" />
          <div className="h-1 w-4/5 rounded-full bg-white/15" />
          <div className="h-1 w-full rounded-full bg-white/10" />
          <div className="h-1 w-3/5 rounded-full bg-sky-300/30" />
        </div>
        <div className="flex items-center justify-between border-t border-white/[0.08] pt-1.5">
          <div className="h-1 w-7 rounded-full bg-white/15" />
          <svg
            viewBox="0 0 12 12"
            className="w-2.5 h-2.5 text-sky-200/75"
            fill="none"
            stroke="currentColor"
            strokeWidth="1.2"
            aria-hidden="true"
          >
            <rect x="2.5" y="5.5" width="7" height="5" rx="1" />
            <path d="M4 5.5V4a2 2 0 1 1 4 0v1.5" />
          </svg>
        </div>
      </div>
    </div>

    <span className="absolute bottom-2.5 font-mono text-[9px] tracking-wider text-zinc-500">
      ENCRYPTED · PWA
    </span>
  </div>
);

const ProjectVisual: React.FC<ProjectVisualProps> = ({ projectId }) => {
  if (projectId === 'nexterex') return <NexterexVisual />;
  if (projectId === 'ai-lead-finder') return <LeadFinderVisual />;
  if (projectId === 'ai-assistant') return <AIAssistantVisual />;
  if (projectId === 'noteshub') return <NotesHubVisual />;
  return null;
};

export default ProjectVisual;
