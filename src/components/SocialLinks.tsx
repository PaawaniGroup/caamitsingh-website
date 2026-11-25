import { social } from "@/data/site";

/** Brand glyphs (24px grid), drawn inline because lucide ships no brand icons. */
const glyphs: Record<(typeof social)[number]["id"], React.ReactNode> = {
  instagram: (
    <>
      <rect x="3" y="3" width="18" height="18" rx="5" fill="none" stroke="currentColor" strokeWidth="1.8" />
      <circle cx="12" cy="12" r="4.2" fill="none" stroke="currentColor" strokeWidth="1.8" />
      <circle cx="17.4" cy="6.6" r="1.2" fill="currentColor" />
    </>
  ),
  facebook: <path fill="currentColor" d="M13.5 21v-8h2.7l.5-3.2h-3.2V7.9c0-.9.4-1.7 1.8-1.7h1.5V3.4S15.5 3.2 14.3 3.2c-2.6 0-4.1 1.5-4.1 4.2v2.4H7.5V13h2.7v8h3.3z" />,
  linkedin: <path fill="currentColor" d="M5 9h3.4v10.5H5V9zm1.7-5.2a2 2 0 1 1 0 4 2 2 0 0 1 0-4zM10.6 9h3.2v1.4h.1c.5-.9 1.6-1.7 3.3-1.7 3.5 0 4.1 2.3 4.1 5.3v5.5h-3.4v-4.9c0-1.2 0-2.7-1.7-2.7s-1.9 1.3-1.9 2.6v5h-3.4V9z" />,
  youtube: (
    <>
      <rect x="2.5" y="5.5" width="19" height="13" rx="3.5" fill="none" stroke="currentColor" strokeWidth="1.8" />
      <path fill="currentColor" d="M10.2 9.3v5.4l4.6-2.7-4.6-2.7z" />
    </>
  ),
};

/** Row of round social icons. `className` styles each link (colour, hover). */
export function SocialLinks({ className = "", size = "h-11 w-11", iconSize = "h-5 w-5" }: { className?: string; size?: string; iconSize?: string }) {
  return (
    <ul className="flex items-center gap-2" aria-label="Social media profiles">
      {social.map((s) => (
        <li key={s.id}>
          <a
            href={s.href}
            target="_blank"
            rel="noopener noreferrer"
            aria-label={`${s.label} (opens in a new tab)`}
            title={s.label}
            className={`flex ${size} items-center justify-center rounded-full transition-colors duration-200 ${className}`}
          >
            <svg viewBox="0 0 24 24" className={iconSize} aria-hidden="true">{glyphs[s.id]}</svg>
          </a>
        </li>
      ))}
    </ul>
  );
}

/** Slim fixed rail on the left edge (desktop), so profiles are visible on every page. */
export function SocialRail() {
  return (
    <aside aria-label="Follow us" className="fixed left-0 top-1/2 z-40 hidden -translate-y-1/2 xl:block">
      <ul className="flex flex-col overflow-hidden rounded-r-lg border border-l-0 border-line bg-surface">
        {social.map((s) => (
          <li key={s.id} className="border-b border-line last:border-b-0">
            <a
              href={s.href}
              target="_blank"
              rel="noopener noreferrer"
              aria-label={`${s.label} (opens in a new tab)`}
              title={s.label}
              className="flex h-12 w-12 items-center justify-center text-ink transition-colors hover:bg-primary hover:text-on-primary"
            >
              <svg viewBox="0 0 24 24" className="h-5 w-5" aria-hidden="true">{glyphs[s.id]}</svg>
            </a>
          </li>
        ))}
      </ul>
    </aside>
  );
}
