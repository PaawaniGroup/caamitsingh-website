"use client";

import Image from "next/image";
import { Pause, Play } from "lucide-react";
import { useEffect, useState } from "react";
import type { Photo } from "@/data/site";

/**
 * Hero slideshow of the office in a slanted, rounded frame with a thin cream outline. The shape is one SVG path in
 * 0..1 units, used both as the clip and as the outline, so they always match.
 * Plays on its own (cross-fade, slow zoom). A pause button is always visible; reduced-motion users start paused.
 */
const SHAPE = "M0.135 0 L0.955 0 Q1 0 1 0.065 L1 0.935 Q1 1 0.955 1 L0.045 1 Q-0.005 1 0.006 0.945 L0.103 0.055 Q0.11 0 0.135 0 Z";
const INTERVAL_MS = 4500;

export function HeroFrame({ photos, sizes = "(min-width: 1024px) 40vw, 100vw" }: { photos: Photo[]; sizes?: string }) {
  const [index, setIndex] = useState(0);
  const [playing, setPlaying] = useState(true);

  useEffect(() => {
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) setPlaying(false);
  }, []);

  useEffect(() => {
    if (!playing) return;
    const id = window.setInterval(() => setIndex((i) => (i + 1) % photos.length), INTERVAL_MS);
    return () => window.clearInterval(id);
  }, [playing, photos.length]);

  return (
    <div className="relative" role="group" aria-roledescription="slideshow" aria-label="Photographs of our office">
      <div className="relative aspect-[6/5] w-full">
        <svg width="0" height="0" className="absolute" aria-hidden="true" focusable="false">
          <defs>
            <clipPath id="hero-frame" clipPathUnits="objectBoundingBox">
              <path d={SHAPE} />
            </clipPath>
          </defs>
        </svg>
        <div className="absolute inset-0" style={{ clipPath: "url(#hero-frame)" }} aria-live={playing ? "off" : "polite"}>
          {photos.map((p, i) => (
            <div
              key={p.src}
              aria-hidden={i !== index}
              className={`absolute inset-0 transition-opacity duration-[1200ms] ease-in-out ${i === index ? "opacity-100" : "opacity-0"}`}
            >
              <Image
                src={p.src}
                alt={p.alt}
                fill
                priority={i === 0}
                sizes={sizes}
                className={`object-cover ${i === index && playing ? "hero-zoom" : ""}`}
              />
            </div>
          ))}
        </div>
        <svg viewBox="0 0 1 1" preserveAspectRatio="none" className="pointer-events-none absolute inset-0 h-full w-full" aria-hidden="true" focusable="false">
          <path d={SHAPE} fill="none" stroke="#F7E0A7" strokeWidth="2.5" vectorEffect="non-scaling-stroke" strokeLinejoin="round" />
        </svg>

        <button
          type="button"
          onClick={() => setPlaying((v) => !v)}
          aria-label={playing ? "Pause slideshow" : "Play slideshow"}
          className="absolute bottom-4 right-6 flex h-11 w-11 items-center justify-center rounded-full bg-black/55 text-white backdrop-blur transition hover:bg-black/75 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-white"
        >
          {playing ? <Pause className="h-4 w-4" aria-hidden="true" /> : <Play className="h-4 w-4" aria-hidden="true" />}
        </button>

        <div className="absolute bottom-5 left-1/2 flex -translate-x-1/2 gap-1" role="tablist" aria-label="Choose a photograph">
          {photos.map((p, i) => (
            <button
              key={p.src}
              type="button"
              role="tab"
              aria-selected={i === index}
              aria-label={`Photo ${i + 1} of ${photos.length}: ${p.caption}`}
              onClick={() => setIndex(i)}
              className="group flex h-6 w-4 items-center justify-center"
            >
              <span className={`h-2 rounded-full transition-all ${i === index ? "w-5 bg-[#F7E0A7]" : "w-2 bg-white/70 group-hover:bg-white"}`} />
            </button>
          ))}
        </div>
      </div>
    </div>
  );
}
