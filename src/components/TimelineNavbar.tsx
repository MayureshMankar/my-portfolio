import React, { useState, useEffect } from 'react';
import { Link, useLocation } from 'react-router-dom';
import { FiMenu, FiX, FiArrowUpRight } from 'react-icons/fi';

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
    const onScroll = () => setScrolled(window.scrollY > 24);
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  const getHref = (hash: string) => (isHome ? hash : `/${hash}`);

  return (
    <header
      className={`fixed top-0 inset-x-0 z-50 transition-colors duration-200 ${
        scrolled || menuOpen
          ? 'bg-[#09090b]/85 backdrop-blur-md border-b border-zinc-800/80'
          : 'bg-transparent border-b border-transparent'
      }`}
    >
      <div className="max-w-6xl mx-auto px-6 h-16 flex items-center justify-between">
        <Link
          to="/"
          onClick={() => {
            setMenuOpen(false);
            if (isHome) window.scrollTo({ top: 0, behavior: 'smooth' });
          }}
          className="font-display text-sm font-semibold tracking-tight text-zinc-100 hover:text-white transition-colors"
        >
          Mayuresh Mankar
        </Link>

        {/* Desktop nav */}
        <nav className="hidden md:flex items-center gap-8" aria-label="Primary">
          {NAV_LINKS.map((item) => (
            <a
              key={item.href}
              href={getHref(item.href)}
              className="text-sm text-zinc-400 hover:text-zinc-100 transition-colors"
            >
              {item.label}
            </a>
          ))}
          <a
            href="/resume.pdf"
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-1 text-sm font-medium text-zinc-100 border border-zinc-700 hover:border-zinc-500 hover:bg-zinc-900 rounded-lg px-3.5 py-1.5 transition-colors"
          >
            Resume
            <FiArrowUpRight className="w-3.5 h-3.5" />
          </a>
        </nav>

        {/* Mobile toggle */}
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
        <div className="md:hidden border-t border-zinc-800/80 bg-[#09090b] px-6 py-4 flex flex-col gap-3">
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
            href="/resume.pdf"
            target="_blank"
            rel="noopener noreferrer"
            onClick={() => setMenuOpen(false)}
            className="mt-2 inline-flex items-center justify-center gap-1.5 text-sm font-medium text-zinc-950 bg-zinc-100 hover:bg-white rounded-lg px-4 py-2 transition-colors"
          >
            Resume
            <FiArrowUpRight className="w-3.5 h-3.5" />
          </a>
        </div>
      )}
    </header>
  );
};

export default TimelineNavbar;
