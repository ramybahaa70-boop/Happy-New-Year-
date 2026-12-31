/**
 * Gentle Web Audio API music-box synthesizer playing a soft celesta arrangement
 * of "We Wish You a Merry Christmas" with zero external audio dependencies.
 */

interface NoteEvent {
  freq: number;
  beats: number;
}

const MELODY: NoteEvent[] = [
  // "We wish you a Merry Christmas"
  { freq: 392.0, beats: 1 }, // G4
  { freq: 523.25, beats: 1 }, // C5
  { freq: 523.25, beats: 0.5 }, // C5
  { freq: 587.33, beats: 0.5 }, // D5
  { freq: 523.25, beats: 0.5 }, // C5
  { freq: 493.88, beats: 0.5 }, // B4
  { freq: 440.0, beats: 1 }, // A4
  { freq: 440.0, beats: 1 }, // A4

  // "We wish you a Merry Christmas"
  { freq: 440.0, beats: 1 }, // A4
  { freq: 587.33, beats: 1 }, // D5
  { freq: 587.33, beats: 0.5 }, // D5
  { freq: 659.25, beats: 0.5 }, // E5
  { freq: 587.33, beats: 0.5 }, // D5
  { freq: 523.25, beats: 0.5 }, // C5
  { freq: 493.88, beats: 1 }, // B4
  { freq: 392.0, beats: 1 }, // G4

  // "We wish you a Merry Christmas"
  { freq: 392.0, beats: 1 }, // G4
  { freq: 659.25, beats: 1 }, // E5
  { freq: 659.25, beats: 0.5 }, // E5
  { freq: 698.46, beats: 0.5 }, // F5
  { freq: 659.25, beats: 0.5 }, // E5
  { freq: 587.33, beats: 0.5 }, // D5
  { freq: 523.25, beats: 1 }, // C5
  { freq: 440.0, beats: 1 }, // A4

  // "And a Happy New Year"
  { freq: 392.0, beats: 0.5 }, // G4
  { freq: 392.0, beats: 0.5 }, // G4
  { freq: 440.0, beats: 1 }, // A4
  { freq: 587.33, beats: 1 }, // D5
  { freq: 493.88, beats: 1 }, // B4
  { freq: 523.25, beats: 2.5 }, // C5
  { freq: 0, beats: 1.5 }, // Rest before loop
];

class HolidayMusicBox {
  private ctx: AudioContext | null = null;
  private timerId: number | null = null;
  private noteIndex = 0;
  private isPlaying = false;

  private ensureContext(): AudioContext | null {
    if (typeof window === 'undefined') return null;
    if (!this.ctx) {
      const AudioCtx = window.AudioContext || (window as unknown as { webkitAudioContext: typeof AudioContext }).webkitAudioContext;
      if (!AudioCtx) return null;
      this.ctx = new AudioCtx();
    }
    if (this.ctx.state === 'suspended') {
      void this.ctx.resume();
    }
    return this.ctx;
  }

  private playTone(freq: number, durationSec: number) {
    if (!freq || !this.ctx) return;
    const now = this.ctx.currentTime;

    const osc = this.ctx.createOscillator();
    const harmonic = this.ctx.createOscillator();
    const gain = this.ctx.createGain();
    const harmonicGain = this.ctx.createGain();

    osc.type = 'sine';
    osc.frequency.setValueAtTime(freq, now);

    harmonic.type = 'triangle';
    harmonic.frequency.setValueAtTime(freq * 2, now);

    gain.gain.setValueAtTime(0.0001, now);
    gain.gain.exponentialRampToValueAtTime(0.09, now + 0.015);
    gain.gain.exponentialRampToValueAtTime(0.0001, now + durationSec * 1.8);

    harmonicGain.gain.setValueAtTime(0.0001, now);
    harmonicGain.gain.exponentialRampToValueAtTime(0.018, now + 0.01);
    harmonicGain.gain.exponentialRampToValueAtTime(0.0001, now + durationSec * 0.9);

    osc.connect(gain);
    harmonic.connect(harmonicGain);
    harmonicGain.connect(gain);
    gain.connect(this.ctx.destination);

    osc.start(now);
    harmonic.start(now);
    osc.stop(now + durationSec * 1.9);
    harmonic.stop(now + durationSec * 1.0);
  }

  private scheduleNext = () => {
    if (!this.isPlaying) return;
    const beatMs = 460;
    const event = MELODY[this.noteIndex];
    const durationMs = event.beats * beatMs;

    if (event.freq > 0) {
      this.playTone(event.freq, durationMs / 1000);
    }

    this.noteIndex = (this.noteIndex + 1) % MELODY.length;
    this.timerId = window.setTimeout(this.scheduleNext, durationMs);
  };

  start() {
    if (this.isPlaying) return;
    const ctx = this.ensureContext();
    if (!ctx) return;
    this.isPlaying = true;
    this.scheduleNext();
  }

  stop() {
    this.isPlaying = false;
    if (this.timerId !== null) {
      window.clearTimeout(this.timerId);
      this.timerId = null;
    }
  }

  toggle(): boolean {
    if (this.isPlaying) {
      this.stop();
      return false;
    }
    this.start();
    return true;
  }
}

export const musicBox = new HolidayMusicBox();
