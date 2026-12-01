"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useEffect, useState } from "react";
import { Menu, X } from "lucide-react";
import { Logo } from "./Logo";
import { Icon } from "./Icon";
import { navLinks, services } from "@/data/site";

/**
 * Sticky header. Every practice area is always visible: a services bar under the main row on desktop,
 * and the full list inside the mobile drawer. There is no dropdown to open.
 */
export function Header() {
  const pathname = usePathname();
  const [mobileOpen, setMobileOpen] = useState(false);

  // Close the drawer on navigation
  useEffect(() => { setMobileOpen(false); }, [pathname]);

  // Esc closes the drawer; page scroll is locked while it is open
  useEffect(() => {
    const onKey = (e: KeyboardEvent) => { if (e.key === "Escape") setMobileOpen(false); };
    document.addEventListener("keydown", onKey);
    return () => document.removeEventListener("keydown", onKey);
  }, []);
  useEffect(() => {
    document.body.style.overflow = mobileOpen ? "hidden" : "";
    return () => { document.body.style.overflow = ""; };
  }, [mobileOpen]);

  const isActive = (href: string) => (href === "/" ? pathname === "/" : pathname === href || pathname.startsWith(`${href}/`));

  return (
    <header className="sticky top-0 z-50 border-b border-line bg-bg">
      <div className="container flex h-[72px] items-center justify-between gap-6">
        <Logo />

        <nav aria-label="Primary" className="hidden items-center gap-7 lg:flex">
          {navLinks.map((item) => (
            <Link
              key={item.href}
              href={item.href}
              aria-current={isActive(item.href) ? "page" : undefined}
              className="link-slide flex min-h-[44px] items-center text-[0.95rem] font-medium text-ink"
            >
              {item.label}
            </Link>
          ))}
        </nav>

        <div className="flex items-center gap-3">
          <Link href="/contact" className="btn btn-primary hidden px-5 py-2.5 sm:inline-flex">Book a Consultation</Link>
          <button
            type="button"
            className="flex h-11 w-11 items-center justify-center rounded-sm border border-line text-ink lg:hidden"
            aria-label={mobileOpen ? "Close menu" : "Open menu"}
            aria-expanded={mobileOpen}
            aria-controls="mobile-menu"
            onClick={() => setMobileOpen((v) => !v)}
          >
            {mobileOpen ? <X className="h-5 w-5" aria-hidden="true" /> : <Menu className="h-5 w-5" aria-hidden="true" />}
          </button>
        </div>
      </div>

      {/* Services bar (desktop): always visible */}
      <nav aria-label="Our services" className="hidden border-t border-line bg-band lg:block">
        <div className="container flex items-center gap-6">
          <Link href="/services" className="hidden shrink-0 text-xs font-semibold uppercase tracking-[0.14em] text-muted hover:text-ink xl:block">
            Our services
          </Link>
          <ul className="flex min-w-0 flex-1 items-center justify-between gap-x-4 overflow-x-auto">
            {services.map((s) => (
              <li key={s.slug} className="shrink-0">
                <Link
                  href={`/services/${s.slug}`}
                  aria-current={isActive(`/services/${s.slug}`) ? "page" : undefined}
                  className="link-slide flex min-h-[44px] items-center gap-2 whitespace-nowrap text-[0.88rem] font-medium text-ink"
                >
                  <Icon name={s.icon} className="hidden h-4 w-4 text-primary xl:block" strokeWidth={1.5} />
                  {s.shortTitle}
                </Link>
              </li>
            ))}
          </ul>
        </div>
      </nav>

      {/* Mobile drawer: services listed in full */}
      <div
        id="mobile-menu"
        className={`absolute inset-x-0 top-full h-[calc(100dvh-112px)] overflow-y-auto border-t border-line bg-bg lg:hidden ${mobileOpen ? "block" : "hidden"}`}
      >
        <nav aria-label="Mobile" className="container flex flex-col py-4">
          {navLinks.map((item) => (
            <div key={item.href} className="border-b border-line">
              <Link
                href={item.href}
                aria-current={isActive(item.href) ? "page" : undefined}
                className="flex min-h-[52px] items-center font-display text-xl text-ink aria-[current=page]:text-primary"
              >
                {item.label}
              </Link>
              {item.href === "/services" && (
                <ul className="mb-3 grid grid-cols-1 gap-1 pl-1">
                  {services.map((s) => (
                    <li key={s.slug}>
                      <Link href={`/services/${s.slug}`} className="flex min-h-[44px] items-center gap-3 text-[0.95rem] text-body">
                        <Icon name={s.icon} className="h-5 w-5 text-primary" /> {s.title}
                      </Link>
                    </li>
                  ))}
                </ul>
              )}
            </div>
          ))}
          <Link href="/contact" className="btn btn-primary mt-6">Book a Consultation</Link>
        </nav>
      </div>
    </header>
  );
}
