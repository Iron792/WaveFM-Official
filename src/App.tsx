import React, { useEffect, useState } from 'react';
import { MotionConfig } from 'motion/react';
import { PALETTES, type PaletteId } from './data/wavefm';
import { useLatestRelease } from './hooks/useLatestRelease';
import { Navbar } from './components/Navbar';
import { HeroSection } from './components/HeroSection';
import { VisionSection } from './components/VisionSection';
import { FeatureDeckSection } from './components/FeatureDeckSection';
import { InterfaceShowcaseSection } from './components/InterfaceShowcaseSection';
import { WhySection } from './components/WhySection';
import { ReleaseSection } from './components/ReleaseSection';
import { FaqSection } from './components/FaqSection';
import { FooterSection } from './components/FooterSection';

const THEME_STORAGE_KEY = 'wavefm-theme';
const PALETTE_STORAGE_KEY = 'wavefm-palette';

function isValidPalette(val: string | null): val is PaletteId {
  return PALETTES.some((p) => p.id === val);
}

export default function App() {
  const [theme, setTheme] = useState<'dark' | 'light'>(() => {
    if (typeof window === 'undefined') return 'dark';
    const stored = window.localStorage.getItem(THEME_STORAGE_KEY);
    return stored === 'light' ? 'light' : 'dark';
  });

  const [palette, setPalette] = useState<PaletteId>(() => {
    if (typeof window === 'undefined') return 'crimson';
    const stored = window.localStorage.getItem(PALETTE_STORAGE_KEY);
    return isValidPalette(stored) ? stored : 'crimson';
  });

  const release = useLatestRelease();

  useEffect(() => {
    const root = document.documentElement;
    if (theme === 'dark') {
      root.classList.add('dark');
    } else {
      root.classList.remove('dark');
    }
    window.localStorage.setItem(THEME_STORAGE_KEY, theme);

    const metaThemeColor = document.querySelector('meta[name="theme-color"]');
    if (metaThemeColor) {
      metaThemeColor.setAttribute('content', theme === 'dark' ? '#06070A' : '#F7F7F9');
    }
  }, [theme]);

  useEffect(() => {
    document.documentElement.setAttribute('data-palette', palette);
    window.localStorage.setItem(PALETTE_STORAGE_KEY, palette);
  }, [palette]);

  return (
    <MotionConfig reducedMotion="user">
      <div
        className="relative min-h-screen overflow-x-clip"
        style={{
          backgroundColor: 'var(--md-surface)',
          color: 'var(--md-on-surface)',
        }}
      >
        {/* Accessible Skip Link */}
        <a
          href="#main-content"
          className="sr-only focus:not-sr-only focus:fixed focus:left-4 focus:top-4 focus:z-[100] focus:rounded-full focus:px-4 focus:py-2 focus:text-xs focus:font-semibold"
          style={{
            backgroundColor: 'var(--md-btn-solid-bg)',
            color: 'var(--md-btn-solid-text)',
          }}
        >
          Skip to content
        </a>

        {/* Subtle Top Ambient Primary Glow */}
        <div
          className="pointer-events-none absolute inset-x-0 top-0 -z-0 h-[520px] opacity-60 transition-colors duration-500"
          style={{
            background:
              'radial-gradient(ellipse 68% 48% at 50% -6%, rgba(var(--md-primary-rgb), 0.14), transparent 72%)',
          }}
          aria-hidden="true"
        />

        <Navbar
          theme={theme}
          onToggleTheme={setTheme}
          palette={palette}
          onSelectPalette={setPalette}
          downloadUrl={release.downloadUrl}
        />

        <main id="main-content" className="relative z-10 pt-20">
          <HeroSection
            versionTag={release.tagName}
            downloadUrl={release.downloadUrl}
          />
          <VisionSection />
          <FeatureDeckSection />
          <InterfaceShowcaseSection />
          <WhySection />
          <ReleaseSection release={release} />
          <FaqSection />
        </main>

        <FooterSection downloadUrl={release.downloadUrl} />
      </div>
    </MotionConfig>
  );
}
