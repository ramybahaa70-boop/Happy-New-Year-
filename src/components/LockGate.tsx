import { type ClipboardEvent, type KeyboardEvent, useEffect, useRef, useState } from 'react';
import { ArrowRight, Clock, Lock } from 'lucide-react';
import { GIFT_CONFIG } from '../data/memories';

interface CountdownParts {
  days: number;
  hours: number;
  minutes: number;
  seconds: number;
  isUnlockedByTime: boolean;
}

function getCountdown(target: Date): CountdownParts {
  const diff = target.getTime() - Date.now();
  if (diff <= 0) {
    return { days: 0, hours: 0, minutes: 0, seconds: 0, isUnlockedByTime: true };
  }
  const totalSeconds = Math.floor(diff / 1000);
  const days = Math.floor(totalSeconds / 86400);
  const hours = Math.floor((totalSeconds % 86400) / 3600);
  const minutes = Math.floor((totalSeconds % 3600) / 60);
  const seconds = totalSeconds % 60;
  return { days, hours, minutes, seconds, isUnlockedByTime: false };
}

function pad2(n: number): string {
  return String(n).padStart(2, '0');
}

interface LockGateProps {
  onUnlock: () => void;
}

export function LockGate({ onUnlock }: LockGateProps) {
  const [countdown, setCountdown] = useState<CountdownParts>(() =>
    getCountdown(GIFT_CONFIG.unlockDate),
  );
  const [digits, setDigits] = useState<string[]>(['', '', '', '']);
  const [error, setError] = useState<string | null>(null);
  const [shaking, setShaking] = useState(false);
  const [passcodeVerifiedBeforeMidnight, setPasscodeVerifiedBeforeMidnight] = useState(false);
  const inputRefs = useRef<Array<HTMLInputElement | null>>([]);

  useEffect(() => {
    const id = window.setInterval(() => {
      setCountdown(getCountdown(GIFT_CONFIG.unlockDate));
    }, 1000);
    return () => window.clearInterval(id);
  }, []);

  useEffect(() => {
    // Auto-unlock smoothly if visitor had already typed the right passcode and midnight arrives
    if (passcodeVerifiedBeforeMidnight && countdown.isUnlockedByTime) {
      onUnlock();
    }
  }, [countdown.isUnlockedByTime, passcodeVerifiedBeforeMidnight, onUnlock]);

  const verifyCode = (code: string) => {
    if (code === GIFT_CONFIG.passcode) {
      setError(null);
      if (countdown.isUnlockedByTime) {
        onUnlock();
      } else {
        setPasscodeVerifiedBeforeMidnight(true);
      }
      return;
    }

    setPasscodeVerifiedBeforeMidnight(false);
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

  return (
    <section className="relative flex min-h-screen w-full items-center justify-center overflow-hidden px-5 py-12">
      {/* Moody candlelit holiday room backdrop */}
      <div className="pointer-events-none fixed inset-0 z-0">
        <img
          src={GIFT_CONFIG.backdropImage}
          alt="Candlelit winter room on New Year's Eve"
          referrerPolicy="no-referrer"
          className="h-full w-full object-cover object-center opacity-50"
        />
        <div className="absolute inset-0 bg-gradient-to-b from-[#081012]/80 via-[#0b1214]/72 to-[#080d0f]/94" />
        <div className="absolute inset-0 bg-[radial-gradient(circle_at_50%_40%,rgba(230,173,58,0.14),transparent_60%)]" />
      </div>

      <div className="relative z-20 mx-auto w-full max-w-xl text-center">
        <p className="mb-3 text-xs tracking-[0.22em] text-[#e6ad3a]/90 uppercase">
          Private Holiday Gift · For My Sister
        </p>

        <h1 className="font-display text-balance text-4xl font-semibold tracking-tight text-[#faf4e8] sm:text-6xl">
          {countdown.isUnlockedByTime ? 'It Is Midnight. Happy 2027.' : 'Sealed Until Midnight'}
        </h1>

        <p className="mx-auto mt-4 max-w-md text-sm leading-relaxed text-[#d7d1c5]/85 sm:text-base">
          {countdown.isUnlockedByTime
            ? 'The clock has struck twelve on January 1, 2027. Enter your 4-digit passcode to light the tree and read your letter.'
            : 'A Christmas tree hung with our favorite moments and a letter for you will open at 12:00 AM on January 1, 2027.'}
        </p>

        {/* Live countdown strip */}
        {!countdown.isUnlockedByTime && (
          <div
            className="mx-auto mt-8 grid max-w-md grid-cols-4 gap-3 border-y border-[#e6ad3a]/20 py-5"
            aria-label="Countdown to January 1, 2027 midnight"
          >
            {[
              { label: 'Days', value: pad2(countdown.days) },
              { label: 'Hours', value: pad2(countdown.hours) },
              { label: 'Minutes', value: pad2(countdown.minutes) },
              { label: 'Seconds', value: pad2(countdown.seconds) },
            ].map((item) => (
              <div key={item.label} className="flex flex-col items-center">
                <span className="font-mono tabular-nums text-2xl font-medium text-[#faf4e8] sm:text-4xl">
                  {item.value}
                </span>
                <span className="mt-1 text-xs text-[#c7bfb0]/75">{item.label}</span>
              </div>
            ))}
          </div>
        )}

        {/* Passcode Gate */}
        <form onSubmit={handleSubmit} className="mx-auto mt-9 max-w-sm">
          <div className="mb-3 flex items-center justify-center gap-2 text-xs text-[#d7d1c5]/80">
            <Lock className="h-3.5 w-3.5 text-[#e6ad3a]" aria-hidden="true" />
            <span>Enter the 4-digit passcode</span>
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
                className="font-mono h-14 w-13 rounded-xl border border-[#e6ad3a]/25 bg-[#121d20]/85 text-center text-2xl font-medium text-[#faf4e8] transition-colors focus:border-[#e6ad3a] focus:bg-[#162528] focus:outline-none focus-visible:ring-2 focus-visible:ring-[#e6ad3a]/50 sm:h-16 sm:w-15"
              />
            ))}
          </div>

          {error && (
            <p role="alert" className="mt-3 text-xs text-[#f09ca3]">
              {error}
            </p>
          )}

          {passcodeVerifiedBeforeMidnight && !countdown.isUnlockedByTime ? (
            <div className="animate-msg-in mt-6 rounded-2xl border border-[#e6ad3a]/30 bg-[#121d20]/90 p-5 text-center">
              <div className="flex items-center justify-center gap-2 text-sm font-medium text-[#e6ad3a]">
                <Clock className="h-4 w-4" aria-hidden="true" />
                <span>Passcode accepted · Sealed until midnight</span>
              </div>
              <p className="mt-2 text-xs leading-relaxed text-[#d7d1c5]/85">
                This gift cannot be opened early. Leave this page open and it will unlock
                automatically at 12:00 AM on January 1, 2027.
              </p>
            </div>
          ) : (
            <button
              type="submit"
              className="mt-6 inline-flex w-full items-center justify-center gap-2 rounded-lg bg-[#e6ad3a] px-6 py-3 text-sm font-semibold text-[#111516] transition-colors hover:bg-[#f0bc52] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#e6ad3a] sm:w-auto sm:min-w-[190px]"
            >
              <span>Unlock Gift</span>
              <ArrowRight className="h-4 w-4" aria-hidden="true" />
            </button>
          )}
        </form>

        <p className="mt-10 text-xs text-[#c7bfb0]/60">
          Opens January 1, 2027 · 12:00 AM local time
        </p>
      </div>
    </section>
  );
}
