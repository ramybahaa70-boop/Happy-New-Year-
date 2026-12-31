import { useState } from 'react';
import { ImagePlus, Lock, Volume2, VolumeX } from 'lucide-react';
import { CelebrationShimmer } from './components/CelebrationShimmer';
import { ChristmasTree, type LightMode } from './components/ChristmasTree';
import { GreetingLetter } from './components/GreetingLetter';
import { LockGate } from './components/LockGate';
import { PhotoLightbox } from './components/PhotoLightbox';
import { PhotoManagerDrawer } from './components/PhotoManagerDrawer';
import { SnowfallCanvas } from './components/SnowfallCanvas';
import { VinylRecordPlayer } from './components/VinylRecordPlayer';
import {
  DEFAULT_MEMORIES,
  GIFT_CONFIG,
  MEMORIES_STORAGE_KEY,
  UNLOCK_STORAGE_KEY,
  type TreeMemory,
} from './data/memories';

function loadInitialMemories(): TreeMemory[] {
  try {
    const raw = localStorage.getItem(MEMORIES_STORAGE_KEY);
    if (!raw) return DEFAULT_MEMORIES;
    const parsed = JSON.parse(raw) as TreeMemory[];
    if (!Array.isArray(parsed) || parsed.length !== DEFAULT_MEMORIES.length) {
      return DEFAULT_MEMORIES;
    }
    return parsed.map((item, idx) => ({
      ...DEFAULT_MEMORIES[idx],
      ...item,
      position: DEFAULT_MEMORIES[idx].position,
      tilt: DEFAULT_MEMORIES[idx].tilt,
      ribbonColor: DEFAULT_MEMORIES[idx].ribbonColor,
      motif: DEFAULT_MEMORIES[idx].motif,
      objectPosition: item.objectPosition ?? DEFAULT_MEMORIES[idx].objectPosition,
      videoUrl: item.imageUrl ? undefined : (item.videoUrl ?? DEFAULT_MEMORIES[idx].videoUrl),
      posterUrl: item.imageUrl ? undefined : (item.posterUrl ?? DEFAULT_MEMORIES[idx].posterUrl),
    }));
  } catch {
    return DEFAULT_MEMORIES;
  }
}

export default function App() {
  const [unlocked, setUnlocked] = useState<boolean>(() => {
    try {
      return sessionStorage.getItem(UNLOCK_STORAGE_KEY) === 'true';
    } catch {
      return false;
    }
  });
  const [celebrating, setCelebrating] = useState(false);
  const [memories, setMemories] = useState<TreeMemory[]>(loadInitialMemories);
  const [lightMode, setLightMode] = useState<LightMode>('twinkle');
  const [lightboxId, setLightboxId] = useState<string | null>(null);
  const [drawerOpen, setDrawerOpen] = useState(false);
  const [drawerFocusId, setDrawerFocusId] = useState<string | null>(null);
  const [musicPlaying, setMusicPlaying] = useState(false);
  const [playSignal, setPlaySignal] = useState(0);
  const [storageWarning, setStorageWarning] = useState<string | null>(null);

  const persistMemories = (next: TreeMemory[]) => {
    setMemories(next);
    try {
      localStorage.setItem(MEMORIES_STORAGE_KEY, JSON.stringify(next));
      setStorageWarning(null);
    } catch {
      setStorageWarning('Browser storage is full. Try removing or using a smaller image.');
    }
  };

  const handleUnlock = () => {
    setUnlocked(true);
    setCelebrating(true);
    try {
      sessionStorage.setItem(UNLOCK_STORAGE_KEY, 'true');
    } catch {
      // ignore storage errors
    }
    window.setTimeout(() => setCelebrating(false), 3800);
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const handleLockAgain = () => {
    setMusicPlaying(false);
    setUnlocked(false);
    try {
      sessionStorage.removeItem(UNLOCK_STORAGE_KEY);
    } catch {
      // ignore storage errors
    }
  };

  const handleToggleMusic = () => {
    setPlaySignal((s) => s + 1);
    document.getElementById('music')?.scrollIntoView({ behavior: 'smooth', block: 'center' });
  };

  const handleUpdateMemory = (id: string, patch: Partial<TreeMemory>) => {
    const next = memories.map((m) => (m.id === id ? { ...m, ...patch } : m));
    persistMemories(next);
  };

  const handleResetMemories = () => {
    persistMemories(DEFAULT_MEMORIES);
  };

  const openManagerFor = (id: string | null) => {
    setDrawerFocusId(id);
    setDrawerOpen(true);
  };

  const filledCount = memories.filter((m) => Boolean(m.imageUrl || m.videoUrl)).length;

  return (
    <div className="relative min-h-screen bg-[#0b1214] text-[#f4f1ea]">
      <SnowfallCanvas intensity={unlocked ? 'subtle' : 'normal'} />
      <CelebrationShimmer active={celebrating} />

      {!unlocked ? (
        <LockGate onUnlock={handleUnlock} />
      ) : (
        <>
          {/* Clean 3-zone Top Bar Contract */}
          <header className="sticky top-0 z-30 border-b border-white/10 bg-[#0b1214]/88 backdrop-blur-md">
            <div className="mx-auto flex max-w-6xl items-center justify-between gap-8 px-5 py-3.5 sm:px-8">
              <a
                href="#top"
                className="font-display text-xl font-semibold tracking-tight text-[#faf4e8] whitespace-nowrap shrink-0 sm:text-2xl"
              >
                For My Sister
              </a>

              <nav
                aria-label="Primary sections"
                className="hidden items-center gap-6 text-sm text-[#d7d1c5]/85 md:flex"
              >
                <a
                  href="#tree"
                  className="transition-colors hover:text-[#faf4e8] whitespace-nowrap shrink-0"
                >
                  Tree
                </a>
                <a
                  href="#music"
                  className="transition-colors hover:text-[#faf4e8] whitespace-nowrap shrink-0"
                >
                  Music
                </a>
                <a
                  href="#letter"
                  className="transition-colors hover:text-[#faf4e8] whitespace-nowrap shrink-0"
                >
                  Letter
                </a>
                <button
                  type="button"
                  onClick={() => openManagerFor(null)}
                  className="transition-colors hover:text-[#faf4e8] whitespace-nowrap shrink-0"
                >
                  Add Photos
                </button>
              </nav>

              <div className="flex items-center gap-3 shrink-0">
                <button
                  type="button"
                  onClick={handleToggleMusic}
                  aria-label={musicPlaying ? 'Mute holiday music' : 'Play holiday music'}
                  className="inline-flex items-center gap-2 rounded-lg bg-[#e6ad3a] px-4 py-2 text-xs font-semibold text-[#111516] transition-colors hover:bg-[#f0bc52] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#e6ad3a] whitespace-nowrap shrink-0"
                >
                  {musicPlaying ? (
                    <Volume2 className="h-3.5 w-3.5" aria-hidden="true" />
                  ) : (
                    <VolumeX className="h-3.5 w-3.5" aria-hidden="true" />
                  )}
                  <span>{musicPlaying ? 'Music On' : 'Play Music'}</span>
                </button>
              </div>
            </div>
          </header>

          <main id="top" className="relative z-20">
            {/* Hero + Interactive Christmas Tree */}
            <section
              id="tree"
              className="relative overflow-hidden px-5 pt-12 pb-16 sm:px-8 sm:pt-16 sm:pb-24"
            >
              {/* Soft background ambient texture */}
              <div
                aria-hidden="true"
                className="pointer-events-none absolute inset-0 bg-[radial-gradient(ellipse_at_50%_18%,rgba(230,173,58,0.12),rgba(24,70,56,0.14)_38%,transparent_64%)]"
              />

              <div className="relative mx-auto max-w-5xl text-center">
                <p className="text-xs tracking-[0.22em] text-[#e6ad3a]/90 uppercase">
                  {GIFT_CONFIG.heroEyebrow}
                </p>
                <h1 className="mx-auto mt-3 max-w-3xl font-display text-balance text-4xl font-semibold tracking-tight text-[#faf4e8] sm:text-6xl">
                  {GIFT_CONFIG.heroTitle}
                </h1>
                <p className="mx-auto mt-4 max-w-xl text-sm leading-relaxed text-[#d7d1c5]/85 sm:text-base">
                  {GIFT_CONFIG.heroSubtitle}
                </p>

                {storageWarning && (
                  <p role="alert" className="mt-3 text-xs text-[#f09ca3]">
                    {storageWarning}
                  </p>
                )}

                {/* Tree Controls Toolbar */}
                <div className="mt-8 flex flex-wrap items-center justify-center gap-3">
                  <div
                    role="group"
                    aria-label="Tree light mode"
                    className="inline-flex items-center gap-1 rounded-lg border border-white/10 bg-[#121e21] p-1"
                  >
                    {(['twinkle', 'steady', 'off'] as LightMode[]).map((mode) => (
                      <button
                        key={mode}
                        type="button"
                        onClick={() => setLightMode(mode)}
                        className={`rounded-md px-3.5 py-1.5 text-xs font-medium capitalize transition-colors whitespace-nowrap shrink-0 ${
                          lightMode === mode
                            ? 'bg-[#e6ad3a] text-[#111516]'
                            : 'text-[#d7d1c5]/80 hover:text-[#faf4e8]'
                        }`}
                      >
                        {mode === 'twinkle' ? 'Twinkle' : mode === 'steady' ? 'Steady' : 'Lights Off'}
                      </button>
                    ))}
                  </div>

                  <button
                    type="button"
                    onClick={() => openManagerFor(null)}
                    className="inline-flex items-center gap-1.5 rounded-lg border border-white/15 bg-[#121e21] px-4 py-2 text-xs font-medium text-[#faf4e8] transition-colors hover:border-[#e6ad3a]/60 hover:bg-[#162529] whitespace-nowrap shrink-0"
                  >
                    <ImagePlus className="h-3.5 w-3.5 text-[#e6ad3a]" aria-hidden="true" />
                    <span>Manage Photos ({filledCount}/8)</span>
                  </button>
                </div>

                {/* Sculpted Photo Christmas Tree */}
                <div className="mt-10 sm:mt-12">
                  <ChristmasTree
                    memories={memories}
                    lightMode={lightMode}
                    onSelectMemory={(mem) => setLightboxId(mem.id)}
                    onQuickUpload={(id) => openManagerFor(id)}
                  />
                </div>

                <p className="mt-6 text-xs text-[#c7bfb0]/70">
                  Tap any ornament on the tree to view the memory full-size.
                </p>
              </div>
            </section>

            {/* Hairline divider */}
            <div className="mx-auto max-w-5xl border-t border-white/10" />

            {/* Spinning Vinyl Record Player */}
            <VinylRecordPlayer
              isPlaying={musicPlaying}
              onPlayingChange={setMusicPlaying}
              playSignal={playSignal}
            />

            {/* Hairline divider */}
            <div className="mx-auto max-w-5xl border-t border-white/10" />

            {/* English Christmas & New Year Greeting Letter */}
            <GreetingLetter />
          </main>

          {/* Quiet Footer */}
          <footer className="relative z-20 border-t border-white/10 px-5 py-10 sm:px-8">
            <div className="mx-auto flex max-w-6xl flex-col items-center justify-between gap-4 text-xs text-[#c7bfb0]/70 sm:flex-row">
              <p>Made with love by your brother for Christmas &amp; New Year 2027</p>
              <div className="flex items-center gap-6">
                <a
                  href="/For_My_Sister_2027.pdf"
                  download="For_My_Sister_2027.pdf"
                  className="transition-colors hover:text-[#faf4e8]"
                >
                  Download PDF Card
                </a>
                <button
                  type="button"
                  onClick={() => openManagerFor(null)}
                  className="transition-colors hover:text-[#faf4e8]"
                >
                  Manage Photos
                </button>
                <button
                  type="button"
                  onClick={handleLockAgain}
                  className="inline-flex items-center gap-1.5 transition-colors hover:text-[#faf4e8]"
                >
                  <Lock className="h-3.5 w-3.5" aria-hidden="true" />
                  <span>Lock Gift</span>
                </button>
              </div>
            </div>
          </footer>

          <PhotoLightbox
            memories={memories}
            activeId={lightboxId}
            onClose={() => setLightboxId(null)}
            onNavigate={(id) => setLightboxId(id)}
            onEditPhoto={(id) => openManagerFor(id)}
          />

          <PhotoManagerDrawer
            open={drawerOpen}
            focusId={drawerFocusId}
            memories={memories}
            onClose={() => {
              setDrawerOpen(false);
              setDrawerFocusId(null);
            }}
            onUpdateMemory={handleUpdateMemory}
            onResetAll={handleResetMemories}
          />
        </>
      )}
    </div>
  );
}
