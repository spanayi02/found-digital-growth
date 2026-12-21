"use client";

import Link from "next/link";
import { useEffect, useState } from "react";
import { ArrowRight } from "lucide-react";
import { festiveOffer } from "@/lib/offers";
import type { Locale } from "@/lib/i18n";

/** The Christmas offer card on the homepage hero: headline price, the regular price struck through and a live countdown. */
export function HomeOffer({ locale, href }: { locale: Locale; href: string }) {
  const copy = festiveOffer.home[locale];
  const labels = festiveOffer.countdown[locale];
  const [left, setLeft] = useState<number | null>(null);

  useEffect(() => {
    const end = new Date(festiveOffer.endsAt).getTime();
    const tick = () => setLeft(Math.max(0, end - Date.now()));
    tick();
    const id = window.setInterval(tick, 1000);
    return () => window.clearInterval(id);
  }, []);

  const s = left === null ? null : Math.floor(left / 1000);
  const parts: [string, number | null][] = [
    [labels.days, s === null ? null : Math.floor(s / 86400)],
    [labels.hours, s === null ? null : Math.floor((s % 86400) / 3600)],
    [labels.minutes, s === null ? null : Math.floor((s % 3600) / 60)],
    [labels.seconds, s === null ? null : s % 60],
  ];

  return (
    <Link className="home-offer-card" href={href}>
      <span className="home-offer-top">
        <b>{festiveOffer.label[locale]}</b>
        <span>{copy.ends}</span>
      </span>
      <span className="home-offer-price">
        <span className="home-offer-lead">{copy.lead}</span>
        <strong>{copy.price}</strong>
        <s>{copy.was}</s>
      </span>
      <span className="home-offer-note">{copy.note}</span>
      <span className="home-offer-foot">
        {left !== 0 && (
          <span className="home-offer-timer" role="timer" aria-label={`${copy.left} ${s === null ? "" : parts.map(([l, v]) => `${v} ${l}`).join(", ")}`}>
            <small>{copy.left}</small>
            {parts.map(([label, value]) => (
              <span key={label} aria-hidden="true"><b>{value === null ? "--" : String(value).padStart(2, "0")}</b><i>{label}</i></span>
            ))}
          </span>
        )}
        <span className="home-offer-cta">{copy.cta} <ArrowRight aria-hidden="true" /></span>
      </span>
    </Link>
  );
}
