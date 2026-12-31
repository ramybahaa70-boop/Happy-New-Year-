import { useEffect } from 'react';
import { ChevronLeft, ChevronRight, ImagePlus, X } from 'lucide-react';
import type { TreeMemory } from '../data/memories';

interface PhotoLightboxProps {
  memories: TreeMemory[];
  activeId: string | null;
  onClose: () => void;
  onNavigate: (id: string) => void;
  onEditPhoto: (id: string) => void;
}

export function PhotoLightbox({
  memories,
  activeId,
  onClose,
  onNavigate,
  onEditPhoto,
}: PhotoLightboxProps) {
  const activeIndex = memories.findIndex((m) => m.id === activeId);
  const memory = activeIndex >= 0 ? memories[activeIndex] : null;

  useEffect(() => {
    if (!memory) return;
    const handleKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
      if (e.key === 'ArrowRight') {
        const next = memories[(activeIndex + 1) % memories.length];
        onNavigate(next.id);
      }
      if (e.key === 'ArrowLeft') {
        const prev = memories[(activeIndex - 1 + memories.length) % memories.length];
        onNavigate(prev.id);
      }
    };
    window.addEventListener('keydown', handleKey);
    return () => window.removeEventListener('keydown', handleKey);
  }, [activeIndex, memories, memory, onClose, onNavigate]);

  if (!memory) return null;

  const prev = memories[(activeIndex - 1 + memories.length) % memories.length];
  const next = memories[(activeIndex + 1) % memories.length];

  return (
    <div
      role="dialog"
      aria-modal="true"
      aria-label={memory.title}
      className="fixed inset-0 z-50 flex items-center justify-center bg-black/85 p-4 backdrop-blur-sm sm:p-8"
      onClick={onClose}
    >
      <div
        className="animate-msg-in relative flex w-full max-w-2xl flex-col overflow-hidden rounded-xl bg-[#faf4e8] p-4 pb-6 text-[#1d1916] shadow-2xl sm:p-6 sm:pb-8"
        onClick={(e) => e.stopPropagation()}
      >
        {/* Top bar */}
        <div className="mb-3 flex items-center justify-between text-xs text-[#6f665a]">
          <span>
            Memory {memory.slotLabel} · {memory.date}
          </span>
          <button
            type="button"
            onClick={onClose}
            aria-label="Close photo viewer"
            className="flex h-8 w-8 items-center justify-center rounded-full text-[#3d352c] transition-colors hover:bg-[#1d1916]/10"
          >
            <X className="h-4 w-4" />
          </button>
        </div>

        {/* Framed Photo or Video */}
        <div className="relative flex aspect-[4/3] w-full items-center justify-center overflow-hidden rounded-md bg-[#160a0e] sm:aspect-square sm:max-h-[58vh]">
          {memory.videoUrl ? (
            <video
              key={memory.videoUrl}
              src={memory.videoUrl}
              poster={memory.posterUrl}
              controls
              autoPlay
              loop
              playsInline
              className="h-full w-full object-contain"
            />
          ) : memory.imageUrl ? (
            <img
              src={memory.imageUrl}
              alt={memory.title}
              referrerPolicy="no-referrer"
              className="h-full w-full object-contain"
            />
          ) : (
            <div className="flex h-full w-full flex-col items-center justify-center gap-3 p-8 text-center text-[#faf4e8]">
              <ImagePlus className="h-10 w-10 text-[#e6ad3a]/80" aria-hidden="true" />
              <p className="font-display text-2xl font-semibold">This frame is waiting for your photo</p>
              <button
                type="button"
                onClick={() => {
                  onClose();
                  onEditPhoto(memory.id);
                }}
                className="mt-1 rounded-lg bg-[#e6ad3a] px-5 py-2 text-xs font-semibold text-[#111516] hover:bg-[#f0bc52]"
              >
                Add Photo
              </button>
            </div>
          )}

          {/* Prev / Next Navigation */}
          <button
            type="button"
            onClick={() => onNavigate(prev.id)}
            aria-label="Previous memory"
            className="absolute top-1/2 left-3 flex h-10 w-10 -translate-y-1/2 items-center justify-center rounded-full bg-black/55 text-[#faf4e8] transition-colors hover:bg-black/75"
          >
            <ChevronLeft className="h-5 w-5" />
          </button>
          <button
            type="button"
            onClick={() => onNavigate(next.id)}
            aria-label="Next memory"
            className="absolute top-1/2 right-3 flex h-10 w-10 -translate-y-1/2 items-center justify-center rounded-full bg-black/55 text-[#faf4e8] transition-colors hover:bg-black/75"
          >
            <ChevronRight className="h-5 w-5" />
          </button>
        </div>

        {/* Caption & Action */}
        <div className="mt-5 flex flex-col items-start justify-between gap-4 sm:flex-row sm:items-end">
          <div className="max-w-lg">
            <h3 className="font-letter text-2xl font-semibold text-[#1d1916] sm:text-3xl">
              {memory.title}
            </h3>
            <p className="mt-1.5 text-sm leading-relaxed text-[#4f473e]">{memory.caption}</p>
          </div>
          <button
            type="button"
            onClick={() => {
              onClose();
              onEditPhoto(memory.id);
            }}
            className="inline-flex shrink-0 items-center gap-1.5 rounded-lg border border-[#1d1916]/15 px-3.5 py-2 text-xs font-medium text-[#1d1916] transition-colors hover:bg-[#1d1916]/5 whitespace-nowrap"
          >
            <ImagePlus className="h-3.5 w-3.5" aria-hidden="true" />
            <span>{memory.imageUrl || memory.videoUrl ? 'Replace media' : 'Upload photo'}</span>
          </button>
        </div>
      </div>
    </div>
  );
}
