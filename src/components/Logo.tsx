import Image from "next/image";
import Link from "next/link";
import { firm } from "@/data/site";

const CA_LOGO = { width: 512, height: 391 };

/** CA India emblem + firm name. `onDark` is for the deep-teal footer (emblem sits on a white tile; transparent on the light header). */
export function Logo({ onDark = false }: { onDark?: boolean }) {
  return (
    <Link href="/" className="group flex items-center gap-3" aria-label={`${firm.name} – home`}>
      <Image
        src="/images/ca-india-logo.png"
        alt=""
        width={CA_LOGO.width}
        height={CA_LOGO.height}
        priority
        className={`h-12 w-auto shrink-0 rounded-sm ${onDark ? "bg-white p-1" : "dark:bg-white dark:p-1"}`}
      />
      <span className="flex flex-col leading-tight">
        <span className={`font-display text-lg font-semibold sm:text-xl ${onDark ? "text-on-footer" : "text-ink"}`}>{firm.name}</span>
        <span className={`hidden text-[0.68rem] font-medium uppercase tracking-[0.16em] sm:block ${onDark ? "text-on-footer/70" : "text-muted"}`}>
          {firm.tagline}
        </span>
      </span>
    </Link>
  );
}
