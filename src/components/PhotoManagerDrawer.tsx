import { useRef, useState } from 'react';
import { ImagePlus, RotateCcw, Trash2, Upload, X } from 'lucide-react';
import type { TreeMemory } from '../data/memories';

interface PhotoManagerDrawerProps {
  open: boolean;
  focusId: string | null;
  memories: TreeMemory[];
  onClose: () => void;
  onUpdateMemory: (id: string, patch: Partial<TreeMemory>) => void;
  onResetAll: () => void;
}

/** Resizes uploaded images cleanly so they fit comfortably in browser localStorage */
function compressImage(file: File): Promise<string> {
  return new Promise((resolve, reject) => {
    const reader = new FileReader();
    reader.onload = () => {
      const img = new Image();
      img.onload = () => {
        const maxSide = 900;
        const scale = Math.min(1, maxSide / Math.max(img.width, img.height));
        const canvas = document.createElement('canvas');
        canvas.width = Math.round(img.width * scale);
        canvas.height = Math.round(img.height * scale);
        const ctx = canvas.getContext('2d');
        if (!ctx) {
          reject(new Error('Could not process image.'));
          return;
        }
        ctx.drawImage(img, 0, 0, canvas.width, canvas.height);
        resolve(canvas.toDataURL('image/jpeg', 0.82));
      };
      img.onerror = () => reject(new Error('Invalid image file.'));
      img.src = String(reader.result);
    };
    reader.onerror = () => reject(new Error('Could not read file.'));
    reader.readAsDataURL(file);
  });
}

export function PhotoManagerDrawer({
  open,
  focusId,
  memories,
  onClose,
  onUpdateMemory,
  onResetAll,
}: PhotoManagerDrawerProps) {
  const [uploadError, setUploadError] = useState<string | null>(null);
  const [uploadingId, setUploadingId] = useState<string | null>(null);
  const fileInputsRef = useRef<Record<string, HTMLInputElement | null>>({});

  if (!open) return null;

  const handleFilePick = async (memoryId: string, file: File | undefined) => {
    if (!file) return;
    if (!file.type.startsWith('image/')) {
      setUploadError('Please select a valid image file.');
      return;
    }
    setUploadError(null);
    setUploadingId(memoryId);
    try {
      const dataUrl = await compressImage(file);
      onUpdateMemory(memoryId, { imageUrl: dataUrl, videoUrl: undefined, posterUrl: undefined });
    } catch {
      setUploadError('Could not load that image. Try another photo.');
    } finally {
      setUploadingId(null);
    }
  };

  return (
    <div
      className="fixed inset-0 z-50 flex justify-end bg-black/70 backdrop-blur-xs"
      role="dialog"
      aria-modal="true"
      aria-label="Manage tree photos"
      onClick={onClose}
    >
      <aside
        className="ts-scroll flex h-full w-full max-w-lg flex-col overflow-y-auto border-l border-[#f2a2b3]/20 bg-[#1e0d13] text-[#faf4ec] shadow-2xl"
        onClick={(e) => e.stopPropagation()}
      >
        <div className="sticky top-0 z-10 flex items-center justify-between border-b border-[#f2a2b3]/15 bg-[#1e0d13]/95 px-6 py-4 backdrop-blur-sm">
          <div>
            <h2 className="font-display text-2xl font-semibold text-[#faf4ec]">
              Manage Tree Photos
            </h2>
            <p className="text-xs text-[#ecd6dc]/75">
              Upload your own photos and edit ornament titles right on this device.
            </p>
          </div>
          <button
            type="button"
            onClick={onClose}
            aria-label="Close photo manager"
            className="flex h-9 w-9 items-center justify-center rounded-full text-[#d7d1c5] transition-colors hover:bg-white/10"
          >
            <X className="h-4 w-4" />
          </button>
        </div>

        <div className="flex-1 space-y-5 px-6 py-6">
          {uploadError && (
            <p role="alert" className="rounded-lg border border-[#f09ca3]/30 bg-[#9e2a35]/20 px-4 py-2.5 text-xs text-[#f6bcc1]">
              {uploadError}
            </p>
          )}

          {memories.map((mem) => {
            const isFocused = mem.id === focusId;
            return (
              <div
                key={mem.id}
                className={`rounded-xl border p-4 transition-colors ${
                  isFocused
                    ? 'border-[#e6ad3a]/70 bg-[#311620]'
                    : 'border-[#f2a2b3]/12 bg-[#261118]'
                }`}
              >
                <div className="flex gap-4">
                  {/* Thumbnail */}
                  <div className="relative h-20 w-20 shrink-0 overflow-hidden rounded-lg bg-[#160a0e]">
                    {mem.imageUrl || mem.posterUrl ? (
                      <img
                        src={mem.imageUrl || mem.posterUrl}
                        alt={mem.title}
                        referrerPolicy="no-referrer"
                        className="h-full w-full object-cover"
                      />
                    ) : (
                      <div className="flex h-full w-full flex-col items-center justify-center border border-dashed border-[#e6ad3a]/35 text-[#e6ad3a]/75">
                        <ImagePlus className="h-5 w-5" aria-hidden="true" />
                        <span className="mt-1 text-[10px]">Slot {mem.slotLabel}</span>
                      </div>
                    )}
                  </div>

                  {/* Fields */}
                  <div className="min-w-0 flex-1 space-y-2">
                    <div className="flex items-center justify-between gap-2">
                      <span className="text-xs font-medium text-[#e6ad3a]">
                        Ornament {mem.slotLabel}
                      </span>
                      <div className="flex items-center gap-2">
                        <input
                          ref={(el) => {
                            fileInputsRef.current[mem.id] = el;
                          }}
                          type="file"
                          accept="image/*"
                          className="hidden"
                          onChange={(e) => {
                            void handleFilePick(mem.id, e.target.files?.[0]);
                            e.target.value = '';
                          }}
                        />
                        <button
                          type="button"
                          onClick={() => fileInputsRef.current[mem.id]?.click()}
                          disabled={uploadingId === mem.id}
                          className="inline-flex items-center gap-1 rounded-md bg-[#e6ad3a] px-2.5 py-1.5 text-xs font-semibold text-[#111516] transition-colors hover:bg-[#f0bc52] disabled:opacity-60 whitespace-nowrap"
                        >
                          <Upload className="h-3 w-3" aria-hidden="true" />
                          <span>{uploadingId === mem.id ? 'Saving...' : 'Upload'}</span>
                        </button>
                        {mem.imageUrl && (
                          <button
                            type="button"
                            onClick={() => onUpdateMemory(mem.id, { imageUrl: null })}
                            aria-label={`Remove photo from ornament ${mem.slotLabel}`}
                            className="flex h-7 w-7 items-center justify-center rounded-md text-[#c7bfb0]/75 transition-colors hover:bg-white/10 hover:text-[#f09ca3]"
                          >
                            <Trash2 className="h-3.5 w-3.5" />
                          </button>
                        )}
                      </div>
                    </div>

                    <input
                      type="text"
                      value={mem.title}
                      onChange={(e) => onUpdateMemory(mem.id, { title: e.target.value })}
                      placeholder="Memory title"
                      aria-label={`Title for ornament ${mem.slotLabel}`}
                      className="w-full rounded-md border border-[#f2a2b3]/15 bg-[#160a0e] px-3 py-1.5 text-sm text-[#faf4ec] placeholder:text-[#c7a9b2]/60 focus:border-[#f2a2b3] focus:outline-none"
                    />
                    <input
                      type="text"
                      value={mem.date}
                      onChange={(e) => onUpdateMemory(mem.id, { date: e.target.value })}
                      placeholder="Date or label"
                      aria-label={`Date for ornament ${mem.slotLabel}`}
                      className="w-full rounded-md border border-[#f2a2b3]/15 bg-[#160a0e] px-3 py-1.5 text-xs text-[#ecd6dc] placeholder:text-[#c7a9b2]/60 focus:border-[#f2a2b3] focus:outline-none"
                    />
                  </div>
                </div>

                <textarea
                  value={mem.caption}
                  onChange={(e) => onUpdateMemory(mem.id, { caption: e.target.value })}
                  rows={2}
                  placeholder="Write a short memory caption..."
                  aria-label={`Caption for ornament ${mem.slotLabel}`}
                  className="mt-3 w-full resize-none rounded-md border border-[#f2a2b3]/15 bg-[#160a0e] px-3 py-2 text-xs leading-relaxed text-[#ecd6dc] placeholder:text-[#c7a9b2]/60 focus:border-[#f2a2b3] focus:outline-none"
                />
              </div>
            );
          })}
        </div>

        <div className="sticky bottom-0 flex items-center justify-between border-t border-[#f2a2b3]/15 bg-[#1e0d13]/95 px-6 py-4">
          <button
            type="button"
            onClick={onResetAll}
            className="inline-flex items-center gap-1.5 text-xs text-[#ecd6dc]/80 transition-colors hover:text-[#faf4ec]"
          >
            <RotateCcw className="h-3.5 w-3.5" aria-hidden="true" />
            <span>Reset defaults</span>
          </button>
          <button
            type="button"
            onClick={onClose}
            className="rounded-lg bg-gradient-to-r from-[#b83249] to-[#d04960] px-5 py-2 text-xs font-semibold text-[#faf4ec] transition-all hover:from-[#c73952] hover:to-[#dc556c]"
          >
            Done
          </button>
        </div>
      </aside>
    </div>
  );
}
