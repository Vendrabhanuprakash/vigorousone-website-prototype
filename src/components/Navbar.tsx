import { useCallback, useEffect, useState } from 'react';
import { motion, useReducedMotion, useScroll, useSpring } from 'motion/react';
import { Menu, X } from 'lucide-react';
import { BRAND_IDENTITY, NAV_LINKS } from '../data/vigorousOneContent';

interface NavbarProps {
  onOpenConversation: () => void;
}

export function Navbar({ onOpenConversation }: NavbarProps) {
  const [activeSection, setActiveSection] = useState('top');
  const [mobileOpen, setMobileOpen] = useState(false);
  const prefersReducedMotion = useReducedMotion();

  const { scrollYProgress } = useScroll();
  const smoothProgress = useSpring(scrollYProgress, {
    stiffness: 240,
    damping: 32,
    restDelta: 0.001,
  });

  const handleScroll = useCallback(() => {
    const scrollPos = window.scrollY + 150;
    for (let i = NAV_LINKS.length - 1; i >= 0; i--) {
      const section = document.getElementById(NAV_LINKS[i].sectionId);
      if (section && section.offsetTop <= scrollPos) {
        setActiveSection(NAV_LINKS[i].sectionId);
        break;
      }
    }
  }, []);

  useEffect(() => {
    handleScroll();
    window.addEventListener('scroll', handleScroll, { passive: true });
    return () => window.removeEventListener('scroll', handleScroll);
  }, [handleScroll]);

  useEffect(() => {
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape' && mobileOpen) {
        setMobileOpen(false);
      }
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [mobileOpen]);

  const navigateToSection = (sectionId: string) => {
    setMobileOpen(false);
    if (sectionId === 'top') {
      window.scrollTo({ top: 0, behavior: 'smooth' });
      return;
    }
    const target = document.getElementById(sectionId);
    if (target) {
      target.scrollIntoView({ behavior: 'smooth' });
    }
  };

  return (
    <header className="fixed top-0 left-0 right-0 z-40 bg-white/95 backdrop-blur-xs border-b border-slate-200 text-[#0B0F14]">
      {/* Architectural Cobalt Scroll Progress Rule */}
      <motion.div
        aria-hidden="true"
        className="absolute bottom-0 left-0 right-0 h-[2px] bg-[#0052CC] origin-left"
        style={{ scaleX: prefersReducedMotion ? 0 : smoothProgress }}
      />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between gap-8 h-16">
          {/* Zone 1: Brand Wordmark */}
          <a
            href="#top"
            onClick={(e) => {
              e.preventDefault();
              navigateToSection('top');
            }}
            className="font-heading text-xl font-bold tracking-tight text-[#0B0F14] whitespace-nowrap shrink-0 hover:text-[#0052CC] transition-colors"
          >
            {BRAND_IDENTITY.name}
          </a>

          {/* Zone 2: Clean Typography Navigation */}
          <nav aria-label="Primary navigation" className="hidden lg:flex items-center gap-6">
            {NAV_LINKS.map((item) => {
              const isActive = activeSection === item.sectionId;
              return (
                <a
                  key={item.sectionId}
                  href={item.href}
                  onClick={(e) => {
                    e.preventDefault();
                    navigateToSection(item.sectionId);
                  }}
                  aria-current={isActive ? 'location' : undefined}
                  className={`relative py-2 text-sm font-medium whitespace-nowrap shrink-0 transition-colors duration-150 ${
                    isActive
                      ? 'text-[#0052CC] font-semibold'
                      : 'text-[#475569] hover:text-[#0B0F14]'
                  }`}
                >
                  {item.label}
                  {isActive && (
                    <motion.span
                      layoutId="nav-active-rule"
                      transition={{ duration: 0.18, ease: [0.16, 1, 0.3, 1] }}
                      aria-hidden="true"
                      className="absolute bottom-0 left-0 right-0 h-[2px] bg-[#0052CC]"
                    />
                  )}
                </a>
              );
            })}
          </nav>

          {/* Zone 3: Single Primary Action + Mobile Trigger */}
          <div className="flex items-center gap-3 shrink-0">
            <button
              type="button"
              onClick={onOpenConversation}
              className="hidden sm:inline-flex items-center justify-center px-4 py-2 text-xs font-semibold text-white bg-[#0052CC] rounded-lg hover:bg-[#0041A3] transition-colors duration-150 whitespace-nowrap shrink-0 min-h-[40px] cursor-pointer"
            >
              Start a Conversation
            </button>

            <button
              type="button"
              onClick={() => setMobileOpen((prev) => !prev)}
              aria-label={mobileOpen ? 'Close navigation menu' : 'Open navigation menu'}
              aria-expanded={mobileOpen}
              aria-controls="mobile-navigation-drawer"
              className="lg:hidden inline-flex items-center justify-center w-11 h-11 rounded-lg text-[#0B0F14] hover:bg-[#F6F8FA] transition-colors cursor-pointer"
            >
              {mobileOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
            </button>
          </div>
        </div>
      </div>

      {/* Mobile Navigation Drawer */}
      {mobileOpen && (
        <div
          id="mobile-navigation-drawer"
          className="lg:hidden border-t border-slate-200 bg-white px-4 pt-3 pb-5 shadow-lg"
        >
          <nav aria-label="Mobile navigation" className="flex flex-col gap-1">
            {NAV_LINKS.map((item) => {
              const isActive = activeSection === item.sectionId;
              return (
                <a
                  key={item.sectionId}
                  href={item.href}
                  onClick={(e) => {
                    e.preventDefault();
                    navigateToSection(item.sectionId);
                  }}
                  aria-current={isActive ? 'location' : undefined}
                  className={`px-3 py-3 text-sm font-medium rounded-lg transition-colors min-h-[44px] flex items-center justify-between ${
                    isActive
                      ? 'bg-[#E6F0FF] text-[#0052CC] font-semibold'
                      : 'text-[#475569] hover:bg-[#F6F8FA] hover:text-[#0B0F14]'
                  }`}
                >
                  <span>{item.label}</span>
                  {isActive && (
                    <span className="text-xs font-mono font-semibold text-[#0052CC]">Current</span>
                  )}
                </a>
              );
            })}
            <button
              type="button"
              onClick={() => {
                setMobileOpen(false);
                onOpenConversation();
              }}
              className="mt-3 w-full py-3 px-4 text-sm font-semibold text-white bg-[#0052CC] rounded-lg hover:bg-[#0041A3] transition-colors min-h-[44px] cursor-pointer"
            >
              Start a Conversation
            </button>
          </nav>
        </div>
      )}
    </header>
  );
}
