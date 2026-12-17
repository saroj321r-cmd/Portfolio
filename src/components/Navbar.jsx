import { useEffect, useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Menu, X } from 'lucide-react';
import { NAV_LINKS, PERSONAL_INFO } from '../data/portfolioData';

export default function Navbar() {
  const [activeSection, setActiveSection] = useState('home');
  const [scrolled, setScrolled] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 36);

      const offsets = NAV_LINKS.map((link) => {
        const el = document.getElementById(link.id);
        if (!el) return { id: link.id, top: Infinity };
        const rect = el.getBoundingClientRect();
        return { id: link.id, top: Math.abs(rect.top - 140) };
      });

      offsets.sort((a, b) => a.top - b.top);
      if (offsets[0] && offsets[0].top !== Infinity) {
        setActiveSection(offsets[0].id);
      }
    };

    window.addEventListener('scroll', handleScroll, { passive: true });
    handleScroll();
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const handleNavClick = (id) => {
    setMobileOpen(false);
    const el = document.getElementById(id);
    if (el) {
      el.scrollIntoView({ behavior: 'smooth', block: 'start' });
    }
  };

  return (
    <header
      className={`fixed top-0 right-0 left-0 z-50 transition-all duration-500 ${
        scrolled
          ? 'border-b border-[#C6A15B]/15 bg-[#080808]/85 py-3.5 backdrop-blur-xl'
          : 'bg-transparent py-5'
      }`}
    >
      <div className="mx-auto flex max-w-6xl items-center justify-between px-6">
        {/* Brand monogram */}
        <a
          href="#home"
          onClick={(e) => {
            e.preventDefault();
            handleNavClick('home');
          }}
          className="group flex items-center gap-3 focus:outline-none"
        >
          <span className="flex h-10 w-10 items-center justify-center rounded-xl border border-[#C6A15B]/45 bg-gradient-to-br from-[#3B0A18] to-[#080808] font-display text-lg font-semibold tracking-wider text-[#C6A15B] shadow-[0_0_20px_rgba(100,21,43,0.45)] transition-transform duration-300 group-hover:scale-105">
            {PERSONAL_INFO.initials}
          </span>
          <span className="hidden font-display text-lg font-medium tracking-wide text-[#F3EFE8] sm:block">
            Saroj <span className="text-[#C6A15B]">Vishwakarma</span>
          </span>
        </a>

        {/* Desktop navigation */}
        <nav aria-label="Primary Navigation" className="hidden items-center gap-1 md:flex">
          {NAV_LINKS.map((link) => {
            const isActive = activeSection === link.id;
            return (
              <button
                key={link.id}
                type="button"
                onClick={() => handleNavClick(link.id)}
                className={`relative cursor-pointer px-3.5 py-2 text-xs font-medium tracking-[0.14em] uppercase transition-colors duration-300 ${
                  isActive ? 'text-[#F3EFE8]' : 'text-[#B8B0A4] hover:text-[#F3EFE8]'
                }`}
              >
                {link.label}
                {isActive && (
                  <motion.span
                    layoutId="nav-underline"
                    transition={{ type: 'spring', stiffness: 380, damping: 30 }}
                    className="absolute right-3 bottom-0.5 left-3 h-[2px] rounded-full bg-gradient-to-r from-[#C6A15B]/40 via-[#C6A15B] to-[#C6A15B]/40"
                  />
                )}
              </button>
            );
          })}
        </nav>

        {/* Mobile menu button */}
        <button
          type="button"
          aria-label={mobileOpen ? 'Close navigation menu' : 'Open navigation menu'}
          aria-expanded={mobileOpen}
          onClick={() => setMobileOpen((prev) => !prev)}
          className="flex h-10 w-10 cursor-pointer items-center justify-center rounded-xl border border-[#C6A15B]/30 bg-[#3B0A18]/40 text-[#F3EFE8] transition-colors hover:border-[#C6A15B]/60 md:hidden"
        >
          {mobileOpen ? <X size={20} /> : <Menu size={20} />}
        </button>
      </div>

      {/* Mobile drawer */}
      <AnimatePresence>
        {mobileOpen && (
          <motion.nav
            initial={{ opacity: 0, height: 0 }}
            animate={{ opacity: 1, height: 'auto' }}
            exit={{ opacity: 0, height: 0 }}
            transition={{ duration: 0.25, ease: 'easeInOut' }}
            aria-label="Mobile Navigation"
            className="overflow-hidden border-b border-[#C6A15B]/20 bg-[#080808]/95 backdrop-blur-xl md:hidden"
          >
            <div className="flex flex-col gap-1 px-6 py-4">
              {NAV_LINKS.map((link) => {
                const isActive = activeSection === link.id;
                return (
                  <button
                    key={link.id}
                    type="button"
                    onClick={() => handleNavClick(link.id)}
                    className={`cursor-pointer rounded-lg px-4 py-3 text-left text-sm font-medium tracking-[0.12em] uppercase transition-colors ${
                      isActive
                        ? 'border-l-2 border-[#C6A15B] bg-[#3B0A18]/50 text-[#F3EFE8]'
                        : 'text-[#B8B0A4] hover:bg-[#3B0A18]/25 hover:text-[#F3EFE8]'
                    }`}
                  >
                    {link.label}
                  </button>
                );
              })}
            </div>
          </motion.nav>
        )}
      </AnimatePresence>
    </header>
  );
}
