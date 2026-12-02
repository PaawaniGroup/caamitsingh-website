import { Phone } from "lucide-react";
import { contact } from "@/data/site";
import { WhatsAppIcon } from "@/components/WhatsAppIcon";

/** Floating WhatsApp button on every screen size; call button on mobile only. */
export function FloatingContact() {
  return (
    <div className="fixed bottom-4 right-4 z-40 flex flex-col gap-3">
      <a
        href={`tel:${contact.phoneTel}`}
        aria-label="Call the office"
        className="flex h-12 w-12 items-center justify-center rounded-full bg-primary text-on-primary shadow-lg md:hidden"
      >
        <Phone className="h-5 w-5" aria-hidden="true" />
      </a>
      <a
        href={`https://wa.me/${contact.whatsapp}`}
        target="_blank"
        rel="noopener noreferrer"
        aria-label="Chat on WhatsApp (opens in a new tab)"
        className="flex h-14 w-14 items-center justify-center rounded-full bg-[#128C7E] text-white shadow-lg transition hover:scale-105 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#128C7E]"
      >
        <WhatsAppIcon className="h-8 w-8" />
      </a>
    </div>
  );
}
