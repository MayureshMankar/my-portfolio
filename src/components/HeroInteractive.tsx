import React, { useState, useRef } from 'react';

type TabKey = 'router' | 'stack' | 'profile';

const TABS: Array<{ key: TabKey; label: string }> = [
  { key: 'router', label: 'router.ts' },
  { key: 'stack', label: 'stack.json' },
  { key: 'profile', label: 'mayuresh.md' },
];

const HeroInteractive: React.FC = () => {
  const [activeTab, setActiveTab] = useState<TabKey>('router');
  const [tilt, setTilt] = useState({ rx: 0, ry: 0 });
  const wrapRef = useRef<HTMLDivElement>(null);

  const handleMouseMove = (e: React.MouseEvent<HTMLDivElement>) => {
    const el = wrapRef.current;
    if (!el) return;
    const rect = el.getBoundingClientRect();
    const px = (e.clientX - rect.left) / rect.width - 0.5;
    const py = (e.clientY - rect.top) / rect.height - 0.5;
    setTilt({ rx: -py * 8, ry: px * 10 });
  };

  const handleMouseLeave = () => {
    setTilt({ rx: 0, ry: 0 });
  };

  return (
    <div
      ref={wrapRef}
      onMouseMove={handleMouseMove}
      onMouseLeave={handleMouseLeave}
      className="relative w-full max-w-[460px] lg:max-w-[500px] aspect-square flex items-center justify-center select-none"
      style={{ perspective: '1100px' }}
    >
      {/* Ambient orbital hairline rings */}
      <div className="absolute w-[92%] h-[92%] rounded-full border border-white/[0.05] pointer-events-none" />
      <div className="absolute w-[74%] h-[74%] rounded-full border border-sky-200/[0.1] animate-[spin_36s_linear_infinite] pointer-events-none">
        <span className="absolute -top-1 left-1/2 -translate-x-1/2 w-2 h-2 rounded-full bg-sky-300 shadow-[0_0_12px_rgba(125,211,252,0.9)]" />
      </div>
      <div className="absolute w-[56%] h-[56%] rounded-full border border-dashed border-white/[0.07] animate-[spin_28s_linear_infinite_reverse] pointer-events-none" />

      {/* Soft ice-blue core glow */}
      <div
        className="absolute w-72 h-72 rounded-full pointer-events-none blur-3xl opacity-40"
        style={{
          background: 'radial-gradient(circle, rgba(125,211,252,0.35), rgba(14,116,144,0.08) 60%, transparent 80%)',
        }}
      />

      {/* Interactive 3D-tilting glass console */}
      <div
        className="relative z-10 w-[88%] rounded-2xl border border-white/[0.11] bg-[#070a0f]/85 backdrop-blur-xl shadow-[0_24px_80px_rgba(0,0,0,0.75),0_0_40px_rgba(56,189,248,0.08)] overflow-hidden transition-transform duration-200 ease-out"
        style={{
          transform: `rotateX(${tilt.rx}deg) rotateY(${tilt.ry}deg)`,
          transformStyle: 'preserve-3d',
        }}
      >
        {/* Window top bar + interactive file tabs */}
        <div className="flex items-center justify-between px-3.5 py-2.5 border-b border-white/[0.07] bg-white/[0.02]">
          <div className="flex items-center gap-1.5">
            <span className="w-2 h-2 rounded-full bg-white/15" />
            <span className="w-2 h-2 rounded-full bg-white/15" />
            <span className="w-2 h-2 rounded-full bg-white/15" />
          </div>

          <div className="flex items-center gap-1">
            {TABS.map((tab) => (
              <button
                key={tab.key}
                type="button"
                onClick={() => setActiveTab(tab.key)}
                className={`font-mono text-[10.5px] px-2 py-0.5 rounded-md transition-colors ${
                  activeTab === tab.key
                    ? 'bg-sky-300/15 text-sky-200 border border-sky-200/25'
                    : 'text-zinc-500 hover:text-zinc-300 border border-transparent'
                }`}
              >
                {tab.label}
              </button>
            ))}
          </div>
        </div>

        {/* Dynamic body */}
        <div className="p-5 font-mono text-[12px] leading-6 min-h-[218px]">
          {activeTab === 'router' && (
            <div className="space-y-1">
              <p className="text-zinc-500">{'// virtual model failover'}</p>
              <p>
                <span className="text-sky-300">const</span>{' '}
                <span className="text-zinc-100">route</span>{' '}
                <span className="text-zinc-500">=</span>{' '}
                <span className="text-sky-300">await</span>{' '}
                <span className="text-zinc-200">llmRouter</span>
                <span className="text-zinc-500">({'{'}</span>
              </p>
              <p className="pl-4">
                <span className="text-zinc-400">model:</span>{' '}
                <span className="text-emerald-300">&apos;auto&apos;</span>
                <span className="text-zinc-500">,</span>
              </p>
              <p className="pl-4">
                <span className="text-zinc-400">tier1:</span>{' '}
                <span className="text-zinc-200">[&apos;gemini-3-flash&apos;]</span>
                <span className="text-zinc-500">,</span>
              </p>
              <p className="pl-4">
                <span className="text-zinc-400">fallback:</span>{' '}
                <span className="text-zinc-200">&apos;openrouter:free&apos;</span>
                <span className="text-zinc-500">,</span>
              </p>
              <p className="pl-4">
                <span className="text-zinc-400">db:</span>{' '}
                <span className="text-zinc-200">&apos;neon-postgres&apos;</span>
              </p>
              <p className="text-zinc-500">{'})'}</p>

              <div className="mt-4 pt-3 border-t border-white/[0.06] flex items-center justify-between text-[10.5px]">
                <span className="inline-flex items-center gap-1.5 text-emerald-300">
                  <span className="w-1.5 h-1.5 rounded-full bg-emerald-400 animate-pulse" />
                  200 OK · persisted
                </span>
                <span className="text-zinc-400">~2.0s avg</span>
              </div>
            </div>
          )}

          {activeTab === 'stack' && (
            <div className="space-y-1">
              <p className="text-zinc-500">{'{'}</p>
              <p className="pl-4">
                <span className="text-sky-200">&quot;frontend&quot;</span>
                <span className="text-zinc-500">:</span>{' '}
                <span className="text-zinc-300">[&quot;React&quot;, &quot;Next.js&quot;, &quot;TS&quot;]</span>
                <span className="text-zinc-500">,</span>
              </p>
              <p className="pl-4">
                <span className="text-sky-200">&quot;backend&quot;</span>
                <span className="text-zinc-500">:</span>{' '}
                <span className="text-zinc-300">[&quot;FastAPI&quot;, &quot;Flask&quot;, &quot;Node&quot;]</span>
                <span className="text-zinc-500">,</span>
              </p>
              <p className="pl-4">
                <span className="text-sky-200">&quot;data&quot;</span>
                <span className="text-zinc-500">:</span>{' '}
                <span className="text-zinc-300">[&quot;Neon&quot;, &quot;MySQL&quot;, &quot;Mongo&quot;]</span>
                <span className="text-zinc-500">,</span>
              </p>
              <p className="pl-4">
                <span className="text-sky-200">&quot;infra&quot;</span>
                <span className="text-zinc-500">:</span>{' '}
                <span className="text-zinc-300">[&quot;Docker&quot;, &quot;Vercel&quot;, &quot;Render&quot;]</span>
              </p>
              <p className="text-zinc-500">{'}'}</p>
              <div className="mt-4 pt-3 border-t border-white/[0.06] flex items-center justify-between text-[10.5px]">
                <span className="text-zinc-400">Shipped apps</span>
                <span className="text-sky-200">5 live in prod</span>
              </div>
            </div>
          )}

          {activeTab === 'profile' && (
            <div className="space-y-1.5">
              <p className="text-white font-semibold"># Mayuresh Mankar</p>
              <p className="text-zinc-400 text-[11.5px] leading-relaxed">
                Full-stack &amp; AI systems developer based in Mumbai. Focused on clean architecture,
                reliable APIs, and calm user interfaces.
              </p>
              <div className="pt-2 space-y-1 text-[11px]">
                <p>
                  <span className="text-zinc-500">degree:</span>{' '}
                  <span className="text-zinc-200">B.Sc. CS, Mumbai Univ.</span>
                </p>
                <p>
                  <span className="text-zinc-500">grad:</span>{' '}
                  <span className="text-zinc-200">2026</span>
                </p>
                <p>
                  <span className="text-zinc-500">status:</span>{' '}
                  <span className="text-emerald-300">Open to SWE roles</span>
                </p>
              </div>
            </div>
          )}
        </div>
      </div>

      {/* Subtle floating edge badges */}
      <div className="hidden sm:flex items-center gap-1.5 absolute top-8 left-4 font-mono text-[10px] px-2.5 py-1 rounded-full border border-white/[0.09] bg-[#070a0f]/90 text-zinc-300 backdrop-blur-md">
        <span className="w-1.5 h-1.5 rounded-full bg-sky-300" />
        FastAPI · Next.js
      </div>
      <div className="hidden sm:flex items-center gap-1.5 absolute bottom-9 right-3 font-mono text-[10px] px-2.5 py-1 rounded-full border border-white/[0.09] bg-[#070a0f]/90 text-zinc-300 backdrop-blur-md">
        <span className="w-1.5 h-1.5 rounded-full bg-emerald-400" />
        Neon · Docker
      </div>
    </div>
  );
};

export default HeroInteractive;
