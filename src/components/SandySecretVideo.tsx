import { type FormEvent, useState } from 'react';
import { Lock, Unlock } from 'lucide-react';

const ACCEPTED_CODES = new Set(['20/8/2026', '20/08/2026']);

export function SandySecretVideo() {
  const [input, setInput] = useState('');
  const [unlocked, setUnlocked] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [shaking, setShaking] = useState(false);

  const handleSubmit = (e: FormEvent) => {
    e.preventDefault();
    const cleaned = input.trim();
    if (ACCEPTED_CODES.has(cleaned)) {
      setError(null);
      setUnlocked(true);
      return;
    }

    setError('الباسورد غير صحيح، جربي تاني.');
    setShaking(true);
    window.setTimeout(() => setShaking(false), 420);
  };

  return (
    <section id="sandy-secret" className="mx-auto w-full max-w-3xl px-5 py-16 sm:px-8 sm:py-24">
      <div className="text-center" dir="rtl">
        <p className="text-xs tracking-[0.14em] text-[#e6ad3a]/90">مفاجأة خاصة</p>
        <h2 className="mt-2 text-balance font-sans text-3xl font-bold text-[#faf4e8] sm:text-5xl">
          الي حبيبتي sandy❣️
        </h2>
      </div>

      <div className="mx-auto mt-10 w-full max-w-sm">
        {!unlocked ? (
          <form
            onSubmit={handleSubmit}
            className="rounded-2xl border border-[#f2a2b3]/25 bg-[#231016] p-7 text-center shadow-[0_24px_70px_rgba(0,0,0,0.5)] sm:p-8"
          >
            <div className="mx-auto flex h-14 w-14 items-center justify-center rounded-full border border-[#f2a2b3]/35 bg-[#160a0e] text-[#e05d78]">
              <Lock className="h-6 w-6" aria-hidden="true" />
            </div>

            <p dir="rtl" className="mt-4 text-sm leading-relaxed text-[#e6d5d8]/85">
              اكتبي الباسورد عشان الفيديو يفتح
            </p>

            <div className={`mt-5 ${shaking ? 'animate-shake' : ''}`}>
              <input
                type="password"
                inputMode="text"
                autoComplete="off"
                value={input}
                onChange={(e) => {
                  setInput(e.target.value);
                  setError(null);
                }}
                placeholder="DD/M/YYYY"
                aria-label="Secret video passcode"
                className="font-mono w-full rounded-xl border border-[#f2a2b3]/30 bg-[#160a0e] px-4 py-3 text-center text-lg tracking-wider text-[#faf4ec] placeholder:text-[#b2999f]/70 focus:border-[#e6ad3a] focus:outline-none focus-visible:ring-2 focus-visible:ring-[#e6ad3a]/50"
              />
            </div>

            {error && (
              <p role="alert" dir="rtl" className="mt-3 text-xs text-[#f6aab8]">
                {error}
              </p>
            )}

            <button
              type="submit"
              className="mt-5 inline-flex w-full items-center justify-center gap-2 rounded-lg bg-gradient-to-r from-[#b83249] to-[#d04960] px-6 py-3 text-sm font-semibold text-[#faf4ec] shadow-[0_8px_22px_rgba(184,50,73,0.3)] transition-colors hover:from-[#c93c54] hover:to-[#dc566d] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#e6ad3a]"
            >
              <Unlock className="h-4 w-4" aria-hidden="true" />
              <span>افتحي الفيديو</span>
            </button>
          </form>
        ) : (
          <div className="animate-letter-unfold overflow-hidden rounded-2xl border border-[#f2a2b3]/30 bg-[#231016] p-2.5 shadow-[0_24px_70px_rgba(0,0,0,0.55)]">
            <div className="relative aspect-[9/16] w-full overflow-hidden rounded-xl bg-black">
              <video
                src="/assets/aistudio/VID_20261231_144222_940_5c6f473a.mp4"
                poster="/assets/aistudio/poster_sandy_secret.jpg"
                controls
                autoPlay
                playsInline
                aria-label="الي حبيبتي sandy"
                className="h-full w-full object-contain"
              />
            </div>
            <div className="mt-3 flex items-center justify-between px-2 pb-1 text-xs text-[#c7bfb0]/80">
              <span>20/8/2026</span>
              <button
                type="button"
                onClick={() => {
                  setUnlocked(false);
                  setInput('');
                }}
                className="inline-flex items-center gap-1 transition-colors hover:text-[#faf4e8]"
              >
                <Lock className="h-3 w-3" aria-hidden="true" />
                <span>قفل تاني</span>
              </button>
            </div>
          </div>
        )}
      </div>
    </section>
  );
}
