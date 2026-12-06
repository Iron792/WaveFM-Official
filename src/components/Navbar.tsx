import React, { useEffect, useRef, useState } from 'react';
import { AnimatePresence, motion } from 'motion/react';
import { Check, Menu, Moon, Palette, Sun, X } from 'lucide-react';
import { PALETTES, type PaletteId } from '../data/wavefm';

interface NavbarProps {
  theme: 'dark' | 'light';
  onToggleTheme: (next: 'dark' | 'light') => void;
  palette: PaletteId;
  onSelectPalette: (next: PaletteId) => void;
  downloadUrl: string;
}

const NAV_LINKS = [
  { id: 'features', label: 'Features', href: '#features' },
  { id: 'interface', label: 'Interface', href: '#interface' },
  { id: 'releases', label: 'Releases', href: '#releases' },
  { id: 'faq', label: 'FAQ', href: '#faq' },
];

export function Navbar({
  theme,
  onToggleTheme,
  palette,
  onSelectPalette,
  downloadUrl,
}: NavbarProps) {
  const [activeSection, setActiveSection] = useState<string>('');
  const [isScrolled, setIsScrolled] = useState(false);
  const [popoverOpen, setPopoverOpen] = useState(false);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const popoverRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const sections = NAV_LINKS.map((link) => document.getElementById(link.id)).filter(
      Boolean
    ) as HTMLElement[];

    if (sections.length === 0) return;

    const observer = new IntersectionObserver(
      (entries) => {
        const visible = entries
          .filter((entry) => entry.isIntersecting)
          .sort((a, b) => b.intersectionRatio - a.intersectionRatio);
        if (visible[0]?.target.id) {
          setActiveSection(visible[0].target.id);
        }
      },
      {
        rootMargin: '-28% 0px -52% 0px',
        threshold: [0.1, 0.35, 0.6],
      }
    );

    sections.forEach((sec) => observer.observe(sec));

    const handleScrollTop = () => {
      setIsScrolled(window.scrollY > 12);
      if (window.scrollY < 260) setActiveSection('');
    };
    handleScrollTop();
    window.addEventListener('scroll', handleScrollTop, { passive: true });

    return () => {
      observer.disconnect();
      window.removeEventListener('scroll', handleScrollTop);
    };
  }, []);

  useEffect(() => {
    const handleOutside = (e: MouseEvent) => {
      if (popoverRef.current && !popoverRef.current.contains(e.target as Node)) {
        setPopoverOpen(false);
      }
    };
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') {
        setPopoverOpen(false);
        setMobileMenuOpen(false);
      }
    };
    document.addEventListener('mousedown', handleOutside);
    document.addEventListener('keydown', handleKeyDown);
    return () => {
      document.removeEventListener('mousedown', handleOutside);
      document.removeEventListener('keydown', handleKeyDown);
    };
  }, []);

  return (
    <header className="pointer-events-none fixed inset-x-0 top-0 z-50 px-4 pt-4 sm:px-6">
      <div className="mx-auto max-w-5xl">
        <div
          className={`pointer-events-auto relative flex items-center justify-between gap-4 rounded-full border px-4 py-2.5 backdrop-blur-xl transition-all duration-200 sm:px-5 ${
            isScrolled ? 'shadow-lg shadow-black/15' : ''
          }`}
          style={{
            backgroundColor: 'var(--md-surface-glass)',
            borderColor: isScrolled ? 'var(--md-outline-strong)' : 'var(--md-outline)',
          }}
        >
          {/* Left: Wordmark */}
          <a
            href="#top"
            className="inline-flex shrink-0 items-center gap-2 whitespace-nowrap text-base font-extrabold tracking-tight focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[var(--md-primary)] rounded-full px-1 py-0.5"
            aria-label="WaveFM Home"
          >
            <span className="flex items-center">
              <span style={{ color: 'var(--md-on-surface)' }}>Wave</span>
              <span style={{ color: 'var(--md-primary)' }}>FM</span>
            </span>
            <span
              className="h-1.5 w-1.5 rounded-full"
              style={{
                backgroundColor: 'var(--md-primary)',
                boxShadow: '0 0 10px rgba(var(--md-primary-rgb), 0.85)',
              }}
              aria-hidden="true"
            />
          </a>

          {/* Center: Desktop Anchor Links */}
          <nav
            aria-label="Primary Navigation"
            className="hidden items-center gap-1 md:flex"
          >
            {NAV_LINKS.map((link) => {
              const isActive = activeSection === link.id;
              return (
                <a
                  key={link.id}
                  href={link.href}
                  className="relative whitespace-nowrap shrink-0 rounded-full px-3.5 py-1.5 text-sm font-medium transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[var(--md-primary)]"
                  style={{
                    color: isActive
                      ? 'var(--md-on-surface)'
                      : 'var(--md-on-surface-muted)',
                  }}
                >
                  {isActive && (
                    <motion.span
                      layoutId="nav-active-indicator"
                      transition={{ type: 'spring', stiffness: 420, damping: 34 }}
                      className="absolute inset-0 -z-10 rounded-full"
                      style={{ backgroundColor: 'var(--md-surface-container-strong)' }}
                    />
                  )}
                  <span className="hover:text-[var(--md-on-surface)] transition-colors">
                    {link.label}
                  </span>
                </a>
              );
            })}
          </nav>

          {/* Right: Theme/Palette Popover + Download CTA + Mobile Trigger */}
          <div className="flex shrink-0 items-center gap-2">
            {/* Theme + Color Palette Popover */}
            <div className="relative" ref={popoverRef}>
              <button
                type="button"
                onClick={() => setPopoverOpen((prev) => !prev)}
                aria-expanded={popoverOpen}
                aria-haspopup="dialog"
                aria-label="Appearance and accent color settings"
                className="inline-flex h-9 w-9 items-center justify-center rounded-full border transition-colors hover:bg-[var(--md-surface-container)] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[var(--md-primary)] cursor-pointer"
                style={{
                  borderColor: 'var(--md-outline)',
                  color: 'var(--md-on-surface-muted)',
                }}
              >
                <Palette className="h-4 w-4" />
              </button>

              <AnimatePresence>
                {popoverOpen && (
                  <motion.div
                    initial={{ opacity: 0, y: 8, scale: 0.96 }}
                    animate={{ opacity: 1, y: 0, scale: 1 }}
                    exit={{ opacity: 0, y: 6, scale: 0.96 }}
                    transition={{ duration: 0.16, ease: [0.16, 1, 0.3, 1] }}
                    role="dialog"
                    aria-label="Theme and color palette picker"
                    className="absolute right-0 mt-3 w-64 rounded-2xl border p-4 shadow-2xl backdrop-blur-xl"
                    style={{
                      backgroundColor: 'var(--md-surface-elevated)',
                      borderColor: 'var(--md-outline-strong)',
                    }}
                  >
                    <div className="mb-3 flex items-center justify-between">
                      <span
                        className="font-mono-tech text-[11px] font-medium uppercase tracking-wider"
                        style={{ color: 'var(--md-on-surface-subtle)' }}
                      >
                        Surface Mode
                      </span>
                    </div>

                    <div
                      className="mb-4 grid grid-cols-2 gap-1 rounded-xl p-1"
                      style={{ backgroundColor: 'var(--md-surface-container)' }}
                    >
                      <button
                        type="button"
                        onClick={() => onToggleTheme('dark')}
                        className="inline-flex items-center justify-center gap-1.5 rounded-lg px-3 py-1.5 text-xs font-semibold transition-all cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[var(--md-primary)]"
                        style={{
                          backgroundColor:
                            theme === 'dark' ? 'var(--md-surface-elevated)' : 'transparent',
                          color:
                            theme === 'dark'
                              ? 'var(--md-on-surface)'
                              : 'var(--md-on-surface-muted)',
                        }}
                      >
                        <Moon className="h-3.5 w-3.5" />
                        Dark
                      </button>
                      <button
                        type="button"
                        onClick={() => onToggleTheme('light')}
                        className="inline-flex items-center justify-center gap-1.5 rounded-lg px-3 py-1.5 text-xs font-semibold transition-all cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[var(--md-primary)]"
                        style={{
                          backgroundColor:
                            theme === 'light' ? 'var(--md-surface-elevated)' : 'transparent',
                          color:
                            theme === 'light'
                              ? 'var(--md-on-surface)'
                              : 'var(--md-on-surface-muted)',
                        }}
                      >
                        <Sun className="h-3.5 w-3.5" />
                        Light
                      </button>
                    </div>

                    <div className="mb-2.5 flex items-center justify-between">
                      <span
                        className="font-mono-tech text-[11px] font-medium uppercase tracking-wider"
                        style={{ color: 'var(--md-on-surface-subtle)' }}
                      >
                        Material You Accent
                      </span>
                      <span
                        className="font-mono-tech text-[11px] capitalize"
                        style={{ color: 'var(--md-primary)' }}
                      >
                        {palette}
                      </span>
                    </div>

                    <div className="flex items-center justify-between gap-2">
                      {PALETTES.map((item) => {
                        const isSelected = palette === item.id;
                        const swatch =
                          theme === 'dark' ? item.swatchDark : item.swatchLight;
                        return (
                          <button
                            key={item.id}
                            type="button"
                            onClick={() => onSelectPalette(item.id)}
                            aria-label={`Select ${item.name} palette`}
                            aria-pressed={isSelected}
                            title={item.name}
                            className="relative flex h-9 w-9 items-center justify-center rounded-full transition-transform hover:scale-110 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[var(--md-primary)] cursor-pointer"
                            style={{
                              backgroundColor: swatch,
                              boxShadow: isSelected
                                ? `0 0 0 2px var(--md-surface-elevated), 0 0 0 4px ${swatch}`
                                : 'none',
                            }}
                          >
                            {isSelected && (
                              <Check
                                className="h-4 w-4"
                                style={{
                                  color: theme === 'dark' ? '#06070A' : '#FFFFFF',
                                }}
                              />
                            )}
                          </button>
                        );
                      })}
                    </div>
                  </motion.div>
                )}
              </AnimatePresence>
            </div>

            {/* Download CTA */}
            <a
              href={downloadUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="hidden whitespace-nowrap shrink-0 items-center justify-center rounded-full px-4 py-2 text-xs font-semibold transition-all hover:opacity-90 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[var(--md-primary)] sm:inline-flex"
              style={{
                backgroundColor: 'var(--md-btn-solid-bg)',
                color: 'var(--md-btn-solid-text)',
              }}
            >
              Download
            </a>

            {/* Mobile Hamburger Button */}
            <button
              type="button"
              onClick={() => setMobileMenuOpen((prev) => !prev)}
              aria-expanded={mobileMenuOpen}
              aria-label={mobileMenuOpen ? 'Close navigation menu' : 'Open navigation menu'}
              className="inline-flex h-9 w-9 items-center justify-center rounded-full border transition-colors md:hidden cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[var(--md-primary)]"
              style={{
                borderColor: 'var(--md-outline)',
                color: 'var(--md-on-surface)',
              }}
            >
              {mobileMenuOpen ? <X className="h-4 w-4" /> : <Menu className="h-4 w-4" />}
            </button>
          </div>
        </div>

        {/* Mobile Drawer */}
        <AnimatePresence>
          {mobileMenuOpen && (
            <motion.div
              initial={{ opacity: 0, y: -8, scale: 0.98 }}
              animate={{ opacity: 1, y: 0, scale: 1 }}
              exit={{ opacity: 0, y: -8, scale: 0.98 }}
              transition={{ duration: 0.18, ease: [0.16, 1, 0.3, 1] }}
              className="pointer-events-auto mt-2.5 overflow-hidden rounded-3xl border p-4 shadow-2xl backdrop-blur-xl md:hidden"
              style={{
                backgroundColor: 'var(--md-surface-elevated)',
                borderColor: 'var(--md-outline-strong)',
              }}
            >
              <nav aria-label="Mobile Navigation" className="flex flex-col gap-1">
                {NAV_LINKS.map((link) => (
                  <a
                    key={link.id}
                    href={link.href}
                    onClick={() => setMobileMenuOpen(false)}
                    className="rounded-xl px-3.5 py-2.5 text-sm font-medium transition-colors hover:bg-[var(--md-surface-container)]"
                    style={{
                      color:
                        activeSection === link.id
                          ? 'var(--md-primary)'
                          : 'var(--md-on-surface)',
                    }}
                  >
                    {link.label}
                  </a>
                ))}
                <div
                  className="my-2 border-t"
                  style={{ borderColor: 'var(--md-outline)' }}
                />
                <a
                  href={downloadUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  onClick={() => setMobileMenuOpen(false)}
                  className="inline-flex items-center justify-center rounded-full px-4 py-2.5 text-sm font-semibold"
                  style={{
                    backgroundColor: 'var(--md-btn-solid-bg)',
                    color: 'var(--md-btn-solid-text)',
                  }}
                >
                  Download APK
                </a>
              </nav>
            </motion.div>
          )}
        </AnimatePresence>
      </div>
    </header>
  );
}
