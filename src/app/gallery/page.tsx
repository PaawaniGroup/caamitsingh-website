import { CtaBand, SectionHeading } from "@/components/Blocks";
import { GalleryGrid } from "@/components/GalleryGrid";
import { PageHero } from "@/components/PageHero";
import { Reveal } from "@/components/Reveal";
import { gallery, galleryIntro } from "@/data/site";
import { pageMeta } from "@/lib/seo";

export const metadata = pageMeta(
  "Gallery | Events, Training & Office | Singh Amit & Associates, Roorkee",
  "Photographs of the office, internal training sessions, professional events and team celebrations at Singh Amit & Associates, Chartered Accountants in Roorkee, Uttarakhand.",
  "/gallery",
);

export default function GalleryPage() {
  return (
    <>
      <PageHero eyebrow="Life at the firm" title={galleryIntro.heading} sub={galleryIntro.subheading} crumbs={[{ label: "Gallery" }]} />

      <section className="section pb-4">
        <div className="container">
          <nav aria-label="Jump to a gallery">
            <ul className="flex flex-wrap gap-3">
              {gallery.map((g) => (
                <li key={g.id}>
                  <a href={`#${g.id}`} className="flex min-h-[44px] items-center rounded-sm border border-line bg-surface px-5 py-2 text-sm font-medium text-ink transition-colors hover:border-ink/40">
                    {g.title} <span className="ml-2 text-muted">{g.items.length}</span>
                  </a>
                </li>
              ))}
            </ul>
          </nav>
        </div>
      </section>

      {gallery.map((g, i) => (
        <section key={g.id} id={g.id} className={`section ${i % 2 === 1 ? "bg-band" : ""}`}>
          <div className="container">
            <Reveal>
              <SectionHeading eyebrow={`${g.items.length} photos`} title={g.title} intro={g.intro} />
            </Reveal>
            <div className="mt-10">
              <GalleryGrid items={g.items} label={g.title} />
            </div>
          </div>
        </section>
      ))}

      <CtaBand />
    </>
  );
}
