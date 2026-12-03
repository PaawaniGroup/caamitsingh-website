import Image from "next/image";
import { Reveal } from "@/components/Reveal";
import type { Photo } from "@/data/site";

type Tile = { span: string; shape: string; position: string; sizes: string };

/**
 * Ten tiles, placed to fill a 6 x 3 grid exactly on desktop (and a 2-column dense grid on phones).
 * `shape` gives the tile its character: soft corners, an arch, a wide pill.
 */
const TILES: Tile[] = [
  { span: "col-span-2 row-span-2 lg:col-span-2 lg:row-span-2", shape: "rounded-[2rem]", position: "center", sizes: "(min-width: 1024px) 400px, 100vw" },
  { span: "col-span-2 lg:col-span-2", shape: "rounded-[1.5rem]", position: "center 40%", sizes: "(min-width: 1024px) 400px, 100vw" },
  { span: "row-span-2 lg:col-span-1 lg:row-span-2", shape: "rounded-t-[999px] rounded-b-[1rem]", position: "50% 50%", sizes: "(min-width: 1024px) 200px, 50vw" },
  { span: "lg:col-span-1", shape: "rounded-[1.25rem]", position: "60% 50%", sizes: "(min-width: 1024px) 200px, 50vw" },
  { span: "lg:col-span-1", shape: "rounded-[1.25rem]", position: "50% 45%", sizes: "(min-width: 1024px) 200px, 50vw" },
  { span: "lg:col-span-1", shape: "rounded-[1.25rem]", position: "50% 50%", sizes: "(min-width: 1024px) 200px, 50vw" },
  { span: "row-span-2 lg:col-span-1 lg:row-span-2", shape: "rounded-[1.5rem]", position: "30% 50%", sizes: "(min-width: 1024px) 200px, 50vw" },
  { span: "lg:col-span-1", shape: "rounded-[1.25rem]", position: "50% 50%", sizes: "(min-width: 1024px) 200px, 50vw" },
  { span: "col-span-2 lg:col-span-2", shape: "rounded-full lg:rounded-[999px]", position: "center 40%", sizes: "(min-width: 1024px) 400px, 100vw" },
  { span: "col-span-2 lg:col-span-2", shape: "rounded-[1.5rem]", position: "center 45%", sizes: "(min-width: 1024px) 400px, 100vw" },
];

/** Every office photo at once: a bento mosaic with staggered reveal, slow drift and hover captions. */
export function PhotoMosaic({ photos, badge }: { photos: Photo[]; badge: { top: string; bottom: string } }) {
  return (
    <div className="relative">
      <ul className="grid grid-flow-dense auto-rows-[9.5rem] grid-cols-2 gap-3 sm:auto-rows-[11rem] lg:auto-rows-[12rem] lg:grid-cols-6 lg:gap-4">
        {photos.slice(0, TILES.length).map((p, i) => {
          const t = TILES[i];
          return (
            <Reveal key={p.src} as="li" delay={(i % 5) * 90} className={`${t.span} min-h-0`}>
              <figure className={`mosaic-tile group relative h-full w-full overflow-hidden border border-line bg-band ${t.shape}`}>
                <Image
                  src={p.src}
                  alt={p.alt}
                  fill
                  sizes={t.sizes}
                  style={{ objectPosition: t.position, animationDelay: `${-i * 1.7}s` }}
                  className="mosaic-img object-cover"
                />
                <figcaption className="pointer-events-none absolute inset-x-0 bottom-0 translate-y-full bg-gradient-to-t from-black/70 to-transparent px-4 pb-3 pt-8 text-sm text-white transition-transform duration-300 group-hover:translate-y-0 group-focus-within:translate-y-0">
                  {p.caption}
                </figcaption>
              </figure>
            </Reveal>
          );
        })}
      </ul>

      {/* Rotating seal where the big tile meets its neighbours (desktop only) */}
      <div className="pointer-events-none absolute left-[33.3%] top-[66.6%] z-10 hidden h-24 w-24 -translate-x-1/2 -translate-y-1/2 lg:block" aria-hidden="true">
        <div className="mosaic-seal relative h-full w-full rounded-full bg-primary text-on-primary shadow-xl ring-[3px] ring-[var(--bg,#F9FAF9)]">
          <svg viewBox="0 0 120 120" className="mosaic-spin absolute inset-0 h-full w-full">
            <defs><path id="seal-circle" d="M60,60 m-45,0 a45,45 0 1,1 90,0 a45,45 0 1,1 -90,0" /></defs>
            <text fill="currentColor" fontSize="10.5" fontWeight="600" letterSpacing="3.2">
              <textPath href="#seal-circle">{`${badge.top} · ${badge.bottom} · `.toUpperCase()}</textPath>
            </text>
          </svg>
          <span className="absolute inset-0 flex items-center justify-center font-display text-lg font-semibold text-yellow">SA&amp;A</span>
        </div>
      </div>
    </div>
  );
}
