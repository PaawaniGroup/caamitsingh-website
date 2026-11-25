import Link from "next/link";
import { firm } from "@/data/site";

/** Wordmark: "SA&A" monogram + firm name. `onDark` is for the deep-teal footer. Replace the monogram box with <Image> when a logo file is ready. */
export function Logo({ onDark = false }: { onDark?: boolean }) {
  return (
    <Link href="/" className="group flex items-center gap-3" aria-label={`${firm.name} – home`}>
      <span
        className={`flex h-11 w-11 shrink-0 items-center justify-center rounded-sm font-display text-[0.95rem] font-semibold tracking-tight ${
          onDark ? "bg-yellow text-[#0F434A]" : "bg-primary text-on-primary"
        }`}
      >
        {firm.shortName}
      </span>
      <span className="flex flex-col leading-tight">
        <span className={`font-display text-lg font-semibold sm:text-xl ${onDark ? "text-on-footer" : "text-ink"}`}>{firm.name}</span>
        <span className={`hidden text-[0.68rem] font-medium uppercase tracking-[0.16em] sm:block ${onDark ? "text-on-footer/70" : "text-muted"}`}>
          {firm.tagline}
        </span>
      </span>
    </Link>
  );
}
