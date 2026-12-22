import { useEffect, useState } from 'react';
import { AnimatePresence, motion, useMotionValueEvent, useScroll } from 'framer-motion';
import { Menu, X } from 'lucide-react';
import { NAV_ITEMS } from '../data/portfolioData';
import { MagneticButton } from './MotionPrimitives';
import { CINEMATIC_EASE } from './motionConfig';

export function Navbar() {
  const { scrollY } = useScroll();
  const [scrolled, setScrolled] = useState(false);
  const [activeId, setActiveId] = useState<string>('home');
  const [mobileOpen, setMobileOpen] = useState(false);

  useMotionValueEvent(scrollY, 'change', (latest) => {
    setScrolled(latest > 36);
  });

  // Scrollspy via IntersectionObserver for cross-browser reliability + aria-current
  useEffect(() => {
    const sections = NAV_ITEMS.map((item) => document.getElementById(item.id)).filter(
      (el): el is HTMLElement => el !== null
    );
    if (sections.length === 0) return;

    const observer = new IntersectionObserver(
      (entries) => {
        for (const entry of entries) {
          if (entry.isIntersecting) {
            setActiveId(entry.target.id);
          }
        }
      },
      { rootMargin: '-42% 0px -48% 0px', threshold: 0 }
    );

    sections.forEach((sec) => observer.observe(sec));
    return () => observer.disconnect();
  }, []);

  // Close mobile drawer on Escape
  useEffect(() => {
    if (!mobileOpen) return;
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') setMobileOpen(false);
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [mobileOpen]);

  const handleNavClick = (id: string) => {
    setActiveId(id);
    setMobileOpen(false);
  };

  return (
    <header
      className={`fixed top-0 inset-x-0 z-50 transition-all duration-500 ${
        scrolled
          ? 'bg-white/85 backdrop-blur-xl border-b border-zinc-200/70 shadow-[0_8px_30px_rgba(11,11,13,0.05)] py-3'
          : 'bg-transparent border-b border-transparent py-5'
      }`}
    >
      <a
        href="#main-content"
        className="sr-only focus:not-sr-only focus:fixed focus:top-3 focus:left-4 focus:z-[70] focus:rounded-full focus:bg-[#0B0B0D] focus:px-4 focus:py-2 focus:text-xs focus:font-medium focus:text-white"
      >
        Skip to content
      </a>

      <div className="mx-auto flex max-w-7xl items-center justify-between px-6 sm:px-8 lg:px-12">
        {/* Brand Mark */}
        <a
          href="#home"
          onClick={() => handleNavClick('home')}
          className="group inline-flex items-center gap-2.5 font-display text-lg font-bold tracking-tight text-[#0B0B0D]"
        >
          <span className="flex h-8 w-8 items-center justify-center rounded-full bg-[#0B0B0D] text-xs font-bold text-white transition-transform duration-300 group-hover:scale-105">
            S
          </span>
          <span className="tracking-tight">Sriharan</span>
          <span className="h-1.5 w-1.5 rounded-full bg-[#2563EB] transition-transform duration-300 group-hover:scale-125" />
        </a>

        {/* Desktop Navigation */}
        <nav aria-label="Primary" className="hidden md:flex items-center gap-1 rounded-full bg-white/70 backdrop-blur-md border border-zinc-200/70 px-2 py-1.5 shadow-[0_2px_12px_rgba(11,11,13,0.03)]">
          {NAV_ITEMS.map((item) => {
            const isActive = activeId === item.id;
            return (
              <a
                key={item.id}
                href={item.href}
                onClick={() => handleNavClick(item.id)}
                aria-current={isActive ? 'true' : undefined}
                className={`relative rounded-full px-4 py-1.5 text-sm font-medium transition-colors duration-200 ${
                  isActive ? 'text-[#0B0B0D]' : 'text-zinc-500 hover:text-[#0B0B0D]'
                }`}
              >
                {isActive && (
                  <motion.span
                    layoutId="activeNavPill"
                    transition={{ type: 'spring', stiffness: 360, damping: 30 }}
                    className="absolute inset-0 -z-10 rounded-full bg-[#FAF9F5] border border-zinc-200/90 shadow-xs"
                  />
                )}
                {item.label}
              </a>
            );
          })}
        </nav>

        {/* Desktop Quick CTA */}
        <div className="hidden md:block">
          <MagneticButton
            href="#contact"
            onClick={() => handleNavClick('contact')}
            className="inline-flex items-center gap-2 rounded-full bg-[#0B0B0D] px-4 py-2 text-xs font-medium tracking-wide text-white transition-colors hover:bg-[#2563EB]"
          >
            <span>Connect</span>
            <span className="h-1.5 w-1.5 rounded-full bg-[#60A5FA]" />
          </MagneticButton>
        </div>

        {/* Mobile Menu Toggle */}
        <button
          type="button"
          onClick={() => setMobileOpen((prev) => !prev)}
          aria-expanded={mobileOpen}
          aria-controls="mobile-nav-menu"
          aria-label={mobileOpen ? 'Close navigation menu' : 'Open navigation menu'}
          className="inline-flex h-10 w-10 items-center justify-center rounded-full border border-zinc-200 bg-white/90 text-[#0B0B0D] shadow-xs md:hidden"
        >
          {mobileOpen ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
        </button>
      </div>

      {/* Mobile Dropdown Navigation */}
      <AnimatePresence>
        {mobileOpen && (
          <motion.nav
            id="mobile-nav-menu"
            aria-label="Mobile"
            initial={{ opacity: 0, y: -12 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -12 }}
            transition={{ duration: 0.28, ease: CINEMATIC_EASE }}
            className="mx-4 mt-3 rounded-2xl border border-zinc-200/80 bg-white/95 p-4 shadow-xl backdrop-blur-xl md:hidden"
          >
            <ul className="flex flex-col gap-1">
              {NAV_ITEMS.map((item) => {
                const isActive = activeId === item.id;
                return (
                  <li key={item.id}>
                    <a
                      href={item.href}
                      onClick={() => handleNavClick(item.id)}
                      aria-current={isActive ? 'true' : undefined}
                      className={`flex items-center justify-between rounded-xl px-4 py-3 text-sm font-medium transition-colors ${
                        isActive
                          ? 'bg-[#FAF9F5] text-[#0B0B0D] border border-zinc-200/80'
                          : 'text-zinc-600 hover:bg-zinc-50 hover:text-[#0B0B0D]'
                      }`}
                    >
                      <span>{item.label}</span>
                      {isActive && <span className="h-1.5 w-1.5 rounded-full bg-[#2563EB]" />}
                    </a>
                  </li>
                );
              })}
            </ul>
          </motion.nav>
        )}
      </AnimatePresence>
    </header>
  );
}
