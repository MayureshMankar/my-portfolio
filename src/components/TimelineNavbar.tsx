import React, { useState, useEffect } from 'react';
import { Link, useLocation } from 'react-router-dom';
import { FiArrowUpRight, FiMenu, FiX } from 'react-icons/fi';

const NAV_LINKS = [
  { id: 'projects', label: 'Work', href: '#projects' },
  { id: 'about', label: 'About', href: '#about' },
  { id: 'skills', label: 'Stack', href: '#skills' },
  { id: 'contact', label: 'Contact', href: '#contact' },
];

const TimelineNavbar: React.FC = () => {
  const [activeId, setActiveId] = useState<string>('');
  const [scrolled, setScrolled] = useState(false);
  const [menuOpen, setMenuOpen] = useState(false);
  const location = useLocation();
  const isHome = location.pathname === '/';

  useEffect(() => {
    const onScroll = () => {
      setScrolled(window.scrollY > 36);
      if (window.scrollY < 160) setActiveId('');
    };
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  useEffect(() => {
    if (!isHome) {
      setActiveId('projects');
      return;
    }

    const sections = NAV_LINKS.map((l) => document.getElementById(l.id)).filter(
      Boolean
    ) as HTMLElement[];
    if (sections.length === 0) return;

    const observer = new IntersectionObserver(
      (entries) => {
        const visible = entries
          .filter((entry) => entry.isIntersecting)
          .sort((a, b) => b.intersectionRatio - a.intersectionRatio);
        if (visible[0]?.target?.id) {
          setActiveId(visible[0].target.id);
        }
      },
      { rootMargin: '-25% 0px -55% 0px', threshold: [0.1, 0.35, 0.6] }
    );

    sections.forEach((sec) => observer.observe(sec));
    return () => observer.disconnect();
  }, [isHome]);

  const getHref = (hash: string) => (isHome ? hash : `/${hash}`);

  return (
    <header className="fixed top-4 inset-x-0 z-50 px-4 sm:px-6 pointer-events-none">
      <div className="max-w-fit mx-auto pointer-events-auto">
        {/* Floating Glass Pill Dock */}
        <nav
          aria-label="Primary"
          className={`flex items-center gap-2 sm:gap-3 rounded-full border pl-2 pr-2 py-1.5 backdrop-blur-xl transition-all duration-300 ${
            scrolled || menuOpen
              ? 'bg-[#070a10]/90 border-white/[0.12] shadow-[0_14px_40px_rgba(0,0,0,0.7),0_0_24px_rgba(125,211,252,0.08)]'
              : 'bg-[#070a10]/65 border-white/[0.09] shadow-[0_8px_30px_rgba(0,0,0,0.45)]'
          }`}
        >
          {/* Monogram Brand */}
          <Link
            to="/"
            onClick={() => {
              setMenuOpen(false);
              setActiveId('');
              if (isHome) window.scrollTo({ top: 0, behavior: 'smooth' });
            }}
            className="flex items-center gap-2 pr-2 pl-0.5 py-0.5 group"
          >
            <span className="w-7 h-7 rounded-full bg-white/[0.08] border border-white/[0.12] flex items-center justify-center font-mono text-[10px] font-semibold tracking-tight text-white group-hover:border-sky-200/40 group-hover:text-sky-100 transition-colors">
              MM
            </span>
            <span className="hidden sm:inline font-display text-[13px] font-semibold tracking-tight text-zinc-100 group-hover:text-white transition-colors">
              Mayuresh
            </span>
          </Link>

          {/* Subtle Divider */}
          <span className="hidden md:block w-px h-4 bg-white/[0.1]" aria-hidden="true" />

          {/* Desktop Links with Live Active Pill */}
          <div className="hidden md:flex items-center gap-0.5">
            {NAV_LINKS.map((item) => {
              const isActive = activeId === item.id;
              return (
                <a
                  key={item.id}
                  href={getHref(item.href)}
                  onClick={() => setActiveId(item.id)}
                  className={`text-[12.5px] font-medium px-3 py-1.5 rounded-full transition-all duration-200 ${
                    isActive
                      ? 'bg-white/[0.1] text-white shadow-[inset_0_1px_0_rgba(255,255,255,0.12)]'
                      : 'text-zinc-400 hover:text-zinc-100 hover:bg-white/[0.05]'
                  }`}
                >
                  {item.label}
                </a>
              );
            })}
          </div>

          {/* Subtle Divider */}
          <span className="hidden md:block w-px h-4 bg-white/[0.1]" aria-hidden="true" />

          {/* Crisp Resume CTA Pill */}
          <a
            href="/resume.pdf"
            target="_blank"
            rel="noopener noreferrer"
            className="hidden md:inline-flex items-center gap-1 rounded-full bg-white hover:bg-sky-50 text-zinc-950 font-medium text-[12.5px] px-4 py-1.5 transition-all"
          >
            Resume
            <FiArrowUpRight className="w-3.5 h-3.5" />
          </a>

          {/* Mobile Toggle */}
          <button
            type="button"
            aria-label="Toggle menu"
            onClick={() => setMenuOpen((prev) => !prev)}
            className="md:hidden w-8 h-8 rounded-full flex items-center justify-center text-zinc-300 hover:text-white hover:bg-white/[0.08] transition-colors"
          >
            {menuOpen ? <FiX className="w-4 h-4" /> : <FiMenu className="w-4 h-4" />}
          </button>
        </nav>

        {/* Mobile Dropdown Card */}
        {menuOpen && (
          <div className="md:hidden mt-2 rounded-2xl border border-white/[0.1] bg-[#070a10]/95 backdrop-blur-xl p-2 shadow-[0_16px_48px_rgba(0,0,0,0.8)] flex flex-col gap-0.5 min-w-[200px]">
            {NAV_LINKS.map((item) => (
              <a
                key={item.id}
                href={getHref(item.href)}
                onClick={() => {
                  setActiveId(item.id);
                  setMenuOpen(false);
                }}
                className={`px-3.5 py-2 rounded-xl text-sm transition-colors ${
                  activeId === item.id
                    ? 'bg-white/[0.1] text-white'
                    : 'text-zinc-300 hover:text-white hover:bg-white/[0.05]'
                }`}
              >
                {item.label}
              </a>
            ))}
            <a
              href="/resume.pdf"
              target="_blank"
              rel="noopener noreferrer"
              onClick={() => setMenuOpen(false)}
              className="mt-1.5 inline-flex items-center justify-center gap-1 rounded-xl bg-white hover:bg-sky-50 text-zinc-950 font-medium text-sm px-4 py-2 transition-colors"
            >
              Resume
              <FiArrowUpRight className="w-3.5 h-3.5" />
            </a>
          </div>
        )}
      </div>
    </header>
  );
};

export default TimelineNavbar;
