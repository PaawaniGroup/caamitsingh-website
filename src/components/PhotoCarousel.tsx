"use client";

import Image from "next/image";
import { ChevronLeft, ChevronRight } from "lucide-react";
import { useCallback, useRef, useState } from "react";
import type { Photo } from "@/data/site";

/** Swipe / scroll carousel of photographs. No autoplay; arrow buttons, arrow keys and swipe all work. */
export function PhotoCarousel({
  photos, label, ratio = "aspect-[5/4]", sizes = "(min-width: 1024px) 50vw, 100vw",
}: { photos: Photo[]; label: string; ratio?: string; sizes?: string }) {
  const track = useRef<HTMLDivElement>(null);
  const [index, setIndex] = useState(0);

  const goTo = useCallback((next: number) => {
    const el = track.current;
    if (!el) return;
    const target = (next + photos.length) % photos.length;
    const reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    el.scrollTo({ left: target * el.clientWidth, behavior: reduce ? "auto" : "smooth" });
  }, [photos.length]);

  const onScroll = () => {
    const el = track.current;
    if (!el) return;
    setIndex(Math.round(el.scrollLeft / el.clientWidth));
  };

  const onKeyDown = (e: React.KeyboardEvent) => {
    if (e.key === "ArrowRight") { e.preventDefault(); goTo(index + 1); }
    if (e.key === "ArrowLeft") { e.preventDefault(); goTo(index - 1); }
  };

  const current = photos[index] ?? photos[0];

  return (
    <div role="group" aria-roledescription="carousel" aria-label={label}>
      <div className="relative overflow-hidden rounded-sm border border-line bg-band">
        <div
          ref={track}
          onScroll={onScroll}
          onKeyDown={onKeyDown}
          tabIndex={0}
          aria-label={`${label}, use the left and right arrow keys to browse`}
          className="flex snap-x snap-mandatory overflow-x-auto scroll-smooth [scrollbar-width:none] focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-[-2px] focus-visible:outline-[var(--ring,#195257)] [&::-webkit-scrollbar]:hidden"
        >
          {photos.map((p, i) => (
            <div
              key={p.src}
              role="group"
              aria-roledescription="slide"
              aria-label={`${i + 1} of ${photos.length}`}
              className={`relative w-full shrink-0 snap-center ${ratio}`}
            >
              <Image src={p.src} alt={p.alt} fill sizes={sizes} priority={i === 0} className="object-cover" />
            </div>
          ))}
        </div>

        <button
          type="button"
          onClick={() => goTo(index - 1)}
          aria-label="Previous photo"
          className="absolute left-2 top-1/2 flex h-11 w-11 -translate-y-1/2 items-center justify-center rounded-full bg-primary/85 text-on-primary shadow-md transition hover:bg-primary focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-white"
        >
          <ChevronLeft className="h-5 w-5" aria-hidden="true" />
        </button>
        <button
          type="button"
          onClick={() => goTo(index + 1)}
          aria-label="Next photo"
          className="absolute right-2 top-1/2 flex h-11 w-11 -translate-y-1/2 items-center justify-center rounded-full bg-primary/85 text-on-primary shadow-md transition hover:bg-primary focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-white"
        >
          <ChevronRight className="h-5 w-5" aria-hidden="true" />
        </button>

        <span className="absolute bottom-3 right-3 rounded-full bg-primary/85 px-3 py-1 text-xs font-medium text-on-primary" aria-hidden="true">
          {index + 1} / {photos.length}
        </span>
      </div>

      <p className="mt-3 border-l-2 border-brass pl-3 text-sm text-muted" aria-live="polite">{current.caption}</p>
    </div>
  );
}
