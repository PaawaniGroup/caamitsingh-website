import Image from "next/image";
import type { ReactNode } from "react";
import { Reveal } from "@/components/Reveal";
import type { Photo } from "@/data/site";

type Tile = { span: string; shape: string; position: string; sizes: string; caption?: string };

/**
 * Desktop: a 6 x 4 grid. The text card owns the top-left 3 x 3 block, ten photo tiles fill the rest exactly.
 * Phones: a 2-column dense grid with the text card first.
 * `lg:[grid-area:a/b/c/d]` is row-start / column-start / row-end / column-end.
 */
const TILES: Tile[] = [
  { span: "col-span-2 row-span-2 lg:[grid-area:1/4/3/6]", shape: "rounded-[2rem]", position: "center", sizes: "(min-width: 1024px) 400px, 100vw" },
  { span: "lg:[grid-area:1/6/2/7]", shape: "rounded-[1.25rem]", position: "60% 50%", sizes: "(min-width: 1024px) 200px, 50vw" },
  { span: "row-span-2 lg:[grid-area:2/6/4/7]", shape: "rounded-t-[999px] rounded-b-[1rem]", position: "50% 50%", sizes: "(min-width: 1024px) 200px, 50vw" },
  { span: "lg:[grid-area:3/4/4/5]", shape: "rounded-[1.25rem]", position: "50% 45%", sizes: "(min-width: 1024px) 200px, 50vw" },
  { span: "lg:[grid-area:3/5/4/6]", shape: "rounded-[1.25rem]", position: "50% 50%", sizes: "(min-width: 1024px) 200px, 50vw" },
  { span: "lg:[grid-area:4/1/5/2]", shape: "rounded-[1.25rem]", position: "50% 50%", sizes: "(min-width: 1024px) 200px, 50vw" },
  { span: "row-span-2 lg:row-span-1 lg:[grid-area:4/2/5/3]", shape: "rounded-[1.25rem]", position: "30% 50%", sizes: "(min-width: 1024px) 200px, 50vw" },
  { span: "col-span-2 lg:[grid-area:4/3/5/5]", shape: "rounded-[999px]", position: "center 40%", sizes: "(min-width: 1024px) 400px, 100vw", caption: "px-16 text-center" },
  { span: "lg:[grid-area:4/5/5/6]", shape: "rounded-[1.25rem]", position: "50% 50%", sizes: "(min-width: 1024px) 200px, 50vw" },
  { span: "lg:[grid-area:4/6/5/7]", shape: "rounded-[1.25rem]", position: "50% 50%", sizes: "(min-width: 1024px) 200px, 50vw" },
];

/**
 * The About text sits inside the photo grid as its own teal tile, so words and pictures read as one composition.
 * Staggered reveal, slow drift on every photo, hover captions and a rotating seal where the text meets the photos.
 */
export function PhotoMosaic({ photos, badge, children }: { photos: Photo[]; badge: { top: string; bottom: string }; children: ReactNode }) {
  return (
    <div className="relative">
      <ul className="grid auto-rows-[minmax(9.5rem,auto)] grid-cols-2 gap-3 sm:auto-rows-[minmax(11rem,auto)] lg:auto-rows-[13.25rem] lg:grid-cols-6 lg:gap-4">
        <Reveal as="li" className="col-span-2 lg:[grid-area:1/1/4/4]">
          <div className="flex h-full flex-col justify-center rounded-[2rem] bg-primary p-7 text-on-primary sm:p-10 lg:p-9 xl:p-10">
            {children}
          </div>
        </Reveal>

        {photos.slice(0, TILES.length).map((p, i) => {
          const t = TILES[i];
          return (
            <Reveal key={p.src} as="li" delay={((i % 5) + 1) * 90} className={`${t.span} min-h-0`}>
              <figure className={`mosaic-tile group relative h-full w-full overflow-hidden border border-line bg-band ${t.shape}`}>
                <Image
                  src={p.src}
                  alt={p.alt}
                  fill
                  sizes={t.sizes}
                  style={{ objectPosition: t.position, animationDelay: `${-i * 1.7}s` }}
                  className="mosaic-img object-cover"
                />
                <figcaption className={`${t.caption ?? "px-4"} pointer-events-none absolute inset-x-0 bottom-0 translate-y-full bg-gradient-to-t from-black/70 to-transparent pb-4 pt-10 text-sm text-white [text-shadow:0_1px_3px_rgb(0_0_0/0.7)] transition-transform duration-300 group-hover:translate-y-0 group-focus-within:translate-y-0`}>
                  {p.caption}
                </figcaption>
              </figure>
            </Reveal>
          );
        })}
      </ul>

      {/* Rotating seal on the corner where the text tile meets the photos (desktop only) */}
      <div className="pointer-events-none absolute left-1/2 top-[75%] z-10 hidden h-24 w-24 -translate-x-1/2 -translate-y-1/2 lg:block" aria-hidden="true">
        <div className="mosaic-seal relative h-full w-full rounded-full bg-yellow text-[#0F434A] shadow-xl ring-[3px] ring-[var(--bg,#F9FAF9)]">
          <svg viewBox="0 0 120 120" className="mosaic-spin absolute inset-0 h-full w-full">
            <defs><path id="seal-circle" d="M60,60 m-45,0 a45,45 0 1,1 90,0 a45,45 0 1,1 -90,0" /></defs>
            <text fill="currentColor" fontSize="9.5" fontWeight="600" textLength="278" lengthAdjust="spacing">
              <textPath href="#seal-circle">{`${badge.top} · ${badge.bottom} · `.toUpperCase()}</textPath>
            </text>
          </svg>
          <span className="absolute inset-0 flex items-center justify-center">
            <Image src="/images/ca-india-logo.png" alt="" width={512} height={391} className="h-9 w-auto" />
          </span>
        </div>
      </div>
    </div>
  );
}
