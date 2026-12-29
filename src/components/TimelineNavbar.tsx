import React, { useState, useEffect } from 'react';
import { Link, useLocation } from 'react-router-dom';
import { FiMenu, FiX } from 'react-icons/fi';

const NAV_LINKS = [
  { label: 'Work', href: '#projects' },
  { label: 'About', href: '#about' },
  { label: 'Stack', href: '#skills' },
  { label: 'Contact', href: '#contact' },
];

const TimelineNavbar: React.FC = () => {
  const [scrolled, setScrolled] = useState(false);
  const [menuOpen, setMenuOpen] = useState(false);
  const location = useLocation();
  const isHome = location.pathname === '/';

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 18);
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  const getHref = (hash: string) => (isHome ? hash : `/${hash}`);

  return (
    <header
      className={`fixed top-0 inset-x-0 z-50 transition-all duration-300 border-b ${
        scrolled || menuOpen
          ? 'bg-[#030508]/85 backdrop-blur-xl border-white/[0.08]'
          : 'bg-[#030508]/35 backdrop-blur-md border-white/[0.06]'
      }`}
    >
      <div className="max-w-7xl mx-auto px-6 sm:px-10 h-16 flex items-center justify-between">
        <Link
          to="/"
          onClick={() => {
            setMenuOpen(false);
            if (isHome) window.scrollTo({ top: 0, behavior: 'smooth' });
          }}
          className="font-display text-[15px] font-semibold tracking-tight text-white hover:text-sky-100 transition-colors"
        >
          Mayuresh Mankar
        </Link>

        {/* Centered nav links */}
        <nav className="hidden md:flex items-center gap-8" aria-label="Primary">
          {NAV_LINKS.map((item) => (
            <a
              key={item.href}
              href={getHref(item.href)}
              className="text-[13px] font-medium text-zinc-400 hover:text-white transition-colors"
            >
              {item.label}
            </a>
          ))}
        </nav>

        {/* Right glass Resume pill */}
        <div className="hidden md:flex items-center">
          <a
            href="/Mayuresh_Mankar_Resume_Public.pdf"
            target="_blank"
            rel="noopener noreferrer"
            className="text-[13px] font-medium text-zinc-100 bg-white/[0.06] hover:bg-white/[0.12] border border-sky-200/20 hover:border-sky-200/40 rounded-full px-5 py-1.5 transition-all pill-glow"
          >
            Resume
          </a>
        </div>

        {/* Mobile menu button */}
        <button
          type="button"
          aria-label="Toggle menu"
          onClick={() => setMenuOpen((prev) => !prev)}
          className="md:hidden p-2 -mr-2 text-zinc-300 hover:text-white transition-colors"
        >
          {menuOpen ? <FiX className="w-5 h-5" /> : <FiMenu className="w-5 h-5" />}
        </button>
      </div>

      {/* Mobile menu */}
      {menuOpen && (
        <div className="md:hidden border-t border-white/[0.08] bg-[#030508]/95 backdrop-blur-xl px-6 py-4 flex flex-col gap-3">
          {NAV_LINKS.map((item) => (
            <a
              key={item.href}
              href={getHref(item.href)}
              onClick={() => setMenuOpen(false)}
              className="py-1.5 text-sm text-zinc-300 hover:text-white transition-colors"
            >
              {item.label}
            </a>
          ))}
          <a
            href="/Mayuresh_Mankar_Resume_Public.pdf"
            target="_blank"
            rel="noopener noreferrer"
            onClick={() => setMenuOpen(false)}
            className="mt-2 inline-flex items-center justify-center text-sm font-medium text-zinc-950 bg-white hover:bg-sky-50 rounded-full px-4 py-2 transition-colors"
          >
            Resume
          </a>
        </div>
      )}
    </header>
  );
};

export default TimelineNavbar;
