import { type ClipboardEvent, type KeyboardEvent, useEffect, useRef, useState } from 'react';
import { ArrowRight, Clock, Lock } from 'lucide-react';
import { GIFT_CONFIG } from '../data/memories';

interface LockGateProps {
  onUnlock: () => void;
}

interface TimeRemaining {
  days: number;
  hours: number;
  minutes: number;
  seconds: number;
  reached: boolean;
}

function getTimeRemaining(targetIso: string): TimeRemaining {
  const diff = new Date(targetIso).getTime() - Date.now();
  if (diff <= 0) {
    return { days: 0, hours: 0, minutes: 0, seconds: 0, reached: true };
  }
  const days = Math.floor(diff / (1000 * 60 * 60 * 24));
  const hours = Math.floor((diff / (1000 * 60 * 60)) % 24);
  const minutes = Math.floor((diff / (1000 * 60)) % 60);
  const seconds = Math.floor((diff / 1000) % 60);
  return { days, hours, minutes, seconds, reached: false };
}

export function LockGate({ onUnlock }: LockGateProps) {
  const [digits, setDigits] = useState<string[]>(['', '', '', '']);
  const [error, setError] = useState<string | null>(null);
  const [shaking, setShaking] = useState(false);
  const [countdown, setCountdown] = useState<TimeRemaining>(() =>
    getTimeRemaining(GIFT_CONFIG.unlockDate),
  );
  const inputRefs = useRef<Array<HTMLInputElement | null>>([]);

  useEffect(() => {
    const id = window.setInterval(() => {
      setCountdown(getTimeRemaining(GIFT_CONFIG.unlockDate));
    }, 1000);
    return () => window.clearInterval(id);
  }, []);

  const verifyCode = (code: string) => {
    if (code === GIFT_CONFIG.passcode) {
      setError(null);
      onUnlock();
      return;
    }

    setError('That passcode does not match. Please try again.');
    setShaking(true);
    window.setTimeout(() => setShaking(false), 420);
    setDigits(['', '', '', '']);
    inputRefs.current[0]?.focus();
  };

  const handleChange = (index: number, raw: string) => {
    const clean = raw.replace(/\D/g, '').slice(-1);
    const next = [...digits];
    next[index] = clean;
    setDigits(next);
    setError(null);

    if (clean && index < 3) {
      inputRefs.current[index + 1]?.focus();
    }

    if (next.every((d) => d !== '')) {
      verifyCode(next.join(''));
    }
  };

  const handleKeyDown = (index: number, e: KeyboardEvent<HTMLInputElement>) => {
    if (e.key === 'Backspace' && !digits[index] && index > 0) {
      inputRefs.current[index - 1]?.focus();
    }
    if (e.key === 'Enter' && digits.every((d) => d !== '')) {
      verifyCode(digits.join(''));
    }
  };

  const handlePaste = (e: ClipboardEvent<HTMLInputElement>) => {
    e.preventDefault();
    const pasted = e.clipboardData.getData('text').replace(/\D/g, '').slice(0, 4);
    if (!pasted) return;
    const next = ['', '', '', ''];
    for (let i = 0; i < pasted.length; i++) {
      next[i] = pasted[i];
    }
    setDigits(next);
    if (pasted.length === 4) {
      verifyCode(pasted);
    } else {
      inputRefs.current[Math.min(pasted.length, 3)]?.focus();
    }
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    const code = digits.join('');
    if (code.length < 4) {
      setError('Enter all 4 digits to unlock your gift.');
      return;
    }
    verifyCode(code);
  };

  const units = [
    { label: 'Days', value: String(countdown.days).padStart(2, '0') },
    { label: 'Hours', value: String(countdown.hours).padStart(2, '0') },
    { label: 'Mins', value: String(countdown.minutes).padStart(2, '0') },
    { label: 'Secs', value: String(countdown.seconds).padStart(2, '0') },
  ];

  return (
    <section className="relative flex min-h-screen w-full items-center justify-center overflow-hidden px-5 py-12">
      {/* Candlelit holiday room backdrop */}
      <div className="pointer-events-none fixed inset-0 z-0">
        <img
          src={GIFT_CONFIG.backdropImage}
          alt="Candlelit winter room on New Year's Eve"
          referrerPolicy="no-referrer"
          className="h-full w-full object-cover object-center opacity-42"
        />
        <div className="absolute inset-0 bg-gradient-to-b from-[#0b1214]/84 via-[#0b1214]/76 to-[#070d0e]/95" />
        <div className="absolute inset-0 bg-[radial-gradient(circle_at_50%_38%,rgba(230,173,58,0.12),transparent_62%)]" />
      </div>

      <div className="relative z-20 mx-auto w-full max-w-xl text-center">
        <p className="mb-3 text-xs tracking-[0.22em] text-[#e6ad3a]/90 uppercase">
          Christmas &amp; New Year 2027 · For My Sister
        </p>

        <h1 className="font-display text-balance text-4xl font-semibold tracking-tight text-[#faf4e8] sm:text-6xl">
          Happy New Year, Sister
        </h1>

        <p className="mx-auto mt-4 max-w-md text-sm leading-relaxed text-[#d7d1c5]/85 sm:text-base">
          A private tree of our favorite memories and a letter written just for you, counting down
          to the first moments of 2027.
        </p>

        {/* Live Midnight Countdown */}
        {!countdown.reached && (
          <div className="mx-auto mt-8 max-w-md rounded-xl border border-[#e6ad3a]/25 bg-[#0f191c]/82 px-5 py-4 backdrop-blur-sm">
            <div className="mb-3 flex items-center justify-center gap-1.5 text-[11px] tracking-[0.16em] text-[#e6ad3a]/85 uppercase">
              <Clock className="h-3.5 w-3.5" aria-hidden="true" />
              <span>Countdown to January 1, 2027</span>
            </div>
            <div className="grid grid-cols-4 gap-2 sm:gap-3">
              {units.map((u) => (
                <div key={u.label} className="rounded-lg bg-[#0b1214]/80 py-2.5">
                  <div className="font-mono tabular-nums text-2xl font-medium text-[#faf4e8] sm:text-3xl">
                    {u.value}
                  </div>
                  <div className="mt-0.5 text-[10px] tracking-[0.14em] text-[#c7bfb0]/70 uppercase">
                    {u.label}
                  </div>
                </div>
              ))}
            </div>
          </div>
        )}

        {/* Passcode Gate */}
        <form onSubmit={handleSubmit} className="mx-auto mt-8 max-w-sm">
          <div className="mb-3 flex items-center justify-center gap-2 text-xs text-[#d7d1c5]/80">
            <Lock className="h-3.5 w-3.5 text-[#e6ad3a]" aria-hidden="true" />
            <span>Enter your 4-digit passcode</span>
          </div>

          <div
            className={`flex items-center justify-center gap-3 ${shaking ? 'animate-shake' : ''}`}
          >
            {digits.map((digit, i) => (
              <input
                key={i}
                ref={(el) => {
                  inputRefs.current[i] = el;
                }}
                type="password"
                inputMode="numeric"
                maxLength={1}
                autoComplete="one-time-code"
                aria-label={`Passcode digit ${i + 1}`}
                value={digit}
                onChange={(e) => handleChange(i, e.target.value)}
                onKeyDown={(e) => handleKeyDown(i, e)}
                onPaste={handlePaste}
                className="font-mono h-14 w-13 rounded-xl border border-white/15 bg-[#121e21]/90 text-center text-2xl font-medium text-[#faf4e8] transition-colors focus:border-[#e6ad3a] focus:bg-[#162529] focus:outline-none focus-visible:ring-2 focus-visible:ring-[#e6ad3a]/50 sm:h-16 sm:w-15"
              />
            ))}
          </div>

          {error && (
            <p role="alert" className="mt-3 text-xs text-[#f09ca3]">
              {error}
            </p>
          )}

          <button
            type="submit"
            className="mt-6 inline-flex w-full items-center justify-center gap-2 rounded-lg bg-[#e6ad3a] px-6 py-3 text-sm font-semibold text-[#111516] shadow-[0_10px_28px_rgba(230,173,58,0.28)] transition-colors hover:bg-[#f0bc52] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#e6ad3a] sm:w-auto sm:min-w-[190px]"
          >
            <span>Unlock Your Gift</span>
            <ArrowRight className="h-4 w-4" aria-hidden="true" />
          </button>
        </form>

        <p className="mt-9 text-xs text-[#c7bfb0]/65">
          Made with love by your brother · Christmas &amp; New Year 2027
        </p>
      </div>
    </section>
  );
}
