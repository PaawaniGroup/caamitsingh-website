import Image from "next/image";
import type { Photo } from "@/data/site";

/**
 * Hero photograph in a slanted, rounded frame with a thin cream outline and a pale sage
 * panel peeking out behind the top-right corner. The shape is one SVG path in 0..1 units,
 * used both as the clip and as the outline, so they always match.
 */
const SHAPE = "M0.135 0 L0.955 0 Q1 0 1 0.065 L1 0.935 Q1 1 0.955 1 L0.045 1 Q-0.005 1 0.006 0.945 L0.103 0.055 Q0.11 0 0.135 0 Z";

export function HeroFrame({ photo, sizes = "(min-width: 1024px) 40vw, 100vw" }: { photo: Photo; sizes?: string }) {
  return (
    <div className="relative">
      {/* Pale panel behind the photo */}
      <div className="absolute right-0 top-0 h-1/2 w-[30%] rounded-2xl bg-sage/80" aria-hidden="true" />

      <div className="relative z-10 ml-0 mt-[5%] aspect-[6/5] w-[94%]">
        <svg width="0" height="0" className="absolute" aria-hidden="true" focusable="false">
          <defs>
            <clipPath id="hero-frame" clipPathUnits="objectBoundingBox">
              <path d={SHAPE} />
            </clipPath>
          </defs>
        </svg>
        <div className="absolute inset-0" style={{ clipPath: "url(#hero-frame)" }}>
          <Image src={photo.src} alt={photo.alt} fill priority sizes={sizes} className="object-cover" />
        </div>
        <svg viewBox="0 0 1 1" preserveAspectRatio="none" className="pointer-events-none absolute inset-0 h-full w-full" aria-hidden="true" focusable="false">
          <path d={SHAPE} fill="none" stroke="#F7E0A7" strokeWidth="2.5" vectorEffect="non-scaling-stroke" strokeLinejoin="round" />
        </svg>
      </div>
    </div>
  );
}
