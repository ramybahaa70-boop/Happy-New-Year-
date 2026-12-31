import { type ClipboardEvent, type KeyboardEvent, useRef, useState } from 'react';
import { ArrowRight, Heart, Lock } from 'lucide-react';
import { GIFT_CONFIG } from '../data/memories';

interface LockGateProps {
  onUnlock: () => void;
}

export function LockGate({ onUnlock }: LockGateProps) {
  const [digits, setDigits] = useState<string[]>(['', '', '', '']);
  const [error, setError] = useState<string | null>(null);
  const [shaking, setShaking] = useState(false);
  const inputRefs = useRef<Array<HTMLInputElement | null>>([]);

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

  return (
    <section className="relative flex min-h-screen w-full items-center justify-center overflow-hidden px-5 py-12">
      {/* Moody candlelit holiday room backdrop tinted with velvet wine romance */}
      <div className="pointer-events-none fixed inset-0 z-0">
        <img
          src={GIFT_CONFIG.backdropImage}
          alt="Candlelit winter room on New Year's Eve"
          referrerPolicy="no-referrer"
          className="h-full w-full object-cover object-center opacity-40"
        />
        <div className="absolute inset-0 bg-gradient-to-b from-[#1a080e]/86 via-[#160a0e]/76 to-[#10060a]/96" />
        <div className="absolute inset-0 bg-[radial-gradient(circle_at_50%_38%,rgba(194,59,82,0.22),rgba(230,173,58,0.08)_38%,transparent_68%)]" />
      </div>

      <div className="relative z-20 mx-auto w-full max-w-xl text-center">
        <div className="mx-auto mb-5 flex h-12 w-12 items-center justify-center rounded-full border border-[#f2a2b3]/35 bg-[#2a1119]/80 text-[#e05d78] shadow-[0_8px_28px_rgba(184,50,73,0.3)]">
          <Heart className="h-5 w-5 fill-current" aria-hidden="true" />
        </div>

        <p className="mb-3 text-xs tracking-[0.22em] text-[#f0c78d]/90 uppercase">
          Together Since 2026 · For My Love
        </p>

        <h1 className="font-display text-balance text-4xl font-semibold tracking-tight text-[#faf4ec] sm:text-6xl">
          Happy New Year, My Love
        </h1>

        <p className="mx-auto mt-4 max-w-md text-sm leading-relaxed text-[#e6d5d8]/85 sm:text-base">
          Enter our 4-digit passcode to light our Christmas tree, watch our favorite moments from
          2026, and read my love letter to you.
        </p>

        {/* Passcode Gate */}
        <form onSubmit={handleSubmit} className="mx-auto mt-9 max-w-sm">
          <div className="mb-3 flex items-center justify-center gap-2 text-xs text-[#e6d5d8]/80">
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
                className="font-mono h-14 w-13 rounded-xl border border-[#f2a2b3]/30 bg-[#251118]/85 text-center text-2xl font-medium text-[#faf4ec] transition-colors focus:border-[#e6ad3a] focus:bg-[#311620] focus:outline-none focus-visible:ring-2 focus-visible:ring-[#e6ad3a]/50 sm:h-16 sm:w-15"
              />
            ))}
          </div>

          {error && (
            <p role="alert" className="mt-3 text-xs text-[#f6aab8]">
              {error}
            </p>
          )}

          <button
            type="submit"
            className="mt-6 inline-flex w-full items-center justify-center gap-2 rounded-lg bg-gradient-to-r from-[#b83249] to-[#d04960] px-6 py-3 text-sm font-semibold text-[#faf4ec] shadow-[0_10px_28px_rgba(184,50,73,0.35)] transition-colors hover:from-[#c93c54] hover:to-[#dc566d] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#e6ad3a] sm:w-auto sm:min-w-[190px]"
          >
            <span>Unlock Our Gift</span>
            <ArrowRight className="h-4 w-4" aria-hidden="true" />
          </button>
        </form>

        <p className="mt-10 text-xs text-[#d6bfc4]/65">
          Made with love · Christmas &amp; New Year 2027
        </p>
      </div>
    </section>
  );
}
