"use client";

import { useEffect, useMemo, useRef, useState } from "react";
import { Search, SlidersHorizontal } from "lucide-react";
import ShopCard from "./ShopCard";

const KINDS = [
  { key: "all", label: "Everything" },
  { key: "insta", label: "📱 Instagram finds" },
  { key: "market", label: "🛍 Markets" },
  { key: "shop", label: "🏷 Shops" },
  { key: "reel-spot", label: "📸 Reel spots" },
  { key: "event", label: "🎄 December pop-ups" },
];

export default function ShoppingGuide({ places, meta }) {
  const [kind, setKind] = useState("all");
  const [tag, setTag] = useState("all");
  const [q, setQ] = useState("");
  const filtersRef = useRef(null);
  const [filtersOut, setFiltersOut] = useState(false);

  useEffect(() => {
    const el = filtersRef.current;
    if (!el || typeof IntersectionObserver === "undefined") return;
    const io = new IntersectionObserver(
      ([e]) => setFiltersOut(!e.isIntersecting && e.boundingClientRect.top < 0),
      { rootMargin: "-64px 0px 0px 0px" }
    );
    io.observe(el);
    return () => io.disconnect();
  }, []);

  const filterCount = (kind !== "all" ? 1 : 0) + (tag !== "all" ? 1 : 0) + (q.trim() ? 1 : 0);

  const tags = useMemo(() => {
    const counts = new Map();
    for (const p of places) for (const t of p.goodFor) counts.set(t, (counts.get(t) || 0) + 1);
    return [...counts.entries()].sort((a, b) => b[1] - a[1]).map(([t]) => t);
  }, [places]);

  const shown = places.filter((p) => {
    if (kind === "insta" ? !p.instaFind : kind !== "all" && p.kind !== kind) return false;
    if (tag !== "all" && !p.goodFor.includes(tag)) return false;
    if (q.trim()) {
      const hay = `${p.name} ${p.area} ${p.goodFor.join(" ")} ${p.why} ${p.address || ""}`.toLowerCase();
      if (!hay.includes(q.trim().toLowerCase())) return false;
    }
    return true;
  });

  const chip = (active) =>
    `inline-flex min-h-11 items-center rounded-full border px-3.5 py-2 text-[13px] font-semibold whitespace-nowrap transition-colors ${
      active ? "border-rose-deep/40 bg-rose-deep/15 text-rose-deep" : "border-line bg-surface text-ink-2 hover:bg-surface-2"
    }`;

  return (
    <section className="mx-auto max-w-3xl px-4 py-10 sm:px-6">
      <div className="mb-6 text-center">
        <span className="text-xs font-semibold tracking-wide text-rose-deep uppercase">Shopping research</span>
        <h2 className="font-display mt-1 text-3xl font-semibold text-ink sm:text-4xl">Where to shop</h2>
        <p className="mx-auto mt-2 max-w-lg text-sm text-ink-2">{meta.intro}</p>
      </div>

      <div ref={filtersRef} className="mb-6 scroll-mt-20 space-y-3">
        <label className="flex items-center gap-2 rounded-full border border-line bg-surface px-4 py-2 shadow-soft">
          <Search size={15} className="text-ink-3" />
          <input
            value={q}
            onChange={(e) => setQ(e.target.value)}
            placeholder="Search a place, area or thing (boots, sarees…)"
            className="w-full bg-transparent text-base text-ink outline-none placeholder:text-ink-3 sm:text-sm"
          />
        </label>
        <div className="flex flex-wrap gap-2">
          {KINDS.map((k) => (
            <button key={k.key} onClick={() => setKind(k.key)} className={chip(kind === k.key)}>
              {k.label}
            </button>
          ))}
        </div>
        <div className="flex flex-wrap gap-2">
          <button onClick={() => setTag("all")} className={chip(tag === "all")}>
            All types
          </button>
          {tags.map((t) => (
            <button key={t} onClick={() => setTag(t)} className={chip(tag === t)}>
              {t}
            </button>
          ))}
        </div>
        <p className="text-[13px] text-ink-2">
          {shown.length} of {places.length} places · ₹ = budget, ₹₹ = mid, ₹₹₹ = premium, ₹₹₹₹ = luxury
        </p>
      </div>

      <div className="grid gap-4 sm:grid-cols-2">
        {shown.map((p) => (
          <ShopCard key={p.id} place={p} />
        ))}
      </div>
      {!shown.length && <p className="py-10 text-center text-sm text-ink-2">Nothing matches that filter.</p>}

      {filtersOut && (
        <button
          type="button"
          onClick={() => filtersRef.current?.scrollIntoView({ behavior: "smooth", block: "start" })}
          className="fixed right-4 bottom-5 z-40 inline-flex min-h-12 items-center gap-2 rounded-full bg-rose-deep px-5 text-sm font-semibold text-white shadow-lift transition-transform active:scale-95 sm:right-6 sm:bottom-6"
          style={{ marginBottom: "env(safe-area-inset-bottom)" }}
        >
          <SlidersHorizontal size={16} /> Filters
          {filterCount > 0 && (
            <span className="rounded-full bg-white/25 px-1.5 text-xs">{filterCount}</span>
          )}
        </button>
      )}
    </section>
  );
}
