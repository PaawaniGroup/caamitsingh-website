import Link from "next/link";
import { ArrowRight, CalendarDays, Handshake, Scale, Users } from "lucide-react";
import { Counter } from "@/components/Counter";
import { CtaBand, SectionHeading, ServiceCard } from "@/components/Blocks";
import { HeroBackdrop } from "@/components/HeroBackdrop";
import { HeroFrame } from "@/components/HeroFrame";
import { CaptionedPhoto, Photo } from "@/components/Photo";
import { Icon } from "@/components/Icon";
import { Reveal } from "@/components/Reveal";
import { about, firm, founder, home, lifeAtFirm, officePhotos, photos, services } from "@/data/site";
import { PhotoMosaic } from "@/components/PhotoMosaic";
import { pageMeta } from "@/lib/seo";

export const metadata = pageMeta(
  "Chartered Accountant in Roorkee | Singh Amit & Associates",
  "Chartered Accountants in Roorkee, Uttarakhand: audit, income tax, GST, company registration, ROC compliance and business advisory under one roof.",
  "/",
  { absolute: true },
);

const statIcons = [CalendarDays, Users, Scale, Handshake];

/** Office tour for the hero slideshow: building, entrance, corridor, then the workspaces. */
const HERO_SLIDES = [photos.facadeZoom, photos.entrance, officePhotos[11], officePhotos[0], officePhotos[2], officePhotos[7], officePhotos[13], officePhotos[9]];

/** Order matters: PhotoMosaic places the first tile big, the third as an arch, and so on. */
const MOSAIC_PHOTOS = [0, 8, 13, 7, 9, 11, 3, 2, 4, 5].map((i) => officePhotos[i]);

export default function HomePage() {
  return (
    <>
      {/* HERO */}
      <section>
        <div className="bg-hero relative text-white">
          <HeroBackdrop src="/videos/office-tour.mp4" poster="/videos/office-tour-poster.jpg" />
          <div className="container relative z-10 grid items-center gap-10 pb-24 pt-10 md:pb-28 md:pt-12 lg:grid-cols-[1.1fr_0.9fr] lg:gap-16">
            <div>
              <p className="eyebrow !text-white hero-in">{home.hero.eyebrow}</p>
              <span className="brass-rule mt-3" aria-hidden="true" />
              <h1 className="hero-in-2 mt-6 text-4xl !text-white sm:text-5xl">{home.hero.title}</h1>
              <p className="hero-in-3 mt-6 max-w-2xl text-lg text-white/85">{home.hero.sub}</p>
              <div className="hero-in-3 mt-9 flex flex-wrap gap-4">
                <Link href="/services" className="btn btn-accent">Explore Services <ArrowRight className="h-4 w-4" aria-hidden="true" /></Link>
                <Link href="/contact" className="btn btn-outline-light">Book a Consultation</Link>
              </div>
            </div>
            <div className="hero-in-3">
              <HeroFrame photos={HERO_SLIDES} />
            </div>
          </div>
        </div>

        {/* Practice areas: visible the moment the page opens, overlapping the hero's bottom edge */}
        <div className="container relative z-10 -mt-14">
          <nav aria-label="Our practice areas">
            <ul className="grid grid-cols-2 gap-3 md:grid-cols-3 lg:grid-cols-6">
              {services.map((sv) => (
                <li key={sv.slug}>
                  <Link
                    href={`/services/${sv.slug}`}
                    className="group flex h-full flex-col gap-3 rounded-2xl border border-line bg-surface p-4 transition-colors hover:border-primary md:p-5"
                  >
                    <span className="flex h-11 w-11 items-center justify-center rounded-sm bg-primary text-on-primary">
                      <Icon name={sv.icon} className="h-5 w-5" strokeWidth={1.5} />
                    </span>
                    <span className="font-display text-[1.02rem] font-semibold leading-snug text-ink">{sv.shortTitle}</span>
                    <span className="mt-auto inline-flex items-center gap-1 text-xs font-semibold text-primary">
                      {sv.subServices.length} services <ArrowRight className="h-3.5 w-3.5 transition-transform group-hover:translate-x-1" aria-hidden="true" />
                    </span>
                  </Link>
                </li>
              ))}
            </ul>
          </nav>
        </div>
      </section>

      {/* FACTS */}
      <section aria-label="The firm at a glance" className="pt-10">
        <div className="container">
          <dl className="grid grid-cols-2 rounded-2xl border border-line bg-band md:grid-cols-4">
            {home.stats.map((st, i) => {
              const StatIcon = statIcons[i];
              return (
                <div key={st.label} className={`flex flex-col gap-1 px-5 py-6 md:px-7 md:py-7 ${i % 2 === 1 ? "border-l border-line" : ""} ${i > 0 ? "md:border-l md:border-line" : ""} ${i > 1 ? "border-t border-line md:border-t-0" : ""}`}>
                  <dd className="order-1 flex items-center gap-3 font-display text-3xl font-semibold text-ink md:text-4xl">
                    <StatIcon className="h-6 w-6 shrink-0 text-primary" strokeWidth={1.5} aria-hidden="true" />
                    {st.value !== undefined ? <Counter to={st.value} suffix={st.suffix} /> : <span className="text-lg md:text-xl">{st.text}</span>}
                  </dd>
                  <dt className="order-2 text-xs font-semibold uppercase tracking-[0.12em] text-muted">{st.label}</dt>
                </div>
              );
            })}
          </dl>
        </div>
      </section>

      {/* ABOUT PREVIEW: the text is a tile inside the photo grid, so words and pictures read as one piece */}
      <section className="section">
        <div className="container">
          <PhotoMosaic photos={MOSAIC_PHOTOS} badge={{ top: "Chartered Accountancy", bottom: firm.city }}>
            <p className="text-xs font-semibold uppercase tracking-[0.18em] text-yellow">About the firm</p>
            <h2 className="mt-2 text-3xl !text-on-primary md:text-4xl">{`About ${firm.name}`}</h2>
            <span className="mt-4 block h-[3px] w-12 bg-yellow" aria-hidden="true" />
            <p className="mt-5 text-base leading-7 !text-on-primary/90">{about.paragraphs[0]}</p>
            <p className="mt-3 text-base leading-7 !text-on-primary/90">{about.paragraphs[2]}</p>
            <Link href="/about" className="btn btn-accent mt-6 self-start">Read More<span className="sr-only"> about {firm.name}</span> <ArrowRight className="h-4 w-4" aria-hidden="true" /></Link>
          </PhotoMosaic>
        </div>
      </section>

      {/* SERVICES GRID */}
      <section className="section bg-mist">
        <div className="container">
          <Reveal>
            <SectionHeading center eyebrow="Practice areas" title="Our Professional Services" intro="Financial, taxation, legal and business advisory solutions from one multidisciplinary team." />
          </Reveal>
          <div className="mt-14 grid gap-6 md:grid-cols-2 lg:grid-cols-3">
            {services.map((s, i) => (
              <Reveal key={s.slug} delay={(i % 3) * 90} className="h-full">
                <ServiceCard service={s} />
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      {/* WHY CHOOSE US */}
      <section className="section">
        <div className="container">
          <Reveal>
            <SectionHeading center eyebrow="Our approach" title={about.whyHeading} intro={about.whyParagraphs[0]} />
          </Reveal>
          <div className="mt-14 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
            {home.whyChooseTiles.map((t, i) => (
              <Reveal key={t.title} delay={(i % 3) * 90}>
                <div className="card card-hover h-full p-7">
                  <span className="flex h-12 w-12 items-center justify-center rounded-sm bg-primary text-on-primary">
                    <Icon name={t.icon} className="h-6 w-6" />
                  </span>
                  <h3 className="mt-5 text-xl">{t.title}</h3>
                  <p className="mt-2 text-[0.95rem]">{t.text}</p>
                </div>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      {/* OUR PEOPLE */}
      <section aria-labelledby="people-heading" className="relative isolate overflow-hidden bg-band">
        <Photo photo={photos.team} ratio="" sizes="100vw" className="!absolute !inset-0 !rounded-none !border-0" position="center 40%" />
        <div className="absolute inset-0 bg-gradient-to-t from-bg via-bg/90 to-bg/60 md:via-bg/80 md:to-bg/10" aria-hidden="true" />
        <div className="container relative flex min-h-[420px] items-end pb-10 pt-40 md:min-h-[560px] md:pb-14">
          <Reveal className="max-w-3xl">
            <p className="eyebrow">Our people</p>
            <h2 id="people-heading" className="mt-3 text-3xl md:text-4xl">43 professionals and staff under one roof</h2>
            <span className="brass-rule mt-5" aria-hidden="true" />
            <p className="mt-5 text-lg text-muted">Chartered Accountants, Company Secretaries and Advocates working together as one multidisciplinary team.</p>
            <Link href="/team" className="btn btn-primary mt-7">Meet the team <ArrowRight className="h-4 w-4" aria-hidden="true" /></Link>
          </Reveal>
        </div>
      </section>

      {/* FOUNDER SPOTLIGHT */}
      <section className="section bg-sage">
        <div className="container grid items-center gap-12 lg:grid-cols-[minmax(0,380px)_1fr] lg:gap-20">
          <Reveal>
            <Photo photo={photos.founder} ratio="aspect-[4/5]" sizes="(min-width: 1024px) 380px, 90vw" position="50% 30%" className="mx-auto w-full max-w-sm" />
          </Reveal>
          <Reveal delay={100}>
            <p className="eyebrow">Founder &amp; Managing Partner</p>
            <h2 className="mt-3 text-3xl md:text-4xl">{founder.name}</h2>
            <ul className="mt-5 flex flex-wrap gap-2" aria-label="Credentials">
              {founder.badges.map((b) => (
                <li key={b} className="rounded-sm border border-ink/25 px-4 py-1 text-sm font-semibold text-ink">{b}</li>
              ))}
            </ul>
            <figure className="mt-8 border-l-2 border-line pl-6">
              <figcaption className="eyebrow">Professional philosophy</figcaption>
              <blockquote className="mt-3 font-display text-xl leading-relaxed text-ink md:text-2xl">
                {founder.philosophy}
              </blockquote>
            </figure>
            <Link href="/founder" className="btn btn-primary mt-9">View full profile <ArrowRight className="h-4 w-4" aria-hidden="true" /></Link>
          </Reveal>
        </div>
      </section>

      {/* INDUSTRIES */}
      <section className="section">
        <div className="container">
          <Reveal>
            <SectionHeading center eyebrow="Sectors" title="Industries Served" intro="Professional experience spanning manufacturing, banking, infrastructure, real estate, education, healthcare, government organisations, and other business sectors." />
          </Reveal>
          <Reveal>
            <ul className="mt-12 flex flex-wrap justify-center gap-4">
              {home.industries.map((i) => (
                <li key={i.label} className="flex min-h-[48px] items-center gap-3 rounded-sm border border-line bg-surface px-6 py-2.5 transition-colors hover:border-ink/40">
                  <Icon name={i.icon} className="h-5 w-5 text-ink" />
                  <span className="font-medium text-ink">{i.label}</span>
                </li>
              ))}
            </ul>
          </Reveal>
        </div>
      </section>

      {/* PROCESS */}
      <section className="section bg-band">
        <div className="container">
          <Reveal>
            <SectionHeading center eyebrow="How we work" title="Our Process" />
          </Reveal>
          <ol className="mt-14 grid gap-x-8 gap-y-10 md:grid-cols-5">
            {home.process.map((p, i) => (
              <Reveal key={p.title} as="li" delay={i * 90} className="border-t-2 border-ink pt-5">
                <span className="font-display text-2xl text-muted">{String(i + 1).padStart(2, "0")}</span>
                <h3 className="mt-3 text-xl">{p.title}</h3>
                <p className="mt-2 text-[0.92rem]">{p.text}</p>
              </Reveal>
            ))}
          </ol>
        </div>
      </section>

      {/* EVENTS & GATHERINGS */}
      <section className="section">
        <div className="container">
          <Reveal className="flex flex-wrap items-end justify-between gap-6">
            <SectionHeading eyebrow={lifeAtFirm.eyebrow} title={lifeAtFirm.heading} intro={lifeAtFirm.intro} />
            <Link href="/about#life-at-the-firm" className="btn btn-outline">View all<span className="sr-only"> events and gatherings</span> <ArrowRight className="h-4 w-4" aria-hidden="true" /></Link>
          </Reveal>
          <div className="mt-12 grid gap-6 md:grid-cols-3">
            {[photos.wofa, photos.training, photos.diwaliSeated].map((p, i) => (
              <Reveal key={p.src} delay={i * 90}>
                <CaptionedPhoto photo={p} ratio="aspect-[4/3]" sizes="(min-width: 768px) 33vw, 100vw" />
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      <CtaBand />
    </>
  );
}
