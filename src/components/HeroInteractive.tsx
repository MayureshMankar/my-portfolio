import React, { useState, useEffect, useRef } from 'react';
import { FiRotateCcw } from 'react-icons/fi';

interface BriefingLine {
  label?: string;
  text: string;
  tone?: 'muted' | 'primary' | 'accent' | 'status';
  pauseAfter?: number;
}

const BRIEFING_LINES: BriefingLine[] = [
  { text: '> Initializing profile briefing...', tone: 'muted', pauseAfter: 450 },
  { label: 'SUBJECT', text: 'Mayuresh Mankar', tone: 'primary', pauseAfter: 240 },
  { label: 'BASE', text: 'Mumbai, India · B.Sc. CS (2026)', tone: 'primary', pauseAfter: 260 },
  {
    label: 'PROFILE',
    text: 'Full-stack engineer building AI systems, SaaS platforms, and fast web products — from API architecture to minimal UI.',
    tone: 'primary',
    pauseAfter: 380,
  },
  {
    label: 'SYSTEMS',
    text: 'AI Coding Assistant · AI Lead Finder · NotesHub',
    tone: 'accent',
    pauseAfter: 300,
  },
  {
    label: 'CLIENT WORK',
    text: 'Shreedevi Engineers · Softberry Cosmetics',
    tone: 'primary',
    pauseAfter: 320,
  },
  { label: 'STATUS', text: 'Available for SWE & Full-Stack roles.', tone: 'status', pauseAfter: 0 },
];

const HeroInteractive: React.FC = () => {
  const [runId, setRunId] = useState(0);
  const [lineIdx, setLineIdx] = useState(0);
  const [charIdx, setCharIdx] = useState(0);
  const [done, setDone] = useState(false);
  const [tilt, setTilt] = useState({ rx: 0, ry: 0 });
  const wrapRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    setLineIdx(0);
    setCharIdx(0);
    setDone(false);
  }, [runId]);

  useEffect(() => {
    if (done) return;
    const current = BRIEFING_LINES[lineIdx];
    if (!current) {
      setDone(true);
      return;
    }

    if (charIdx < current.text.length) {
      const ch = current.text[charIdx];
      const delay = current.tone === 'muted' ? 16 : ch === '.' || ch === '·' ? 65 : 22;
      const timer = setTimeout(() => setCharIdx((c) => c + 1), delay);
      return () => clearTimeout(timer);
    }

    const timer = setTimeout(() => {
      if (lineIdx + 1 >= BRIEFING_LINES.length) {
        setDone(true);
      } else {
        setLineIdx((l) => l + 1);
        setCharIdx(0);
      }
    }, current.pauseAfter ?? 250);

    return () => clearTimeout(timer);
  }, [lineIdx, charIdx, done, runId]);

  const handleMouseMove = (e: React.MouseEvent<HTMLDivElement>) => {
    const el = wrapRef.current;
    if (!el) return;
    const rect = el.getBoundingClientRect();
    const px = (e.clientX - rect.left) / rect.width - 0.5;
    const py = (e.clientY - rect.top) / rect.height - 0.5;
    setTilt({ rx: -py * 7, ry: px * 9 });
  };

  const handleMouseLeave = () => setTilt({ rx: 0, ry: 0 });

  const renderToneClass = (tone?: BriefingLine['tone']) => {
    switch (tone) {
      case 'muted':
        return 'text-zinc-500';
      case 'accent':
        return 'text-sky-200';
      case 'status':
        return 'text-emerald-300';
      default:
        return 'text-zinc-200';
    }
  };

  return (
    <div
      ref={wrapRef}
      onMouseMove={handleMouseMove}
      onMouseLeave={handleMouseLeave}
      className="relative w-full max-w-[470px] lg:max-w-[520px] aspect-square flex items-center justify-center select-none"
      style={{ perspective: '1100px' }}
    >
      {/* Subtle rotating HUD orbital rings */}
      <div className="absolute w-[95%] h-[95%] rounded-full border border-white/[0.045] pointer-events-none" />
      <div className="absolute w-[78%] h-[78%] rounded-full border border-sky-200/[0.1] animate-[spin_40s_linear_infinite] pointer-events-none">
        <span className="absolute -top-1 left-1/2 -translate-x-1/2 w-2 h-2 rounded-full bg-sky-300 shadow-[0_0_12px_rgba(125,211,252,0.9)]" />
      </div>
      <div className="absolute w-[60%] h-[60%] rounded-full border border-dashed border-sky-200/[0.08] animate-[spin_30s_linear_infinite_reverse] pointer-events-none" />

      {/* Soft ice-blue core ambient glow */}
      <div
        className="absolute w-80 h-80 rounded-full pointer-events-none blur-3xl opacity-35"
        style={{
          background:
            'radial-gradient(circle, rgba(125,211,252,0.36), rgba(14,116,144,0.08) 60%, transparent 80%)',
        }}
      />

      {/* Interactive dark-glass briefing console */}
      <div
        className="relative z-10 w-[92%] rounded-2xl border border-white/[0.11] bg-[#06090e]/88 backdrop-blur-xl shadow-[0_24px_80px_rgba(0,0,0,0.8),0_0_40px_rgba(56,189,248,0.08)] overflow-hidden transition-transform duration-200 ease-out"
        style={{
          transform: `rotateX(${tilt.rx}deg) rotateY(${tilt.ry}deg)`,
          transformStyle: 'preserve-3d',
        }}
      >
        {/* Subtle top scanner accent line */}
        <div className="h-[1px] w-full bg-gradient-to-r from-transparent via-sky-300/50 to-transparent" />

        {/* Header bar */}
        <div className="flex items-center justify-between px-4 py-2.5 border-b border-white/[0.07] bg-white/[0.02]">
          <div className="flex items-center gap-2">
            <span className="relative flex h-2 w-2">
              <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-sky-300 opacity-60" />
              <span className="relative inline-flex rounded-full h-2 w-2 bg-sky-300" />
            </span>
            <span className="font-mono text-[10.5px] tracking-[0.16em] uppercase text-sky-200/90">
              System // Briefing
            </span>
          </div>

          <button
            type="button"
            onClick={() => setRunId((r) => r + 1)}
            aria-label="Replay briefing"
            className="inline-flex items-center gap-1 font-mono text-[10px] text-zinc-500 hover:text-zinc-200 transition-colors"
          >
            <FiRotateCcw className="w-3 h-3" />
            Replay
          </button>
        </div>

        {/* Typewriter dossier body */}
        <div className="p-5 font-mono text-[11.5px] leading-[1.68] min-h-[268px] space-y-2.5">
          {BRIEFING_LINES.slice(0, lineIdx + 1).map((line, i) => {
            const isCurrent = i === lineIdx && !done;
            const visibleText = i < lineIdx ? line.text : line.text.slice(0, charIdx);

            return (
              <div key={`${runId}-${i}`} className={line.label ? 'grid grid-cols-12 gap-2 items-start' : ''}>
                {line.label && (
                  <span className="col-span-3 text-[9.5px] tracking-wider text-zinc-500 pt-[2px]">
                    {line.label}
                  </span>
                )}
                <span
                  className={`${line.label ? 'col-span-9' : 'block'} ${renderToneClass(line.tone)} break-words`}
                >
                  {visibleText}
                  {isCurrent && (
                    <span className="inline-block w-[6px] h-[13px] ml-0.5 align-middle bg-sky-300 animate-pulse" />
                  )}
                </span>
              </div>
            );
          })}
          {done && (
            <div className="pt-1 text-sky-300/80">
              <span className="inline-block w-[6px] h-[13px] align-middle bg-sky-300/80 animate-pulse" />
            </div>
          )}
        </div>

        {/* Footer status bar */}
        <div className="px-4 py-2 border-t border-white/[0.06] bg-white/[0.015] flex items-center justify-between font-mono text-[10px]">
          <span className={done ? 'text-emerald-300/90' : 'text-sky-300/90'}>
            {done ? 'BRIEFING COMPLETE' : 'TRANSMITTING...'}
          </span>
          <span className="text-zinc-500">v2.0 · LIVE</span>
        </div>
      </div>
    </div>
  );
};

export default HeroInteractive;
