import { MapPin, Globe, Phone, Clock, Camera, AlertCircle } from "lucide-react";
import { mapsSearchUrl } from "@/lib/trip";

const KIND_LABEL = { market: "🛍 Market", mall: "🏬 Mall", shop: "🏷 Shop", "reel-spot": "📸 Reel spot", event: "🎄 December pop-up" };

const linkCls =
  "inline-flex items-center gap-1.5 rounded-full border border-line bg-surface-2 min-h-11 px-3.5 py-2 text-[13px] font-semibold text-ink-2 transition-colors hover:border-rose-deep/40 hover:text-rose-deep";

export default function ShopCard({ place }) {
  const p = place;
  const insta = p.instagram ? p.instagram.replace(/^@/, "") : null;
  return (
    <article className="flex flex-col gap-2.5 rounded-2xl border border-line bg-surface p-4 shadow-soft">
      <div className="flex items-start justify-between gap-2">
        <h3 className="font-display text-base leading-snug font-semibold text-ink">{p.name}</h3>
        <span className="shrink-0 rounded-full bg-lavender/20 px-2.5 py-0.5 text-xs font-semibold whitespace-nowrap text-lavender-deep">
          {KIND_LABEL[p.kind] || "🛍"}
        </span>
      </div>

      <div className="flex flex-wrap items-center gap-x-3 gap-y-1 text-[13px] text-ink-2">
        <span>📍 {p.area}</span>
        <span className="font-semibold text-ink-2">{p.priceLevel}</span>
        {p.instaFind && (
          <span className="inline-flex items-center gap-1 rounded-full bg-rose/15 px-2 py-0.5 text-xs font-semibold text-rose-deep">
            📱 Insta find
          </span>
        )}
        {p.status === "check first" && (
          <span className="inline-flex items-center gap-1 rounded-full bg-gold/20 px-2 py-0.5 text-xs font-semibold text-ink-2">
            <AlertCircle size={11} /> Check first
          </span>
        )}
      </div>
      {p.address && <p className="text-xs text-ink-2">{p.address}</p>}

      <div className="flex flex-wrap gap-1">
        {p.goodFor.map((t) => (
          <span key={t} className="rounded-full bg-rose/15 px-2 py-0.5 text-xs font-semibold text-rose-deep">
            {t}
          </span>
        ))}
      </div>

      <p className="text-sm leading-relaxed text-ink-2">{p.why}</p>
      {p.priceNote && <p className="text-[13px] text-ink-2">💰 {p.priceNote}</p>}

      {p.tips?.length > 0 && (
        <ul className="list-disc space-y-0.5 pl-4 text-[13px] leading-relaxed text-ink-2 marker:text-rose-deep/60">
          {p.tips.map((t, i) => (
            <li key={i}>{t}</li>
          ))}
        </ul>
      )}

      {p.hours && (
        <p className="inline-flex items-start gap-1 text-[13px] text-ink-2">
          <Clock size={13} className="mt-0.5 shrink-0" /> {p.hours}
        </p>
      )}
      {p.weeklyOff && <p className="text-[13px] text-ink-2">🚪 Weekly off: {p.weeklyOff}</p>}

      <div className="mt-auto flex flex-wrap gap-1.5 pt-1">
        <a href={p.mapsUrl || mapsSearchUrl(p.name, p.area)} target="_blank" rel="noopener noreferrer" className={linkCls}>
          <MapPin size={13} /> Google Maps
        </a>
        {p.website && (
          <a href={p.website} target="_blank" rel="noopener noreferrer" className={linkCls}>
            <Globe size={13} /> Website
          </a>
        )}
        {insta && (
          <a href={`https://www.instagram.com/${insta}/`} target="_blank" rel="noopener noreferrer" className={linkCls}>
            <Camera size={13} /> @{insta}
          </a>
        )}
        {p.phone && (
          <a href={`tel:${p.phone.replace(/[^+\d]/g, "")}`} className={linkCls}>
            <Phone size={13} /> {p.phone}
          </a>
        )}
      </div>
    </article>
  );
}
