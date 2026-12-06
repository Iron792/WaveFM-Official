import React, { useMemo, useState } from 'react';
import { AnimatePresence, motion } from 'motion/react';
import {
  Check,
  Heart,
  Link2,
  Moon,
  MoonStar,
  Pause,
  Play,
  Radio,
  Search,
  SkipBack,
  SkipForward,
  Sun,
  Volume2,
} from 'lucide-react';
import {
  DIRECTORY_STATIONS,
  HERO_STATIONS,
  INDIAN_STATES,
  INTERFACE_SCREENS,
  type InterfaceScreenTab,
  type RadioStation,
} from '../data/wavefm';

type ScreenId = InterfaceScreenTab['id'];

export function InterfaceShowcaseSection() {
  const [activeScreen, setActiveScreen] = useState<ScreenId>('tuner');
  const [phoneTheme, setPhoneTheme] = useState<'dark' | 'light'>('dark');

  // Interactive phone state
  const [selectedStation, setSelectedStation] = useState<RadioStation>(HERO_STATIONS[0]);
  const [isPlaying, setIsPlaying] = useState(true);
  const [volume, setVolume] = useState(76);
  const [searchQuery, setSearchQuery] = useState('');
  const [genreFilter, setGenreFilter] = useState<string>('All');
  const [stateFilter, setStateFilter] = useState<string>('All States');
  const [sleepMinutes, setSleepMinutes] = useState<number>(30);
  const [customUrl, setCustomUrl] = useState('');
  const [customAdded, setCustomAdded] = useState<string | null>(null);

  const isPhoneDark = phoneTheme === 'dark';

  // Local theme variables strictly for the interactive phone mockup
  const phoneTokens = isPhoneDark
    ? {
        bg: '#000000',
        surface: '#0D1017',
        surfaceAlt: '#151923',
        border: 'rgba(255,255,255,0.09)',
        text: '#F4F6FA',
        muted: '#959EB2',
        subtle: '#6D7588',
        frameBorder: 'rgba(255,255,255,0.16)',
      }
    : {
        bg: '#F6F7FA',
        surface: '#FFFFFF',
        surfaceAlt: '#ECEEF4',
        border: 'rgba(13,16,23,0.09)',
        text: '#0D1017',
        muted: '#4D5566',
        subtle: '#727A8E',
        frameBorder: 'rgba(13,16,23,0.16)',
      };

  const filteredDirectory = useMemo(() => {
    return DIRECTORY_STATIONS.filter((st) => {
      const matchesSearch =
        !searchQuery.trim() ||
        st.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
        st.city.toLowerCase().includes(searchQuery.toLowerCase()) ||
        st.state.toLowerCase().includes(searchQuery.toLowerCase());
      const matchesGenre = genreFilter === 'All' || st.genre === genreFilter;
      const matchesState = stateFilter === 'All States' || st.state === stateFilter;
      return matchesSearch && matchesGenre && matchesState;
    });
  }, [searchQuery, genreFilter, stateFilter]);

  const handleCycleStation = (dir: -1 | 1) => {
    const idx = DIRECTORY_STATIONS.findIndex((s) => s.id === selectedStation.id);
    const nextIdx =
      (idx + dir + DIRECTORY_STATIONS.length) % DIRECTORY_STATIONS.length;
    setSelectedStation(DIRECTORY_STATIONS[nextIdx]);
  };

  const handleCustomStreamSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    const trimmed = customUrl.trim();
    if (!trimmed) return;
    setCustomAdded(trimmed);
    setCustomUrl('');
  };

  return (
    <section
      id="interface"
      className="mx-auto max-w-6xl border-t px-5 py-20 sm:px-8 lg:py-28"
      style={{ borderColor: 'var(--md-outline)' }}
    >
      {/* Header Row + Independent Phone Dark/Light Toggle */}
      <div className="flex flex-col justify-between gap-6 sm:flex-row sm:items-end">
        <div>
          <p
            className="font-mono-tech mb-4 text-xs tracking-[0.12em]"
            style={{ color: 'var(--md-on-surface-subtle)' }}
          >
            MATERIAL 3 CRAFT · INTERACTIVE PREVIEW
          </p>
          <h2
            className="heading-tight text-3xl font-bold leading-[1.1] sm:text-4xl lg:text-[2.65rem]"
            style={{ color: 'var(--md-on-surface)' }}
          >
            Designed to{' '}
            <span className="font-editorial font-normal">get out of the way</span>
            <span style={{ color: 'var(--md-primary)' }}>.</span>
          </h2>
        </div>

        {/* Inline Dark | Light Pill Toggle for Phone Mockup */}
        <div
          role="group"
          aria-label="Phone mockup theme"
          className="inline-flex w-fit items-center gap-1 rounded-full border p-1"
          style={{
            backgroundColor: 'var(--md-surface-container)',
            borderColor: 'var(--md-outline)',
          }}
        >
          <button
            type="button"
            onClick={() => setPhoneTheme('dark')}
            aria-pressed={phoneTheme === 'dark'}
            className="inline-flex whitespace-nowrap shrink-0 items-center gap-1.5 rounded-full px-3.5 py-1.5 font-mono-tech text-xs font-medium transition-all cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[var(--md-primary)]"
            style={{
              backgroundColor:
                phoneTheme === 'dark' ? 'var(--md-surface-elevated)' : 'transparent',
              color:
                phoneTheme === 'dark'
                  ? 'var(--md-on-surface)'
                  : 'var(--md-on-surface-muted)',
            }}
          >
            <Moon className="h-3.5 w-3.5" />
            dark
          </button>
          <button
            type="button"
            onClick={() => setPhoneTheme('light')}
            aria-pressed={phoneTheme === 'light'}
            className="inline-flex whitespace-nowrap shrink-0 items-center gap-1.5 rounded-full px-3.5 py-1.5 font-mono-tech text-xs font-medium transition-all cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[var(--md-primary)]"
            style={{
              backgroundColor:
                phoneTheme === 'light' ? 'var(--md-surface-elevated)' : 'transparent',
              color:
                phoneTheme === 'light'
                  ? 'var(--md-on-surface)'
                  : 'var(--md-on-surface-muted)',
            }}
          >
            <Sun className="h-3.5 w-3.5" />
            light
          </button>
        </div>
      </div>

      {/* 12-Col Interactive Showcase */}
      <div className="mt-12 grid grid-cols-1 items-center gap-12 lg:grid-cols-12">
        {/* Left: 3 Pill Tabs + Numbered Clickable Feature Rows */}
        <div className="lg:col-span-6">
          {/* Pill Tab Bar */}
          <div
            role="tablist"
            aria-label="WaveFM interface screens"
            className="mb-8 inline-flex flex-wrap gap-2"
          >
            {INTERFACE_SCREENS.map((tab) => {
              const isSelected = activeScreen === tab.id;
              return (
                <button
                  key={tab.id}
                  type="button"
                  role="tab"
                  aria-selected={isSelected}
                  onClick={() => setActiveScreen(tab.id)}
                  className="whitespace-nowrap shrink-0 rounded-full border px-4 py-2 text-xs font-semibold transition-all cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[var(--md-primary)]"
                  style={{
                    backgroundColor: isSelected
                      ? 'var(--md-btn-solid-bg)'
                      : 'var(--md-surface-container)',
                    borderColor: isSelected
                      ? 'var(--md-btn-solid-bg)'
                      : 'var(--md-outline)',
                    color: isSelected
                      ? 'var(--md-btn-solid-text)'
                      : 'var(--md-on-surface-muted)',
                  }}
                >
                  {tab.label}
                </button>
              );
            })}
          </div>

          {/* Numbered Clickable Feature Rows (01, 02, 03) */}
          <div
            className="divide-y border-y"
            style={{ borderColor: 'var(--md-outline)' }}
          >
            {INTERFACE_SCREENS.map((item) => {
              const isSelected = activeScreen === item.id;
              return (
                <button
                  key={item.id}
                  type="button"
                  onClick={() => setActiveScreen(item.id)}
                  className="group flex w-full items-start gap-5 py-6 text-left transition-colors cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[var(--md-primary)]"
                  style={{ borderColor: 'var(--md-outline)' }}
                >
                  <span
                    className="font-mono-tech mt-1 shrink-0 text-xs font-semibold transition-colors"
                    style={{
                      color: isSelected
                        ? 'var(--md-primary)'
                        : 'var(--md-on-surface-subtle)',
                    }}
                  >
                    {item.number}
                  </span>

                  <div className="flex-1">
                    <div className="flex items-center justify-between gap-2">
                      <h3
                        className="text-lg font-bold tracking-tight transition-colors"
                        style={{
                          color: isSelected
                            ? 'var(--md-on-surface)'
                            : 'var(--md-on-surface-muted)',
                        }}
                      >
                        {item.title}
                      </h3>
                      <span
                        className="font-mono-tech text-[11px] transition-opacity"
                        style={{
                          color: 'var(--md-primary)',
                          opacity: isSelected ? 1 : 0,
                        }}
                      >
                        Active
                      </span>
                    </div>
                    <p
                      className="mt-2 text-sm leading-relaxed transition-colors"
                      style={{
                        color: isSelected
                          ? 'var(--md-on-surface-muted)'
                          : 'var(--md-on-surface-subtle)',
                      }}
                    >
                      {item.description}
                    </p>
                  </div>
                </button>
              );
            })}
          </div>
        </div>

        {/* Right: Live Interactive Android Phone Mockup */}
        <div className="relative flex justify-center lg:col-span-6">
          {/* Ambient Glow behind Phone */}
          <div
            className="pointer-events-none absolute -inset-4 rounded-[48px] opacity-45 blur-3xl transition-colors"
            style={{
              background:
                'radial-gradient(circle at 50% 35%, rgba(var(--md-primary-rgb), 0.25), transparent 68%)',
            }}
            aria-hidden="true"
          />

          <div
            className="relative w-full max-w-[330px] overflow-hidden rounded-[36px] border p-3 shadow-2xl transition-colors duration-300"
            style={{
              backgroundColor: phoneTokens.bg,
              borderColor: phoneTokens.frameBorder,
              color: phoneTokens.text,
            }}
          >
            {/* Android Status Bar + Camera Punch-Hole */}
            <div className="mb-2 flex items-center justify-between px-3 pt-1">
              <span
                className="font-mono-tech text-[11px] font-medium"
                style={{ color: phoneTokens.muted }}
              >
                9:41
              </span>
              <div
                className="h-3.5 w-3.5 rounded-full border"
                style={{
                  backgroundColor: isPhoneDark ? '#0B0C10' : '#181A20',
                  borderColor: phoneTokens.border,
                }}
                aria-hidden="true"
              />
              <span
                className="font-mono-tech text-[10px]"
                style={{ color: phoneTokens.muted }}
              >
                5G · 94%
              </span>
            </div>

            {/* Interactive Phone Viewport */}
            <div className="relative h-[535px] overflow-hidden rounded-[26px]">
              <AnimatePresence mode="wait">
                {/* SCREEN 1: TUNER PLAYER */}
                {activeScreen === 'tuner' && (
                  <motion.div
                    key="screen-tuner"
                    initial={{ opacity: 0, y: 10 }}
                    animate={{ opacity: 1, y: 0 }}
                    exit={{ opacity: 0, y: -10 }}
                    transition={{ duration: 0.22, ease: [0.16, 1, 0.3, 1] }}
                    className="relative flex h-full flex-col justify-between p-4"
                    style={{
                      background: isPhoneDark
                        ? 'linear-gradient(180deg, rgba(var(--md-primary-rgb), 0.22) 0%, #000000 54%)'
                        : 'linear-gradient(180deg, rgba(var(--md-primary-rgb), 0.14) 0%, #F6F7FA 54%)',
                    }}
                  >
                    {/* App Top Header */}
                    <div className="flex items-center justify-between">
                      <span className="text-sm font-extrabold tracking-tight">
                        Wave<span style={{ color: 'var(--md-primary)' }}>FM</span>
                      </span>
                      <span
                        className="font-mono-tech text-[10px]"
                        style={{ color: phoneTokens.muted }}
                      >
                        {selectedStation.codec}
                      </span>
                    </div>

                    {/* Hero Frequency Card */}
                    <div
                      className="rounded-[22px] border p-4 text-center"
                      style={{
                        backgroundColor: phoneTokens.surface,
                        borderColor: phoneTokens.border,
                      }}
                    >
                      <div className="mb-2 flex items-center justify-between text-[10px]">
                        <span
                          className="font-mono-tech font-semibold"
                          style={{ color: 'var(--md-primary)' }}
                        >
                          {isPlaying ? '● LIVE' : '○ PAUSED'}
                        </span>
                        <span
                          className="font-mono-tech"
                          style={{ color: phoneTokens.subtle }}
                        >
                          {selectedStation.state}
                        </span>
                      </div>

                      <div className="font-mono-tech my-3 flex items-baseline justify-center gap-1">
                        <span className="text-4xl font-semibold tracking-tight">
                          {selectedStation.frequency.toFixed(1)}
                        </span>
                        <span
                          className="text-xs"
                          style={{ color: phoneTokens.subtle }}
                        >
                          MHz
                        </span>
                      </div>

                      <p className="truncate text-sm font-bold">
                        {selectedStation.name}
                      </p>
                      <p
                        className="mt-0.5 truncate text-[11px]"
                        style={{ color: phoneTokens.muted }}
                      >
                        {selectedStation.nowPlaying}
                      </p>

                      {/* Mini Dial Ticks */}
                      <div className="mt-4 flex h-6 items-end justify-between gap-[2px] px-1">
                        {Array.from({ length: 23 }).map((_, idx) => {
                          const mid = idx === 11;
                          return (
                            <span
                              key={idx}
                              className="w-[1.5px] rounded-full"
                              style={{
                                height: mid ? '22px' : idx % 4 === 0 ? '13px' : '7px',
                                backgroundColor: mid
                                  ? 'var(--md-primary)'
                                  : phoneTokens.subtle,
                                opacity: mid ? 1 : 0.4,
                              }}
                            />
                          );
                        })}
                      </div>
                    </div>

                    {/* Transport Controls */}
                    <div className="flex items-center justify-center gap-5">
                      <button
                        type="button"
                        onClick={() => handleCycleStation(-1)}
                        aria-label="Mockup previous station"
                        className="flex h-10 w-10 items-center justify-center rounded-full border cursor-pointer transition-opacity hover:opacity-80"
                        style={{
                          borderColor: phoneTokens.border,
                          backgroundColor: phoneTokens.surface,
                        }}
                      >
                        <SkipBack className="h-4 w-4" />
                      </button>

                      <button
                        type="button"
                        onClick={() => setIsPlaying((p) => !p)}
                        aria-label={isPlaying ? 'Mockup pause' : 'Mockup play'}
                        className="flex h-14 w-14 items-center justify-center rounded-full shadow-md cursor-pointer transition-transform active:scale-95"
                        style={{
                          backgroundColor: 'var(--md-primary)',
                          color: 'var(--md-on-primary)',
                        }}
                      >
                        {isPlaying ? (
                          <Pause className="h-5 w-5" fill="currentColor" />
                        ) : (
                          <Play className="ml-0.5 h-5 w-5" fill="currentColor" />
                        )}
                      </button>

                      <button
                        type="button"
                        onClick={() => handleCycleStation(1)}
                        aria-label="Mockup next station"
                        className="flex h-10 w-10 items-center justify-center rounded-full border cursor-pointer transition-opacity hover:opacity-80"
                        style={{
                          borderColor: phoneTokens.border,
                          backgroundColor: phoneTokens.surface,
                        }}
                      >
                        <SkipForward className="h-4 w-4" />
                      </button>
                    </div>

                    {/* Inline Hardware Volume Slider */}
                    <div
                      className="rounded-2xl border px-3.5 py-3"
                      style={{
                        backgroundColor: phoneTokens.surface,
                        borderColor: phoneTokens.border,
                      }}
                    >
                      <div className="mb-1.5 flex items-center justify-between text-[11px]">
                        <span
                          className="inline-flex items-center gap-1.5 font-medium"
                          style={{ color: phoneTokens.muted }}
                        >
                          <Volume2 className="h-3.5 w-3.5" style={{ color: 'var(--md-primary)' }} />
                          Volume
                        </span>
                        <span
                          className="font-mono-tech"
                          style={{ color: phoneTokens.subtle }}
                        >
                          {volume}%
                        </span>
                      </div>
                      <input
                        type="range"
                        min={0}
                        max={100}
                        value={volume}
                        onChange={(e) => setVolume(Number(e.target.value))}
                        aria-label="Mockup volume control"
                        className="wave-slider w-full"
                        style={{
                          background: `linear-gradient(to right, var(--md-primary) ${volume}%, ${phoneTokens.surfaceAlt} ${volume}%)`,
                          height: '4px',
                          borderRadius: '999px',
                        }}
                      />
                    </div>
                  </motion.div>
                )}

                {/* SCREEN 2: INDIAN DIRECTORY */}
                {activeScreen === 'directory' && (
                  <motion.div
                    key="screen-directory"
                    initial={{ opacity: 0, y: 10 }}
                    animate={{ opacity: 1, y: 0 }}
                    exit={{ opacity: 0, y: -10 }}
                    transition={{ duration: 0.22, ease: [0.16, 1, 0.3, 1] }}
                    className="flex h-full flex-col p-3.5"
                    style={{ backgroundColor: phoneTokens.bg }}
                  >
                    {/* Search Bar */}
                    <div
                      className="flex items-center gap-2 rounded-2xl border px-3 py-2"
                      style={{
                        backgroundColor: phoneTokens.surface,
                        borderColor: phoneTokens.border,
                      }}
                    >
                      <Search className="h-3.5 w-3.5 shrink-0" style={{ color: phoneTokens.subtle }} />
                      <input
                        type="text"
                        value={searchQuery}
                        onChange={(e) => setSearchQuery(e.target.value)}
                        placeholder="Search Indian FM or city..."
                        aria-label="Search mockup Indian stations"
                        className="w-full bg-transparent text-xs outline-none placeholder:opacity-60"
                        style={{ color: phoneTokens.text }}
                      />
                    </div>

                    {/* Genre Filter Buttons */}
                    <div className="mt-2.5 flex gap-1.5 overflow-x-auto pb-1">
                      {['All', 'Bollywood', 'Indie', 'Retro', 'News', 'Regional'].map(
                        (genre) => {
                          const active = genreFilter === genre;
                          return (
                            <button
                              key={genre}
                              type="button"
                              onClick={() => setGenreFilter(genre)}
                              className="shrink-0 whitespace-nowrap rounded-lg px-2.5 py-1 text-[11px] font-medium transition-colors cursor-pointer"
                              style={{
                                backgroundColor: active
                                  ? 'var(--md-primary)'
                                  : phoneTokens.surface,
                                color: active ? 'var(--md-on-primary)' : phoneTokens.muted,
                              }}
                            >
                              {genre}
                            </button>
                          );
                        }
                      )}
                    </div>

                    {/* All-States Regional Picker */}
                    <div className="mt-2 flex items-center justify-between gap-2">
                      <label
                        htmlFor="mockup-state-select"
                        className="font-mono-tech text-[10px]"
                        style={{ color: phoneTokens.subtle }}
                      >
                        REGION
                      </label>
                      <select
                        id="mockup-state-select"
                        value={stateFilter}
                        onChange={(e) => setStateFilter(e.target.value)}
                        className="rounded-lg border px-2 py-1 text-[11px] font-medium outline-none cursor-pointer"
                        style={{
                          backgroundColor: phoneTokens.surface,
                          borderColor: phoneTokens.border,
                          color: phoneTokens.text,
                        }}
                      >
                        {INDIAN_STATES.map((st) => (
                          <option
                            key={st}
                            value={st}
                            style={{
                              backgroundColor: phoneTokens.surface,
                              color: phoneTokens.text,
                            }}
                          >
                            {st}
                          </option>
                        ))}
                      </select>
                    </div>

                    {/* Station List */}
                    <div className="mt-3 flex-1 space-y-2 overflow-y-auto pr-0.5">
                      {filteredDirectory.length === 0 ? (
                        <div
                          className="rounded-xl border p-4 text-center text-xs"
                          style={{
                            borderColor: phoneTokens.border,
                            color: phoneTokens.muted,
                          }}
                        >
                          No stations match that filter.
                        </div>
                      ) : (
                        filteredDirectory.map((st) => {
                          const isCurrent = st.id === selectedStation.id;
                          return (
                            <button
                              key={st.id}
                              type="button"
                              onClick={() => {
                                setSelectedStation(st);
                                setIsPlaying(true);
                              }}
                              className="flex w-full items-center justify-between gap-2.5 rounded-2xl border p-2.5 text-left transition-colors cursor-pointer"
                              style={{
                                backgroundColor: isCurrent
                                  ? 'var(--md-primary-container)'
                                  : phoneTokens.surface,
                                borderColor: isCurrent
                                  ? 'var(--md-primary-border)'
                                  : phoneTokens.border,
                              }}
                            >
                              <div className="min-w-0">
                                <p className="truncate text-xs font-semibold">
                                  {st.name}
                                </p>
                                <p
                                  className="truncate text-[10px]"
                                  style={{ color: phoneTokens.muted }}
                                >
                                  {st.city} · {st.genre}
                                </p>
                              </div>
                              <div className="shrink-0 text-right">
                                <span
                                  className="font-mono-tech block text-xs font-semibold"
                                  style={{
                                    color: isCurrent
                                      ? 'var(--md-primary)'
                                      : phoneTokens.text,
                                  }}
                                >
                                  {st.frequency.toFixed(1)}
                                </span>
                                <span
                                  className="font-mono-tech text-[9px]"
                                  style={{ color: phoneTokens.subtle }}
                                >
                                  {isCurrent ? 'PLAYING' : 'MHz'}
                                </span>
                              </div>
                            </button>
                          );
                        })
                      )}
                    </div>
                  </motion.div>
                )}

                {/* SCREEN 3: SLEEP & STREAMS */}
                {activeScreen === 'sleep' && (
                  <motion.div
                    key="screen-sleep"
                    initial={{ opacity: 0, y: 10 }}
                    animate={{ opacity: 1, y: 0 }}
                    exit={{ opacity: 0, y: -10 }}
                    transition={{ duration: 0.22, ease: [0.16, 1, 0.3, 1] }}
                    className="flex h-full flex-col justify-between p-3.5"
                    style={{ backgroundColor: phoneTokens.bg }}
                  >
                    {/* Sleep Timer Card */}
                    <div
                      className="rounded-2xl border p-3.5"
                      style={{
                        backgroundColor: phoneTokens.surface,
                        borderColor: phoneTokens.border,
                      }}
                    >
                      <div className="flex items-center justify-between">
                        <div className="flex items-center gap-2">
                          <MoonStar
                            className="h-4 w-4"
                            style={{ color: 'var(--md-primary)' }}
                          />
                          <span className="text-xs font-bold">Sleep Timer</span>
                        </div>
                        <span
                          className="font-mono-tech text-[11px] font-medium"
                          style={{
                            color:
                              sleepMinutes > 0
                                ? 'var(--md-primary)'
                                : phoneTokens.subtle,
                          }}
                        >
                          {sleepMinutes > 0 ? `${sleepMinutes}m · 5s fade` : 'Off'}
                        </span>
                      </div>

                      <div className="mt-3 grid grid-cols-5 gap-1.5">
                        {[0, 15, 30, 45, 60].map((mins) => {
                          const active = sleepMinutes === mins;
                          return (
                            <button
                              key={mins}
                              type="button"
                              onClick={() => setSleepMinutes(mins)}
                              className="font-mono-tech rounded-xl py-2 text-[11px] font-medium transition-colors cursor-pointer"
                              style={{
                                backgroundColor: active
                                  ? 'var(--md-primary)'
                                  : phoneTokens.surfaceAlt,
                                color: active
                                  ? 'var(--md-on-primary)'
                                  : phoneTokens.muted,
                              }}
                            >
                              {mins === 0 ? 'Off' : `${mins}m`}
                            </button>
                          );
                        })}
                      </div>
                    </div>

                    {/* Live ICY Stream Inspector */}
                    <div
                      className="rounded-2xl border p-3.5"
                      style={{
                        backgroundColor: phoneTokens.surface,
                        borderColor: phoneTokens.border,
                      }}
                    >
                      <div className="mb-2.5 flex items-center justify-between">
                        <span className="inline-flex items-center gap-1.5 text-xs font-bold">
                          <Radio className="h-3.5 w-3.5" style={{ color: 'var(--md-primary)' }} />
                          ICY Stream Details
                        </span>
                        <span
                          className="font-mono-tech text-[10px]"
                          style={{ color: phoneTokens.subtle }}
                        >
                          Media3
                        </span>
                      </div>
                      <dl className="space-y-1.5 text-[11px]">
                        <div className="flex justify-between gap-2">
                          <dt style={{ color: phoneTokens.subtle }}>Station</dt>
                          <dd className="truncate font-medium">{selectedStation.name}</dd>
                        </div>
                        <div className="flex justify-between gap-2">
                          <dt style={{ color: phoneTokens.subtle }}>Stream</dt>
                          <dd className="font-mono-tech">{selectedStation.codec}</dd>
                        </div>
                        <div className="flex justify-between gap-2">
                          <dt style={{ color: phoneTokens.subtle }}>ICY-Title</dt>
                          <dd className="truncate font-medium">
                            {selectedStation.nowPlaying}
                          </dd>
                        </div>
                      </dl>
                    </div>

                    {/* Custom Stream URL Input */}
                    <form
                      onSubmit={handleCustomStreamSubmit}
                      className="rounded-2xl border p-3.5"
                      style={{
                        backgroundColor: phoneTokens.surface,
                        borderColor: phoneTokens.border,
                      }}
                    >
                      <div className="mb-2 flex items-center gap-1.5 text-xs font-bold">
                        <Link2 className="h-3.5 w-3.5" style={{ color: 'var(--md-primary)' }} />
                        Custom Stream URL
                      </div>
                      <input
                        type="url"
                        value={customUrl}
                        onChange={(e) => setCustomUrl(e.target.value)}
                        placeholder="https://stream.example.com/live.m3u8"
                        aria-label="Custom radio stream URL"
                        className="font-mono-tech w-full rounded-xl border px-2.5 py-2 text-[11px] outline-none"
                        style={{
                          backgroundColor: phoneTokens.bg,
                          borderColor: phoneTokens.border,
                          color: phoneTokens.text,
                        }}
                      />
                      <button
                        type="submit"
                        className="mt-2.5 flex w-full items-center justify-center gap-1.5 rounded-xl py-2 text-xs font-semibold transition-opacity hover:opacity-90 cursor-pointer"
                        style={{
                          backgroundColor: 'var(--md-primary)',
                          color: 'var(--md-on-primary)',
                        }}
                      >
                        Load Custom Stream
                      </button>
                      {customAdded && (
                        <p
                          className="mt-2 flex items-center gap-1 truncate font-mono-tech text-[10px]"
                          style={{ color: 'var(--md-primary)' }}
                        >
                          <Check className="h-3 w-3 shrink-0" />
                          Queued: {customAdded}
                        </p>
                      )}
                    </form>
                  </motion.div>
                )}
              </AnimatePresence>
            </div>

            {/* Bottom Phone Navigation Bar */}
            <div
              className="mt-2.5 grid grid-cols-3 gap-1 rounded-2xl p-1"
              style={{ backgroundColor: phoneTokens.surface }}
            >
              {[
                { id: 'tuner' as const, label: 'Tuner', icon: Radio },
                { id: 'directory' as const, label: 'Stations', icon: Heart },
                { id: 'sleep' as const, label: 'Sleep', icon: MoonStar },
              ].map((navItem) => {
                const Icon = navItem.icon;
                const active = activeScreen === navItem.id;
                return (
                  <button
                    key={navItem.id}
                    type="button"
                    onClick={() => setActiveScreen(navItem.id)}
                    className="flex flex-col items-center justify-center gap-0.5 rounded-xl py-1.5 text-[10px] font-semibold transition-colors cursor-pointer"
                    style={{
                      backgroundColor: active
                        ? 'var(--md-primary-container)'
                        : 'transparent',
                      color: active ? 'var(--md-primary)' : phoneTokens.subtle,
                    }}
                  >
                    <Icon className="h-3.5 w-3.5" />
                    {navItem.label}
                  </button>
                );
              })}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
