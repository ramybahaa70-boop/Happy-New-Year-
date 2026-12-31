import { Play, Plus, Snowflake, Star, Trees, Bell } from 'lucide-react';
import type { TreeMemory } from '../data/memories';

export type LightMode = 'twinkle' | 'steady' | 'off';

interface ChristmasTreeProps {
  memories: TreeMemory[];
  lightMode: LightMode;
  onSelectMemory: (memory: TreeMemory) => void;
  onQuickUpload: (memoryId: string) => void;
}

const FAIRY_BULBS: Array<{ cx: number; cy: number; r: number; delay: string; color: string }> = [
  { cx: 345, cy: 170, r: 4.5, delay: '0.1s', color: '#ffe39f' },
  { cx: 382, cy: 192, r: 5, delay: '0.8s', color: '#ffd071' },
  { cx: 318, cy: 204, r: 4.5, delay: '1.5s', color: '#fff0c4' },
  { cx: 356, cy: 224, r: 4, delay: '0.4s', color: '#ffd67d' },
  { cx: 280, cy: 274, r: 5, delay: '1.2s', color: '#ffe39f' },
  { cx: 325, cy: 294, r: 4.5, delay: '0.5s', color: '#fff0c4' },
  { cx: 375, cy: 300, r: 5, delay: '1.8s', color: '#ffd071' },
  { cx: 422, cy: 282, r: 4.5, delay: '0.9s', color: '#ffe39f' },
  { cx: 245, cy: 358, r: 5, delay: '1.7s', color: '#ffd67d' },
  { cx: 302, cy: 376, r: 4.5, delay: '0.2s', color: '#fff0c4' },
  { cx: 358, cy: 386, r: 5, delay: '1.1s', color: '#ffe39f' },
  { cx: 416, cy: 374, r: 4.5, delay: '2.0s', color: '#ffd071' },
  { cx: 460, cy: 356, r: 5, delay: '0.6s', color: '#ffe39f' },
  { cx: 210, cy: 454, r: 5, delay: '1.4s', color: '#fff0c4' },
  { cx: 268, cy: 472, r: 5.5, delay: '0.3s', color: '#ffd071' },
  { cx: 332, cy: 484, r: 5, delay: '1.9s', color: '#ffe39f' },
  { cx: 392, cy: 482, r: 4.5, delay: '0.7s', color: '#fff0c4' },
  { cx: 452, cy: 468, r: 5.5, delay: '1.6s', color: '#ffd67d' },
  { cx: 498, cy: 446, r: 4.5, delay: '1.0s', color: '#ffe39f' },
  { cx: 176, cy: 562, r: 5.5, delay: '0.4s', color: '#ffd071' },
  { cx: 238, cy: 584, r: 5, delay: '1.3s', color: '#ffe39f' },
  { cx: 308, cy: 598, r: 5, delay: '2.1s', color: '#fff0c4' },
  { cx: 374, cy: 602, r: 5.5, delay: '0.6s', color: '#ffd67d' },
  { cx: 442, cy: 590, r: 5, delay: '1.5s', color: '#ffe39f' },
  { cx: 512, cy: 568, r: 5.5, delay: '0.9s', color: '#ffd071' },
  { cx: 152, cy: 668, r: 5, delay: '1.8s', color: '#fff0c4' },
  { cx: 224, cy: 690, r: 5.5, delay: '0.2s', color: '#ffd67d' },
  { cx: 298, cy: 702, r: 5, delay: '1.1s', color: '#ffe39f' },
  { cx: 382, cy: 704, r: 5.5, delay: '2.2s', color: '#ffd071' },
  { cx: 464, cy: 692, r: 5, delay: '0.7s', color: '#fff0c4' },
  { cx: 538, cy: 668, r: 5.5, delay: '1.4s', color: '#ffe39f' },
];

const BAUBLES: Array<{ cx: number; cy: number; r: number; fill: string }> = [
  { cx: 332, cy: 156, r: 7, fill: 'url(#baubleCrimson)' },
  { cx: 396, cy: 214, r: 7.5, fill: 'url(#baubleGold)' },
  { cx: 294, cy: 290, r: 8.5, fill: 'url(#baubleIvory)' },
  { cx: 442, cy: 310, r: 8.5, fill: 'url(#baubleCrimson)' },
  { cx: 232, cy: 392, r: 9, fill: 'url(#baubleGold)' },
  { cx: 472, cy: 398, r: 9.5, fill: 'url(#baubleIvory)' },
  { cx: 342, cy: 344, r: 8, fill: 'url(#baubleCrimson)' },
  { cx: 186, cy: 500, r: 9.5, fill: 'url(#baubleCrimson)' },
  { cx: 522, cy: 506, r: 10, fill: 'url(#baubleGold)' },
  { cx: 280, cy: 540, r: 8.5, fill: 'url(#baubleIvory)' },
  { cx: 422, cy: 544, r: 9, fill: 'url(#baubleCrimson)' },
  { cx: 146, cy: 626, r: 10, fill: 'url(#baubleGold)' },
  { cx: 556, cy: 624, r: 10.5, fill: 'url(#baubleCrimson)' },
  { cx: 350, cy: 650, r: 9.5, fill: 'url(#baubleGold)' },
];

function MotifIcon({ motif }: { motif: TreeMemory['motif'] }) {
  const cls = 'h-4 w-4 text-[#e6ad3a]/85 sm:h-5 sm:w-5';
  switch (motif) {
    case 'star':
      return <Star className={cls} aria-hidden="true" />;
    case 'pine':
      return <Trees className={cls} aria-hidden="true" />;
    case 'snowflake':
      return <Snowflake className={cls} aria-hidden="true" />;
    case 'bell':
      return <Bell className={cls} aria-hidden="true" />;
  }
}

export function ChristmasTree({
  memories,
  lightMode,
  onSelectMemory,
  onQuickUpload,
}: ChristmasTreeProps) {
  const lightsVisible = lightMode !== 'off';
  const twinkle = lightMode === 'twinkle';

  return (
    <div className="relative mx-auto w-full max-w-[740px] select-none">
      {/* Soft warm aura behind tree */}
      <div
        aria-hidden="true"
        className={`pointer-events-none absolute inset-x-[12%] top-[8%] bottom-[12%] rounded-full transition-opacity duration-700 ${
          lightsVisible ? 'opacity-100' : 'opacity-20'
        }`}
        style={{
          background:
            'radial-gradient(ellipse at 50% 48%, rgba(230, 173, 58, 0.24) 0%, rgba(194, 59, 82, 0.22) 42%, transparent 74%)',
        }}
      />

      {/* Sculpted SVG Pine Tree & Decorations */}
      <div className="relative w-full" style={{ aspectRatio: '700 / 880' }}>
        <svg
          viewBox="0 0 700 880"
          className="h-full w-full overflow-visible"
          role="img"
          aria-label="Illuminated Christmas tree adorned with holiday ornaments and photo frames"
        >
          <defs>
            <linearGradient id="pineDeep" x1="0%" y1="0%" x2="0%" y2="100%">
              <stop offset="0%" stopColor="#174436" />
              <stop offset="100%" stopColor="#091d17" />
            </linearGradient>
            <linearGradient id="pineMid" x1="0%" y1="0%" x2="100%" y2="100%">
              <stop offset="0%" stopColor="#235c49" />
              <stop offset="55%" stopColor="#153c30" />
              <stop offset="100%" stopColor="#0c261e" />
            </linearGradient>
            <linearGradient id="pineHighlight" x1="20%" y1="0%" x2="80%" y2="100%">
              <stop offset="0%" stopColor="#2e7059" stopOpacity="0.9" />
              <stop offset="100%" stopColor="#123429" stopOpacity="0.15" />
            </linearGradient>
            <linearGradient id="trunkGrad" x1="0%" y1="0%" x2="100%" y2="0%">
              <stop offset="0%" stopColor="#241610" />
              <stop offset="45%" stopColor="#462b1d" />
              <stop offset="100%" stopColor="#1f120c" />
            </linearGradient>
            <linearGradient id="goldStar" x1="0%" y1="0%" x2="100%" y2="100%">
              <stop offset="0%" stopColor="#fff3c9" />
              <stop offset="50%" stopColor="#e6ad3a" />
              <stop offset="100%" stopColor="#a97015" />
            </linearGradient>
            <radialGradient id="baubleCrimson" cx="35%" cy="30%" r="70%">
              <stop offset="0%" stopColor="#e26a75" />
              <stop offset="45%" stopColor="#9e2a35" />
              <stop offset="100%" stopColor="#4a1016" />
            </radialGradient>
            <radialGradient id="baubleGold" cx="35%" cy="30%" r="70%">
              <stop offset="0%" stopColor="#fff2c2" />
              <stop offset="45%" stopColor="#d99f2c" />
              <stop offset="100%" stopColor="#6c470b" />
            </radialGradient>
            <radialGradient id="baubleIvory" cx="35%" cy="30%" r="70%">
              <stop offset="0%" stopColor="#ffffff" />
              <stop offset="60%" stopColor="#e5dcc9" />
              <stop offset="100%" stopColor="#8d8270" />
            </radialGradient>
            <filter id="bulbHalo" x="-200%" y="-200%" width="500%" height="500%">
              <feGaussianBlur stdDeviation="5.5" result="blur" />
              <feMerge>
                <feMergeNode in="blur" />
                <feMergeNode in="SourceGraphic" />
              </feMerge>
            </filter>
          </defs>

          {/* Soft floor shadow */}
          <ellipse cx="350" cy="832" rx="235" ry="26" fill="rgba(0,0,0,0.45)" />

          {/* Trunk */}
          <rect x="318" y="718" width="64" height="106" rx="6" fill="url(#trunkGrad)" />

          {/* Tier 5 (Bottom Wide Boughs) */}
          <path
            d="M350 540 C260 615, 160 658, 76 690 C125 712, 166 726, 224 720 C252 738, 304 744, 350 738 C396 744, 448 738, 476 720 C534 726, 575 712, 624 690 C540 658, 440 615, 350 540 Z"
            fill="url(#pineDeep)"
          />
          <path
            d="M350 540 C272 605, 184 648, 108 678 C156 698, 212 706, 258 700 C286 716, 322 722, 350 718 C378 722, 414 716, 442 700 C488 706, 544 698, 592 678 C516 648, 428 605, 350 540 Z"
            fill="url(#pineHighlight)"
          />

          {/* Tier 4 */}
          <path
            d="M350 422 C270 492, 186 540, 114 576 C160 598, 206 608, 256 600 C288 618, 320 622, 350 618 C380 622, 412 618, 444 600 C494 608, 540 598, 586 576 C514 540, 430 492, 350 422 Z"
            fill="url(#pineMid)"
          />
          <path
            d="M350 422 C282 486, 206 530, 146 562 C188 580, 238 588, 280 582 C308 596, 330 600, 350 598 C370 600, 392 596, 420 582 C462 588, 512 580, 554 562 C494 530, 418 486, 350 422 Z"
            fill="url(#pineHighlight)"
          />

          {/* Tier 3 */}
          <path
            d="M350 310 C282 372, 212 422, 154 456 C198 476, 240 486, 282 478 C306 492, 328 496, 350 494 C372 496, 394 492, 418 478 C460 486, 502 476, 546 456 C488 422, 418 372, 350 310 Z"
            fill="url(#pineDeep)"
          />
          <path
            d="M350 310 C292 368, 230 412, 182 442 C222 458, 260 464, 296 458 C318 470, 336 474, 350 472 C364 474, 382 470, 404 458 C440 464, 478 458, 518 442 C470 412, 408 368, 350 310 Z"
            fill="url(#pineHighlight)"
          />

          {/* Tier 2 */}
          <path
            d="M350 206 C296 260, 240 304, 198 338 C236 356, 272 362, 304 356 C322 366, 338 370, 350 368 C362 370, 378 366, 396 356 C428 362, 464 356, 502 338 C460 304, 404 260, 350 206 Z"
            fill="url(#pineMid)"
          />
          <path
            d="M350 206 C306 254, 258 294, 224 324 C258 338, 290 342, 316 338 C332 346, 342 348, 350 348 C358 348, 368 346, 384 338 C410 342, 442 338, 476 324 C442 294, 394 254, 350 206 Z"
            fill="url(#pineHighlight)"
          />

          {/* Tier 1 (Top Crown) */}
          <path
            d="M350 96 C312 152, 276 196, 246 226 C276 240, 304 246, 326 240 C338 248, 344 250, 350 250 C356 250, 362 248, 374 240 C396 246, 424 240, 454 226 C424 196, 388 152, 350 96 Z"
            fill="url(#pineDeep)"
          />
          <path
            d="M350 96 C320 144, 292 184, 270 212 C294 224, 320 228, 350 224 C380 228, 406 224, 430 212 C408 184, 380 144, 350 96 Z"
            fill="url(#pineHighlight)"
          />

          {/* Draped Gold Garlands */}
          <g fill="none" stroke="#e6ad3a" strokeOpacity="0.62" strokeWidth="2.2" strokeDasharray="3 7" strokeLinecap="round">
            <path d="M286 190 Q350 224 416 184" />
            <path d="M236 300 Q350 356 462 288" />
            <path d="M188 418 Q350 486 508 402" />
            <path d="M144 544 Q350 622 552 528" />
            <path d="M108 662 Q350 738 588 648" />
          </g>

          {/* Subtle Glass Baubles */}
          <g>
            {BAUBLES.map((b, idx) => (
              <g key={idx}>
                <circle cx={b.cx} cy={b.cy} r={b.r} fill={b.fill} />
                <circle cx={b.cx - b.r * 0.32} cy={b.cy - b.r * 0.32} r={b.r * 0.22} fill="rgba(255,255,255,0.55)" />
              </g>
            ))}
          </g>

          {/* Warm Fairy Lights */}
          {lightsVisible && (
            <g filter="url(#bulbHalo)">
              {FAIRY_BULBS.map((bulb, i) => (
                <circle
                  key={i}
                  cx={bulb.cx}
                  cy={bulb.cy}
                  r={bulb.r}
                  fill={bulb.color}
                  className={twinkle ? 'animate-bulb-twinkle' : undefined}
                  style={twinkle ? { animationDelay: bulb.delay } : undefined}
                />
              ))}
            </g>
          )}

          {/* Wrapped Heirloom Gifts Beneath the Tree */}
          <g>
            {/* Left crimson box */}
            <rect x="178" y="754" width="96" height="72" rx="4" fill="#8b2630" />
            <rect x="174" y="746" width="104" height="16" rx="3" fill="#a1323d" />
            <rect x="219" y="746" width="14" height="80" fill="#e6ad3a" />
            <path d="M226 746 C206 728, 198 746, 226 746 C254 746, 246 728, 226 746 Z" fill="#f0bc52" />

            {/* Center ivory box */}
            <rect x="282" y="772" width="84" height="58" rx="4" fill="#ede4d3" />
            <rect x="278" y="766" width="92" height="13" rx="3" fill="#faf4e8" />
            <rect x="319" y="766" width="10" height="64" fill="#9e2a35" />

            {/* Right pine & gold box */}
            <rect x="394" y="748" width="112" height="78" rx="4" fill="#1e4439" />
            <rect x="390" y="740" width="120" height="16" rx="3" fill="#28584a" />
            <rect x="444" y="740" width="13" height="86" fill="#e6ad3a" />
            <rect x="394" y="782" width="112" height="10" fill="#e6ad3a" fillOpacity="0.85" />
            <path d="M450 740 C428 720, 420 740, 450 740 C480 740, 472 720, 450 740 Z" fill="#f0bc52" />
          </g>

          {/* Radiant Brass Topper Star */}
          <g className={lightsVisible ? 'animate-star-glow' : undefined} transform="translate(350, 74)">
            <path
              d="M0 -44 L9 -13 L38 -13 L14 6 L23 36 L0 18 L-23 36 L-14 6 L-38 -13 L-9 -13 Z"
              fill="url(#goldStar)"
            />
            <path d="M0 -24 L4 -6 L22 0 L4 6 L0 24 L-4 6 L-22 0 L-4 -6 Z" fill="#fff7da" fillOpacity="0.72" />
          </g>
        </svg>

        {/* Interactive Hung Photo Ornaments */}
        {memories.map((mem, idx) => {
          const ribbonBg =
            mem.ribbonColor === 'crimson'
              ? 'bg-[#a62c37]'
              : mem.ribbonColor === 'ivory'
                ? 'bg-[#e6decb]'
                : 'bg-[#e6ad3a]';
          const hasMedia = Boolean(mem.imageUrl || mem.videoUrl);

          return (
            <div
              key={mem.id}
              className="animate-ornament-sway absolute z-20 -translate-x-1/2 -translate-y-1/2"
              style={{
                left: `${mem.position.x}%`,
                top: `${mem.position.y}%`,
                animationDelay: `${idx * 0.65}s`,
              }}
            >
              <button
                type="button"
                onClick={() => (hasMedia ? onSelectMemory(mem) : onQuickUpload(mem.id))}
                aria-label={hasMedia ? `Open memory: ${mem.title}` : `Add photo for ${mem.title}`}
                className="group relative flex flex-col items-center focus-visible:outline-none"
                style={{ transform: `rotate(${mem.tilt}deg)` }}
              >
                {/* Tiny brass pin & satin ribbon */}
                <span
                  aria-hidden="true"
                  className="block h-2 w-2 rounded-full border border-[#1a140d] bg-[#f2c864] shadow-sm"
                />
                <span aria-hidden="true" className={`block h-3.5 w-[2px] ${ribbonBg} sm:h-4`} />

                {/* Polaroid Frame */}
                <div className="relative w-[68px] rounded-[4px] bg-[#faf4e8] p-1 pb-2.5 shadow-[0_10px_28px_rgba(0,0,0,0.52)] transition-transform duration-200 ease-out group-hover:-translate-y-1 group-hover:scale-110 group-focus-visible:ring-2 group-focus-visible:ring-[#e6ad3a] sm:w-[96px] sm:p-1.5 sm:pb-3.5 md:w-[108px]">
                  <div className="relative aspect-square w-full overflow-hidden rounded-[2px] bg-[#162225]">
                    {mem.videoUrl ? (
                      <>
                        <video
                          src={mem.videoUrl}
                          poster={mem.posterUrl}
                          muted
                          loop
                          playsInline
                          autoPlay
                          preload="metadata"
                          style={{ objectPosition: mem.objectPosition ?? 'center' }}
                          className="h-full w-full object-cover transition-transform duration-300 group-hover:scale-105"
                        />
                        <span
                          aria-hidden="true"
                          className="absolute right-1 bottom-1 flex h-4 w-4 items-center justify-center rounded-full bg-black/60 text-[#faf4e8] sm:h-5 sm:w-5"
                        >
                          <Play className="h-2 w-2 fill-current sm:h-2.5 sm:w-2.5" />
                        </span>
                      </>
                    ) : mem.imageUrl ? (
                      <img
                        src={mem.imageUrl}
                        alt={mem.title}
                        referrerPolicy="no-referrer"
                        style={{ objectPosition: mem.objectPosition ?? 'center' }}
                        className="h-full w-full object-cover transition-transform duration-300 group-hover:scale-105"
                      />
                    ) : (
                      <div className="flex h-full w-full flex-col items-center justify-center gap-1 border border-dashed border-[#e6ad3a]/40 bg-gradient-to-br from-[#132224] to-[#0e1719] p-1 text-center">
                        <MotifIcon motif={mem.motif} />
                        <span className="inline-flex items-center gap-0.5 text-[8px] font-medium text-[#e6ad3a]/90 sm:text-[9px]">
                          <Plus className="h-2.5 w-2.5" aria-hidden="true" />
                          Photo
                        </span>
                      </div>
                    )}
                  </div>
                  <p className="mt-1 truncate text-center font-letter text-[9px] font-semibold leading-none text-[#231d17] sm:mt-1.5 sm:text-[11px]">
                    {hasMedia ? mem.title : `Slot ${mem.slotLabel}`}
                  </p>
                </div>
              </button>
            </div>
          );
        })}
      </div>
    </div>
  );
}
