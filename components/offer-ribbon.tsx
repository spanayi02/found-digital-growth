"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { festiveOffer } from "@/lib/offers";
import { localizePath, type Locale } from "@/lib/i18n";

/** The offer ribbon under the header on every public page while lib/offers.ts has an offer on. Links to pricing. */
export function OfferRibbon({ locale }: { locale: Locale }) {
  const pathname = usePathname();
  if (!festiveOffer.active || pathname.includes("/admin")) return null;
  const items = festiveOffer.ribbon[locale];
  return (
    <Link className="offer-ribbon" href={localizePath(locale, "/pricing")} aria-label={`${festiveOffer.label[locale]}: ${items.slice(1).join(", ")}`}>
      <span className="offer-ribbon-track" aria-hidden="true">
        {[0, 1].map((copyIndex) => (
          <span className="offer-ribbon-run" key={copyIndex}>
            {[...items, ...items].map((item, i) => <span key={i}>{item}</span>)}
          </span>
        ))}
      </span>
    </Link>
  );
}
