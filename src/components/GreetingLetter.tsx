import { useState } from 'react';
import { Mail, MailOpen } from 'lucide-react';
import { GREETING_LETTER } from '../data/memories';

export function GreetingLetter() {
  const [opened, setOpened] = useState(false);

  return (
    <section id="letter" className="mx-auto w-full max-w-3xl px-5 py-20 sm:py-28">
      <div className="mb-10 text-center">
        <p className="text-xs tracking-[0.2em] text-[#e6ad3a]/90 uppercase">Written For You</p>
        <h2 className="mt-2 font-display text-balance text-3xl font-semibold text-[#faf4e8] sm:text-5xl">
          A Letter for 2027
        </h2>
      </div>

      {!opened ? (
        /* Sealed Envelope Card */
        <div className="relative mx-auto flex max-w-xl flex-col items-center justify-center rounded-xl border border-[#e6ad3a]/25 bg-[#faf4e8] px-8 py-14 text-center text-[#1d1916] shadow-[0_24px_70px_rgba(0,0,0,0.5)] sm:py-16">
          <div
            aria-hidden="true"
            className="pointer-events-none absolute inset-3 rounded-lg border border-[#c9b796]/60"
          />

          <p className="relative z-10 text-xs tracking-[0.18em] text-[#7c6d58] uppercase">
            {GREETING_LETTER.date}
          </p>
          <p className="relative z-10 mt-3 font-letter text-2xl font-semibold italic text-[#231d17] sm:text-3xl">
            For My Dearest Sister
          </p>

          {/* Crimson Wax Seal Button */}
          <button
            type="button"
            onClick={() => setOpened(true)}
            className="group relative z-10 mt-8 flex h-20 w-20 items-center justify-center rounded-full bg-gradient-to-br from-[#b43642] via-[#92242e] to-[#63151c] text-[#faf4e8] shadow-[0_10px_24px_rgba(110,20,28,0.45),inset_0_2px_4px_rgba(255,255,255,0.28)] transition-transform duration-200 hover:scale-105 focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#e6ad3a]"
            aria-label="Break wax seal and open letter"
          >
            <span className="font-display text-xl font-semibold tracking-wider text-[#f7e7c4]">
              27
            </span>
          </button>

          <button
            type="button"
            onClick={() => setOpened(true)}
            className="relative z-10 mt-6 inline-flex items-center gap-2 text-xs font-medium text-[#7c2730] underline-offset-4 transition-colors hover:underline"
          >
            <Mail className="h-3.5 w-3.5" aria-hidden="true" />
            <span>Break the seal to read your letter</span>
          </button>
        </div>
      ) : (
        /* Unfolded Heirloom Parchment Letter */
        <article className="animate-letter-unfold relative rounded-xl bg-[#faf4e8] px-7 py-10 text-[#1d1916] shadow-[0_28px_80px_rgba(0,0,0,0.55)] sm:px-14 sm:py-16">
          <div
            aria-hidden="true"
            className="pointer-events-none absolute inset-4 rounded-lg border border-[#d6c7ac]/70"
          />

          <div className="relative z-10 mx-auto max-w-xl">
            <div className="mb-8 flex items-center justify-between border-b border-[#dfd3bc] pb-4 text-xs text-[#7c6d58]">
              <span>{GREETING_LETTER.date}</span>
              <button
                type="button"
                onClick={() => setOpened(false)}
                className="inline-flex items-center gap-1.5 text-xs font-medium text-[#6c5e4b] transition-colors hover:text-[#1d1916]"
              >
                <MailOpen className="h-3.5 w-3.5" aria-hidden="true" />
                <span>Fold letter</span>
              </button>
            </div>

            <p className="font-letter text-2xl font-semibold text-[#1d1916] sm:text-3xl">
              {GREETING_LETTER.salutation}
            </p>

            <div className="mt-6 space-y-5 font-letter text-lg leading-[1.72] text-[#2a241e] sm:text-[1.28rem]">
              {GREETING_LETTER.paragraphs.map((paragraph, i) => (
                <p key={i}>{paragraph}</p>
              ))}
            </div>

            <div className="mt-10">
              <p className="font-letter text-lg italic text-[#4d4338]">{GREETING_LETTER.closing}</p>
              <p className="mt-2 font-letter text-2xl font-semibold text-[#92242e] sm:text-3xl">
                {GREETING_LETTER.signature}
              </p>
            </div>

            <p className="mt-8 border-t border-[#dfd3bc] pt-5 text-xs leading-relaxed text-[#6f6353] italic">
              {GREETING_LETTER.postscript}
            </p>
          </div>
        </article>
      )}
    </section>
  );
}
