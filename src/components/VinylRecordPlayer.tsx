import { useEffect, useRef, useState } from 'react';
import { ExternalLink, Pause, Play, Volume2, VolumeX } from 'lucide-react';

const YOUTUBE_VIDEO_ID = 'g-OF7KGyDis';
const YOUTUBE_WATCH_URL = 'https://youtu.be/g-OF7KGyDis?si=x9ZloZAPQvmnPSXN';

interface YTPlayerInstance {
  playVideo: () => void;
  pauseVideo: () => void;
  mute: () => void;
  unMute: () => void;
  setVolume: (vol: number) => void;
  getCurrentTime: () => number;
  getDuration: () => number;
  getPlayerState: () => number;
  destroy: () => void;
}

interface YTGlobal {
  Player: new (
    el: HTMLElement | string,
    opts: {
      height: string | number;
      width: string | number;
      videoId: string;
      playerVars?: Record<string, string | number>;
      events?: {
        onReady?: (e: { target: YTPlayerInstance }) => void;
        onStateChange?: (e: { data: number }) => void;
        onError?: () => void;
      };
    },
  ) => YTPlayerInstance;
  PlayerState: {
    ENDED: number;
    PLAYING: number;
    PAUSED: number;
    BUFFERING: number;
  };
}

declare global {
  interface Window {
    YT?: YTGlobal;
    onYouTubeIframeAPIReady?: () => void;
  }
}

function formatTime(sec: number): string {
  if (!Number.isFinite(sec) || sec <= 0) return '0:00';
  const m = Math.floor(sec / 60);
  const s = Math.floor(sec % 60);
  return `${m}:${String(s).padStart(2, '0')}`;
}

interface VinylRecordPlayerProps {
  isPlaying: boolean;
  onPlayingChange: (playing: boolean) => void;
  playSignal: number;
}

export function VinylRecordPlayer({
  isPlaying,
  onPlayingChange,
  playSignal,
}: VinylRecordPlayerProps) {
  const containerRef = useRef<HTMLDivElement | null>(null);
  const playerRef = useRef<YTPlayerInstance | null>(null);
  const lastSignalRef = useRef(playSignal);
  const [ready, setReady] = useState(false);
  const [embedError, setEmbedError] = useState(false);
  const [muted, setMuted] = useState(false);
  const [volume, setVolume] = useState(75);
  const [elapsed, setElapsed] = useState(0);
  const [duration, setDuration] = useState(0);

  // Load official YouTube IFrame API once
  useEffect(() => {
    let cancelled = false;

    const mountPlayer = () => {
      if (cancelled || !containerRef.current || !window.YT?.Player || playerRef.current) return;
      try {
        playerRef.current = new window.YT.Player(containerRef.current, {
          width: 200,
          height: 200,
          videoId: YOUTUBE_VIDEO_ID,
          playerVars: {
            autoplay: 0,
            controls: 0,
            rel: 0,
            playsinline: 1,
            loop: 1,
            playlist: YOUTUBE_VIDEO_ID,
            modestbranding: 1,
          },
          events: {
            onReady: (e) => {
              if (cancelled) return;
              e.target.setVolume(volume);
              const dur = e.target.getDuration();
              if (dur > 0) setDuration(dur);
              setReady(true);
            },
            onStateChange: (e) => {
              if (cancelled || !window.YT) return;
              if (e.data === window.YT.PlayerState.PLAYING) {
                onPlayingChange(true);
                const dur = playerRef.current?.getDuration() ?? 0;
                if (dur > 0) setDuration(dur);
              } else if (e.data === window.YT.PlayerState.PAUSED) {
                onPlayingChange(false);
              } else if (e.data === window.YT.PlayerState.ENDED) {
                playerRef.current?.playVideo();
              }
            },
            onError: () => {
              if (!cancelled) {
                setEmbedError(true);
                onPlayingChange(false);
              }
            },
          },
        });
      } catch {
        if (!cancelled) setEmbedError(true);
      }
    };

    if (window.YT?.Player) {
      mountPlayer();
    } else {
      const prevCallback = window.onYouTubeIframeAPIReady;
      window.onYouTubeIframeAPIReady = () => {
        prevCallback?.();
        mountPlayer();
      };

      const existing = document.querySelector('script[src="https://www.youtube.com/iframe_api"]');
      if (!existing) {
        const script = document.createElement('script');
        script.src = 'https://www.youtube.com/iframe_api';
        script.async = true;
        script.onerror = () => {
          if (!cancelled) setEmbedError(true);
        };
        document.body.appendChild(script);
      }
    }

    return () => {
      cancelled = true;
      if (playerRef.current) {
        try {
          playerRef.current.destroy();
        } catch {
          // ignore destroy errors
        }
        playerRef.current = null;
      }
    };
  }, []);

  // Poll elapsed time while playing
  useEffect(() => {
    if (!isPlaying) return;
    const id = window.setInterval(() => {
      const p = playerRef.current;
      if (!p) return;
      try {
        setElapsed(p.getCurrentTime());
        const d = p.getDuration();
        if (d > 0) setDuration(d);
      } catch {
        // ignore transient read errors
      }
    }, 500);
    return () => window.clearInterval(id);
  }, [isPlaying]);

  // Respond when the top-bar Play/Pause button toggles playback
  useEffect(() => {
    if (playSignal === lastSignalRef.current) return;
    lastSignalRef.current = playSignal;
    const p = playerRef.current;
    if (!p || !ready) return;
    if (isPlaying) {
      try {
        p.pauseVideo();
      } catch {
        // ignore
      }
      onPlayingChange(false);
    } else {
      try {
        p.unMute();
        p.setVolume(volume);
        setMuted(false);
        p.playVideo();
        onPlayingChange(true);
      } catch {
        setEmbedError(true);
      }
    }
  }, [playSignal, isPlaying, ready, volume, onPlayingChange]);

  const handleTogglePlay = () => {
    if (embedError) return;
    const p = playerRef.current;
    if (!p || !ready) return;
    if (isPlaying) {
      p.pauseVideo();
      onPlayingChange(false);
    } else {
      p.setVolume(volume);
      if (muted) p.mute();
      else p.unMute();
      p.playVideo();
      onPlayingChange(true);
    }
  };

  const handleToggleMute = () => {
    const p = playerRef.current;
    const next = !muted;
    setMuted(next);
    if (!p || !ready) return;
    if (next) p.mute();
    else {
      p.unMute();
      p.setVolume(volume);
    }
  };

  const handleVolumeChange = (val: number) => {
    setVolume(val);
    const p = playerRef.current;
    if (!p || !ready) return;
    p.setVolume(val);
    if (val === 0) {
      setMuted(true);
      p.mute();
    } else if (muted) {
      setMuted(false);
      p.unMute();
    }
  };

  const progressPct = duration > 0 ? Math.min(100, (elapsed / duration) * 100) : 0;

  return (
    <section id="music" className="mx-auto w-full max-w-4xl px-5 py-16 sm:px-8 sm:py-24">
      <div className="mb-10 text-center">
        <p className="text-xs tracking-[0.2em] text-[#e6ad3a]/90 uppercase">Our Holiday Record</p>
        <h2 className="mt-2 font-display text-balance text-3xl font-semibold text-[#faf4e8] sm:text-5xl">
          Spin the Soundtrack
        </h2>
      </div>

      {/* Tactile Turntable Card */}
      <div className="relative mx-auto flex flex-col items-center gap-10 rounded-2xl border border-[#f2a2b3]/22 bg-[#231016] p-7 shadow-[0_24px_70px_rgba(0,0,0,0.48)] sm:flex-row sm:gap-12 sm:p-10">
        {/* Hidden real YouTube IFrame container (200x200 so browser playback works reliably) */}
        <div
          aria-hidden="true"
          className="pointer-events-none absolute right-2 bottom-2 h-[200px] w-[200px] overflow-hidden opacity-0"
        >
          <div ref={containerRef} />
        </div>

        {/* Spinning Vinyl Record & Tonearm */}
        <div className="relative flex h-[230px] w-[230px] shrink-0 items-center justify-center sm:h-[260px] sm:w-[260px]">
          {/* Subtle platter rim glow */}
          <div
            aria-hidden="true"
            className="absolute inset-0 rounded-full border border-[#f2a2b3]/15 bg-[#15090d] shadow-[inset_0_0_24px_rgba(0,0,0,0.8)]"
          />

          {/* Clicking the record itself toggles play/pause */}
          <button
            type="button"
            onClick={handleTogglePlay}
            aria-label={isPlaying ? 'Pause vinyl record' : 'Play vinyl record'}
            className="relative flex h-[212px] w-[212px] items-center justify-center rounded-full shadow-[0_14px_34px_rgba(0,0,0,0.65)] transition-transform duration-200 hover:scale-[1.015] focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#e6ad3a] sm:h-[240px] sm:w-[240px]"
          >
            {/* Rotating grooved vinyl disc */}
            <div
              className="animate-vinyl-spin relative flex h-full w-full items-center justify-center rounded-full"
              style={{
                animationPlayState: isPlaying ? 'running' : 'paused',
                background:
                  'repeating-radial-gradient(circle at center, #141416 0px, #141416 2px, #212124 3px, #111113 4px)',
              }}
            >
              {/* Glossy vinyl sheen highlights */}
              <div
                aria-hidden="true"
                className="pointer-events-none absolute inset-0 rounded-full opacity-45"
                style={{
                  background:
                    'conic-gradient(from 40deg, transparent 0deg, rgba(255,244,220,0.22) 32deg, transparent 68deg, transparent 180deg, rgba(255,244,220,0.18) 216deg, transparent 254deg)',
                }}
              />

              {/* Gold inner run-out ring */}
              <div
                aria-hidden="true"
                className="pointer-events-none absolute h-[96px] w-[96px] rounded-full border border-[#e6ad3a]/35 sm:h-[108px] sm:w-[108px]"
              />

              {/* Vintage Crimson Center Label */}
              <div className="relative flex h-[86px] w-[86px] flex-col items-center justify-center rounded-full border-2 border-[#e6ad3a]/70 bg-gradient-to-br from-[#b43642] via-[#8f222c] to-[#5e141b] px-2 text-center shadow-inner sm:h-[98px] sm:w-[98px]">
                <span className="font-display text-[8px] tracking-[0.14em] text-[#f5dba1] uppercase sm:text-[9px]">
                  Side A · 2027
                </span>
                <span className="mt-0.5 font-display text-[10px] font-semibold leading-tight text-[#faf4e8] sm:text-[11px]">
                  Merry Christmas
                </span>
                {/* Spindle hole */}
                <span
                  aria-hidden="true"
                  className="mt-1.5 block h-3 w-3 rounded-full border border-[#e6ad3a]/70 bg-[#0b1214]"
                />
              </div>
            </div>
          </button>

          {/* Swinging Brass Tonearm */}
          <div
            aria-hidden="true"
            className="pointer-events-none absolute -top-2 right-1 z-20 origin-[16px_16px] transition-transform duration-500 ease-out"
            style={{
              transform: isPlaying ? 'rotate(24deg)' : 'rotate(-6deg)',
            }}
          >
            {/* Pivot base */}
            <div className="h-8 w-8 rounded-full border border-[#e6ad3a]/50 bg-[#2a231c] shadow-lg">
              <div className="m-2 h-4 w-4 rounded-full bg-[#e6ad3a]" />
            </div>
            {/* Arm rod */}
            <div className="mx-auto -mt-1 h-[108px] w-[3px] rounded-full bg-gradient-to-b from-[#f0c766] via-[#d2a341] to-[#8f6a1e] shadow-md sm:h-[122px]" />
            {/* Stylus headshell */}
            <div className="mx-auto -mt-1 h-5 w-3.5 rounded-sm border border-[#e6ad3a]/50 bg-[#1a1714] shadow-md" />
          </div>
        </div>

        {/* Track Info & Controls */}
        <div className="flex w-full min-w-0 flex-1 flex-col text-center sm:text-left">
          <p className="text-xs text-[#c7bfb0]/75">
            {embedError
              ? 'Playback unavailable in embedded player'
              : !ready
                ? 'Loading record...'
                : isPlaying
                  ? 'Now playing · Side A'
                  : 'Paused · Tap play to spin'}
          </p>

          <h3 className="mt-2 font-display text-3xl font-semibold text-[#faf4e8] sm:text-4xl">
            We Wish You a Merry Christmas
          </h3>
          <p className="mt-1 text-sm text-[#d7d1c5]/80">Love to Sing · Holiday Edition</p>

          {/* Subtle progress track */}
          <div className="mt-6">
            <div className="h-1 w-full overflow-hidden rounded-full bg-white/10">
              <div
                className="h-full rounded-full bg-[#e6ad3a] transition-[width] duration-300"
                style={{ width: `${progressPct}%` }}
              />
            </div>
            <div className="mt-1.5 flex items-center justify-between font-mono tabular-nums text-[11px] text-[#c7bfb0]/65">
              <span>{formatTime(elapsed)}</span>
              <span>{duration > 0 ? formatTime(duration) : '--:--'}</span>
            </div>
          </div>

          {/* Primary Controls */}
          <div className="mt-6 flex flex-wrap items-center justify-center gap-4 sm:justify-start">
            <button
              type="button"
              onClick={handleTogglePlay}
              disabled={!ready && !embedError}
              className="inline-flex min-w-[136px] items-center justify-center gap-2 rounded-lg bg-[#e6ad3a] px-5 py-2.5 text-sm font-semibold text-[#111516] transition-colors hover:bg-[#f0bc52] disabled:opacity-50 whitespace-nowrap"
            >
              {isPlaying ? (
                <>
                  <Pause className="h-4 w-4" aria-hidden="true" />
                  <span>Pause</span>
                </>
              ) : (
                <>
                  <Play className="h-4 w-4" aria-hidden="true" />
                  <span>Play Record</span>
                </>
              )}
            </button>

            <div className="flex items-center gap-2">
              <button
                type="button"
                onClick={handleToggleMute}
                aria-label={muted ? 'Unmute record' : 'Mute record'}
                className="flex h-9 w-9 items-center justify-center rounded-lg border border-white/10 bg-[#0b1214] text-[#d7d1c5] transition-colors hover:border-[#e6ad3a]/50 hover:text-[#faf4e8]"
              >
                {muted || volume === 0 ? (
                  <VolumeX className="h-4 w-4" />
                ) : (
                  <Volume2 className="h-4 w-4" />
                )}
              </button>
              <input
                type="range"
                min={0}
                max={100}
                value={muted ? 0 : volume}
                onChange={(e) => handleVolumeChange(Number(e.target.value))}
                aria-label="Volume"
                className="h-1 w-24 cursor-pointer appearance-none rounded-full bg-white/15 accent-[#e6ad3a]"
              />
            </div>
          </div>

          {/* Direct YouTube Link */}
          <div className="mt-6">
            <a
              href={YOUTUBE_WATCH_URL}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-1.5 text-xs text-[#c7bfb0]/75 underline-offset-4 transition-colors hover:text-[#e6ad3a] hover:underline"
            >
              <ExternalLink className="h-3.5 w-3.5" aria-hidden="true" />
              <span>Open song on YouTube</span>
            </a>
          </div>
        </div>
      </div>
    </section>
  );
}
