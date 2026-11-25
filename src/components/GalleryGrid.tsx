"use client";

import Image from "next/image";
import { useCallback, useEffect, useRef, useState } from "react";
import { ChevronLeft, ChevronRight, X } from "lucide-react";
import type { GalleryItem } from "@/data/site";

/** Thumbnail grid with a keyboard-accessible lightbox (Esc closes, arrow keys move). */
export function GalleryGrid({ items, label }: { items: GalleryItem[]; label: string }) {
  const [open, setOpen] = useState<number | null>(null);
  const closeRef = useRef<HTMLButtonElement>(null);
  const opener = useRef<HTMLElement | null>(null);

  const close = useCallback(() => { setOpen(null); opener.current?.focus(); }, []);
  const step = useCallback((d: number) => setOpen((i) => (i === null ? i : (i + d + items.length) % items.length)), [items.length]);

  useEffect(() => {
    if (open === null) return;
    document.body.style.overflow = "hidden";
    closeRef.current?.focus();
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") close();
      if (e.key === "ArrowRight") step(1);
      if (e.key === "ArrowLeft") step(-1);
    };
    document.addEventListener("keydown", onKey);
    return () => { document.removeEventListener("keydown", onKey); document.body.style.overflow = ""; };
  }, [open, close, step]);

  const current = open === null ? null : items[open];

  return (
    <>
      <ul className="columns-1 gap-4 sm:columns-2 lg:columns-3 [&>li]:mb-4">
        {items.map((it, i) => (
          <li key={it.file} className="break-inside-avoid">
            <button
              type="button"
              onClick={(e) => { opener.current = e.currentTarget; setOpen(i); }}
              aria-label={`Open photo: ${it.caption}`}
              className="group block w-full overflow-hidden rounded-sm border border-line bg-band"
            >
              <Image
                src={`/images/gallery/${it.file}`}
                alt={it.caption}
                width={it.width}
                height={it.height}
                sizes="(min-width: 1024px) 33vw, (min-width: 640px) 50vw, 100vw"
                className="h-auto w-full transition-transform duration-300 group-hover:scale-[1.03]"
              />
            </button>
          </li>
        ))}
      </ul>

      {current && (
        <div role="dialog" aria-modal="true" aria-label={`${label} photo viewer`} className="fixed inset-0 z-[90] flex flex-col bg-black/90 p-3 sm:p-6">
          <div className="flex justify-end">
            <button ref={closeRef} type="button" onClick={close} aria-label="Close photo viewer" className="flex h-11 w-11 items-center justify-center rounded-full text-white hover:bg-white/15">
              <X className="h-6 w-6" aria-hidden="true" />
            </button>
          </div>
          <div className="relative flex min-h-0 flex-1 items-center justify-center">
            <button type="button" onClick={() => step(-1)} aria-label="Previous photo" className="absolute left-0 z-10 flex h-11 w-11 items-center justify-center rounded-full bg-black/50 text-white hover:bg-black/70">
              <ChevronLeft className="h-6 w-6" aria-hidden="true" />
            </button>
            <Image
              src={`/images/gallery/${current.file}`}
              alt={current.caption}
              width={current.width}
              height={current.height}
              sizes="100vw"
              className="max-h-full w-auto max-w-full object-contain"
              priority
            />
            <button type="button" onClick={() => step(1)} aria-label="Next photo" className="absolute right-0 z-10 flex h-11 w-11 items-center justify-center rounded-full bg-black/50 text-white hover:bg-black/70">
              <ChevronRight className="h-6 w-6" aria-hidden="true" />
            </button>
          </div>
          <p className="pt-3 text-center text-sm text-white/90" aria-live="polite">{current.caption} ({(open ?? 0) + 1} / {items.length})</p>
        </div>
      )}
    </>
  );
}
