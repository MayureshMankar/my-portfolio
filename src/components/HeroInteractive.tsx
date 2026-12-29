import React, { useState, useEffect } from 'react';
import { FiRotateCcw } from 'react-icons/fi';

interface IntroPhrase {
  text: string;
  className: string;
  pauseAfter: number;
}

const INTRO_PHRASES: IntroPhrase[] = [
  {
    text: 'Welcome.',
    className: 'font-mono text-xs uppercase tracking-[0.26em] text-sky-300/80 mb-5',
    pauseAfter: 500,
  },
  {
    text: 'Presenting Mayuresh Mankar —',
    className: 'font-display text-2xl sm:text-[28px] font-semibold tracking-tight leading-snug text-white mb-4',
    pauseAfter: 420,
  },
  {
    text: 'a Computer Science engineer from Mumbai who turns ambitious ideas into resilient, working software.',
    className: 'text-[15.5px] sm:text-base leading-relaxed text-zinc-300/90 mb-4',
    pauseAfter: 450,
  },
  {
    text: 'From self-healing AI routers to full-stack SaaS platforms and live client products — everything here is engineered to ship.',
    className: 'text-[15px] leading-relaxed text-zinc-400 mb-6',
    pauseAfter: 520,
  },
  {
    text: 'Feel free to look around.',
    className: 'font-mono text-xs tracking-wide text-zinc-500',
    pauseAfter: 0,
  },
];

const HeroInteractive: React.FC = () => {
  const [runId, setRunId] = useState(0);
  const [lineIdx, setLineIdx] = useState(0);
  const [charIdx, setCharIdx] = useState(0);
  const [done, setDone] = useState(false);

  useEffect(() => {
    setLineIdx(0);
    setCharIdx(0);
    setDone(false);
  }, [runId]);

  useEffect(() => {
    if (done) return;
    const current = INTRO_PHRASES[lineIdx];
    if (!current) {
      setDone(true);
      return;
    }

    if (charIdx < current.text.length) {
      const ch = current.text[charIdx];
      const delay = ch === '.' || ch === '—' || ch === ',' ? 80 : 28;
      const timer = setTimeout(() => setCharIdx((c) => c + 1), delay);
      return () => clearTimeout(timer);
    }

    const timer = setTimeout(() => {
      if (lineIdx + 1 >= INTRO_PHRASES.length) {
        setDone(true);
      } else {
        setLineIdx((l) => l + 1);
        setCharIdx(0);
      }
    }, current.pauseAfter);

    return () => clearTimeout(timer);
  }, [lineIdx, charIdx, done, runId]);

  return (
    <div className="relative w-full max-w-[460px] lg:max-w-[480px] min-h-[280px] flex flex-col justify-center">
      {/* Delicate open-space atmospheric aura (no box, no border) */}
      <div
        className="absolute -inset-10 rounded-full pointer-events-none blur-3xl opacity-30"
        style={{
          background:
            'radial-gradient(circle at 40% 50%, rgba(125,211,252,0.28), rgba(14,116,144,0.06) 55%, transparent 78%)',
        }}
      />

      {/* Open-space typed introduction */}
      <div className="relative z-10 text-left">
        {INTRO_PHRASES.slice(0, lineIdx + 1).map((phrase, i) => {
          const isCurrent = i === lineIdx && !done;
          const visible = i < lineIdx ? phrase.text : phrase.text.slice(0, charIdx);

          return (
            <p key={`${runId}-${i}`} className={phrase.className}>
              {visible}
              {isCurrent && (
                <span className="inline-block w-[2px] h-[1em] ml-1 align-middle bg-sky-300 animate-pulse" />
              )}
            </p>
          );
        })}

        {done && (
          <div className="mt-5 flex items-center gap-4">
            <button
              type="button"
              onClick={() => setRunId((r) => r + 1)}
              className="inline-flex items-center gap-1.5 font-mono text-[11px] text-zinc-500 hover:text-sky-200 transition-colors"
            >
              <FiRotateCcw className="w-3 h-3" />
              Replay intro
            </button>
          </div>
        )}
      </div>
    </div>
  );
};

export default HeroInteractive;
