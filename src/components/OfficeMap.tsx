import { ExternalLink, MapPin } from "lucide-react";
import { contact, firm } from "@/data/site";

/**
 * Embedded Google Map of the office. An address card sits behind the iframe, so the box is never
 * empty while the map loads (or if a visitor's network blocks Google Maps).
 */
export function OfficeMap({ className = "h-64" }: { className?: string }) {
  return (
    <div>
      <div className={`relative w-full overflow-hidden rounded-sm border border-line bg-band ${className}`}>
        <div className="absolute inset-0 flex flex-col items-center justify-center gap-2 px-6 text-center text-ink">
          <MapPin className="h-7 w-7 text-primary" aria-hidden="true" />
          <p className="font-display text-lg">{firm.name}</p>
          <p className="text-sm text-body">{contact.addressLines.join(", ")}</p>
        </div>
        <iframe
          title={`Map showing the ${firm.name} office, ${contact.addressLines[0]}, ${firm.city}`}
          src={contact.mapEmbedUrl}
          loading="lazy"
          referrerPolicy="no-referrer-when-downgrade"
          className="relative h-full w-full border-0 bg-transparent"
        />
      </div>
      <a
        href={contact.mapLinkUrl}
        target="_blank"
        rel="noopener noreferrer"
        className="mt-3 inline-flex min-h-[44px] items-center gap-2 text-sm font-medium text-current underline underline-offset-4"
      >
        Open in Google Maps <ExternalLink className="h-4 w-4" aria-hidden="true" />
        <span className="sr-only"> (opens in a new tab)</span>
      </a>
    </div>
  );
}
