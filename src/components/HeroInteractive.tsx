import React from 'react';
import { Link } from 'react-router-dom';

const HeroInteractive: React.FC = () => {
  return (
    <div className="relative w-full max-w-[460px] lg:max-w-[520px] aspect-square flex items-center justify-center select-none">
      {/* Soft atmospheric ice-blue glow matching the featured cards */}
      <div
        className="absolute inset-8 rounded-full pointer-events-none blur-3xl opacity-45"
        style={{
          background:
            'radial-gradient(circle at 50% 50%, rgba(125,211,252,0.28), rgba(14,116,144,0.08) 55%, transparent 78%)',
        }}
      />

      {/* Precision SVG Orbital Architecture Diagram (zero box, matches Featured Work cards) */}
      <svg
        viewBox="0 0 420 420"
        className="relative z-10 w-full h-full overflow-visible"
        fill="none"
        xmlns="http://www.w3.org/2000/svg"
        aria-label="Interactive architecture graph of Mayuresh Mankar's flagship systems"
      >
        <defs>
          <radialGradient id="coreGlow" cx="50%" cy="50%" r="50%">
            <stop offset="0%" stopColor="rgba(186,230,253,0.34)" />
            <stop offset="55%" stopColor="rgba(125,211,252,0.08)" />
            <stop offset="100%" stopColor="rgba(125,211,252,0)" />
          </radialGradient>
        </defs>

        {/* Subtle axis crosshairs */}
        <line x1="210" y1="28" x2="210" y2="392" stroke="rgba(255,255,255,0.04)" strokeWidth="1" />
        <line x1="28" y1="210" x2="392" y2="210" stroke="rgba(255,255,255,0.04)" strokeWidth="1" />

        {/* Concentric hairline orbital rings */}
        <circle cx="210" cy="210" r="168" stroke="rgba(255,255,255,0.05)" strokeWidth="1" />
        <circle
          cx="210"
          cy="210"
          r="128"
          stroke="rgba(125,211,252,0.14)"
          strokeWidth="1"
          strokeDasharray="3 7"
          className="origin-[210px_210px] animate-[spin_60s_linear_infinite]"
        />
        <circle
          cx="210"
          cy="210"
          r="84"
          stroke="rgba(255,255,255,0.09)"
          strokeWidth="1"
          strokeDasharray="2 5"
          className="origin-[210px_210px] animate-[spin_42s_linear_infinite_reverse]"
        />

        {/* Subtle floating micro-particles */}
        {[
          { cx: 92, cy: 132, r: 1.4, o: 0.45 },
          { cx: 334, cy: 122, r: 1.2, o: 0.35 },
          { cx: 356, cy: 256, r: 1.5, o: 0.5 },
          { cx: 118, cy: 326, r: 1.2, o: 0.4 },
          { cx: 258, cy: 76, r: 1.3, o: 0.45 },
          { cx: 166, cy: 352, r: 1.1, o: 0.3 },
          { cx: 302, cy: 344, r: 1.3, o: 0.4 },
        ].map((dot, idx) => (
          <circle
            key={idx}
            cx={dot.cx}
            cy={dot.cy}
            r={dot.r}
            fill="#bae6fd"
            opacity={dot.o}
          />
        ))}

        {/* Flowing dashed signal links from Core to each flagship system */}
        <path
          d="M210 210 L210 86"
          stroke="rgba(125,211,252,0.48)"
          strokeWidth="1.2"
          strokeDasharray="4 5"
          className="animate-route-dash"
        />
        <path
          d="M210 210 L102 288"
          stroke="rgba(125,211,252,0.34)"
          strokeWidth="1.1"
          strokeDasharray="4 5"
          className="animate-route-dash-slow"
        />
        <path
          d="M210 210 L318 288"
          stroke="rgba(125,211,252,0.34)"
          strokeWidth="1.1"
          strokeDasharray="4 5"
          className="animate-route-dash-slow"
        />

        {/* Core Halo + Central Node */}
        <circle cx="210" cy="210" r="68" fill="url(#coreGlow)" />
        <circle
          cx="210"
          cy="210"
          r="42"
          fill="#05080d"
          stroke="rgba(186,230,253,0.42)"
          strokeWidth="1.2"
        />
        <circle
          cx="210"
          cy="210"
          r="33"
          fill="rgba(125,211,252,0.06)"
          stroke="rgba(255,255,255,0.12)"
          strokeWidth="0.8"
        />
        <text
          x="210"
          y="209"
          textAnchor="middle"
          fill="#f4f4f5"
          fontSize="14"
          fontFamily="Space Grotesk, sans-serif"
          fontWeight="600"
          letterSpacing="1.5"
        >
          MM
        </text>
        <text
          x="210"
          y="223"
          textAnchor="middle"
          fill="rgba(125,211,252,0.85)"
          fontSize="6.5"
          fontFamily="JetBrains Mono, monospace"
          letterSpacing="1.6"
        >
          CORE
        </text>

        {/* Orbit Node 1 — AI Coding Assistant (top) */}
        <Link to="/projects/ai-assistant" className="group cursor-pointer">
          <rect
            x="140"
            y="50"
            width="140"
            height="42"
            rx="12"
            fill="#070b11"
            stroke="rgba(125,211,252,0.34)"
            strokeWidth="1"
            className="transition-colors duration-300 group-hover:stroke-sky-200"
          />
          <circle cx="157" cy="71" r="3" fill="#7dd3fc" />
          <text
            x="169"
            y="68"
            fill="#f4f4f5"
            fontSize="9.5"
            fontFamily="Space Grotesk, sans-serif"
            fontWeight="600"
          >
            AI Assistant
          </text>
          <text
            x="169"
            y="81"
            fill="rgba(161,161,170,0.8)"
            fontSize="7"
            fontFamily="JetBrains Mono, monospace"
            letterSpacing="0.8"
          >
            AUTO · 2.0S LIVE
          </text>
        </Link>

        {/* Orbit Node 2 — AI Lead Finder (bottom-left) */}
        <Link to="/projects/ai-lead-finder" className="group cursor-pointer">
          <rect
            x="24"
            y="272"
            width="142"
            height="42"
            rx="12"
            fill="#070b11"
            stroke="rgba(255,255,255,0.14)"
            strokeWidth="1"
            className="transition-colors duration-300 group-hover:stroke-sky-200"
          />
          <circle cx="41" cy="293" r="3" fill="#bae6fd" opacity="0.85" />
          <text
            x="53"
            y="290"
            fill="#f4f4f5"
            fontSize="9.5"
            fontFamily="Space Grotesk, sans-serif"
            fontWeight="600"
          >
            AI Lead Finder
          </text>
          <text
            x="53"
            y="303"
            fill="rgba(161,161,170,0.8)"
            fontSize="7"
            fontFamily="JetBrains Mono, monospace"
            letterSpacing="0.8"
          >
            SAAS · 26 ROUTES
          </text>
        </Link>

        {/* Orbit Node 3 — NotesHub (bottom-right) */}
        <Link to="/projects/noteshub" className="group cursor-pointer">
          <rect
            x="254"
            y="272"
            width="142"
            height="42"
            rx="12"
            fill="#070b11"
            stroke="rgba(255,255,255,0.14)"
            strokeWidth="1"
            className="transition-colors duration-300 group-hover:stroke-sky-200"
          />
          <circle cx="271" cy="293" r="3" fill="#bae6fd" opacity="0.85" />
          <text
            x="283"
            y="290"
            fill="#f4f4f5"
            fontSize="9.5"
            fontFamily="Space Grotesk, sans-serif"
            fontWeight="600"
          >
            NotesHub
          </text>
          <text
            x="283"
            y="303"
            fill="rgba(161,161,170,0.8)"
            fontSize="7"
            fontFamily="JetBrains Mono, monospace"
            letterSpacing="0.8"
          >
            NEXT 15 · PWA
          </text>
        </Link>

        {/* Quiet status caption on outer ring */}
        <text
          x="210"
          y="390"
          textAnchor="middle"
          fill="rgba(161,161,170,0.45)"
          fontSize="7.5"
          fontFamily="JetBrains Mono, monospace"
          letterSpacing="2"
        >
          SELECT A NODE TO INSPECT
        </text>
      </svg>
    </div>
  );
};

export default HeroInteractive;
