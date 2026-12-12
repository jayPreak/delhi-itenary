"use client";

import { useMemo, useState } from "react";
import { Search } from "lucide-react";
import ShopCard from "./ShopCard";

const KINDS = [
  { key: "all", label: "Everything" },
  { key: "market", label: "🛍 Markets" },
  { key: "mall", label: "🏬 Malls" },
  { key: "shop", label: "🏷 Shops" },
  { key: "reel-spot", label: "📸 Reel spots" },
  { key: "event", label: "🎄 December pop-ups" },
];

export default function ShoppingGuide({ places, meta }) {
  const [kind, setKind] = useState("all");
  const [tag, setTag] = useState("all");
  const [q, setQ] = useState("");

  const tags = useMemo(() => {
    const counts = new Map();
    for (const p of places) for (const t of p.goodFor) counts.set(t, (counts.get(t) || 0) + 1);
    return [...counts.entries()].sort((a, b) => b[1] - a[1]).map(([t]) => t);
  }, [places]);

  const shown = places.filter((p) => {
    if (kind !== "all" && p.kind !== kind) return false;
    if (tag !== "all" && !p.goodFor.includes(tag)) return false;
    if (q.trim()) {
      const hay = `${p.name} ${p.area} ${p.goodFor.join(" ")} ${p.why} ${p.address || ""}`.toLowerCase();
      if (!hay.includes(q.trim().toLowerCase())) return false;
    }
    return true;
  });

  const chip = (active) =>
    `rounded-full border px-3 py-1 text-xs font-semibold whitespace-nowrap transition-colors ${
      active ? "border-rose-deep/40 bg-rose-deep/15 text-rose-deep" : "border-line bg-surface text-ink-2 hover:bg-surface-2"
    }`;

  return (
    <section className="mx-auto max-w-3xl px-4 py-10 sm:px-6">
      <div className="mb-6 text-center">
        <span className="text-xs font-semibold tracking-wide text-rose-deep uppercase">Shopping research</span>
        <h2 className="font-display mt-1 text-3xl font-semibold text-ink sm:text-4xl">Where to shop</h2>
        <p className="mx-auto mt-2 max-w-lg text-sm text-ink-2">{meta.intro}</p>
      </div>

      <div className="mb-6 space-y-3">
        <label className="flex items-center gap-2 rounded-full border border-line bg-surface px-4 py-2 shadow-soft">
          <Search size={15} className="text-ink-3" />
          <input
            value={q}
            onChange={(e) => setQ(e.target.value)}
            placeholder="Search a place, area or thing (boots, sarees…)"
            className="w-full bg-transparent text-sm text-ink outline-none placeholder:text-ink-3"
          />
        </label>
        <div className="flex flex-wrap gap-1.5">
          {KINDS.map((k) => (
            <button key={k.key} onClick={() => setKind(k.key)} className={chip(kind === k.key)}>
              {k.label}
            </button>
          ))}
        </div>
        <div className="flex flex-wrap gap-1.5">
          <button onClick={() => setTag("all")} className={chip(tag === "all")}>
            All types
          </button>
          {tags.map((t) => (
            <button key={t} onClick={() => setTag(t)} className={chip(tag === t)}>
              {t}
            </button>
          ))}
        </div>
        <p className="text-xs text-ink-3">
          {shown.length} of {places.length} places · ₹ = budget, ₹₹ = mid, ₹₹₹ = premium, ₹₹₹₹ = luxury
        </p>
      </div>

      <div className="grid gap-4 sm:grid-cols-2">
        {shown.map((p) => (
          <ShopCard key={p.id} place={p} />
        ))}
      </div>
      {!shown.length && <p className="py-10 text-center text-sm text-ink-3">Nothing matches that filter.</p>}
    </section>
  );
}
