"use client";

import { useMemo, useState } from "react";
import { CirclePlay, Heart, Search } from "lucide-react";

const PAGE = 24;

function reelLabel(i, n) {
  return n > 1 ? `Saved reel ${i + 1}` : "Saved reel";
}

export default function SavedPlaces({ places, tags, areas }) {
  const [tag, setTag] = useState("All");
  const [area, setArea] = useState("All areas");
  const [text, setText] = useState("");
  const [limit, setLimit] = useState(PAGE);

  const counts = useMemo(() => {
    const c = {};
    for (const p of places) {
      if (area !== "All areas" && p.area !== area) continue;
      for (const t of p.tags) c[t] = (c[t] || 0) + 1;
    }
    return c;
  }, [places, area]);

  const shown = useMemo(() => {
    const q = text.trim().toLowerCase();
    return places.filter(
      (p) =>
        (tag === "All" || p.tags.includes(tag)) &&
        (area === "All areas" || p.area === area) &&
        (!q || `${p.name} ${p.says} ${p.info}`.toLowerCase().includes(q))
    );
  }, [places, tag, area, text]);

  const reset = (fn) => (v) => {
    fn(v);
    setLimit(PAGE);
  };
  const pickTag = reset(setTag);
  const pickArea = reset(setArea);
  const pickText = reset(setText);
  const total = area === "All areas" ? places.length : places.filter((p) => p.area === area).length;

  const chip = (on) =>
    `inline-flex min-h-10 shrink-0 items-center gap-1.5 rounded-full border px-3.5 text-[13px] font-semibold whitespace-nowrap transition-colors ${
      on ? "border-rose-deep/40 bg-rose-deep/15 text-rose-deep" : "border-line bg-surface text-ink-2 hover:bg-surface-2"
    }`;

  return (
    <section id="saved" aria-labelledby="saved-h" className="mx-auto mt-4 max-w-6xl scroll-mt-20 px-4 sm:px-6">
      <h2 id="saved-h" className="font-display text-2xl leading-tight font-semibold text-ink sm:text-3xl">
        Everything else we saved
      </h2>
      <p className="mt-1 max-w-2xl text-sm text-ink-2">
        {places.length} places from our saved reels that aren&apos;t on a day above, in case we want to go. Filter by what you feel like eating, or by area.
      </p>

      <div role="group" aria-label="Filter by type" className="-mx-4 mt-3 flex gap-2 overflow-x-auto px-4 pb-1 [scrollbar-width:none] sm:-mx-6 sm:px-6">
        <button type="button" aria-pressed={tag === "All"} onClick={() => pickTag("All")} className={chip(tag === "All")}>
          All <span className="opacity-60">{total}</span>
        </button>
        {tags
          .filter((t) => counts[t])
          .map((t) => (
            <button key={t} type="button" aria-pressed={tag === t} onClick={() => pickTag(t)} className={chip(tag === t)}>
              {t} <span className="opacity-60">{counts[t]}</span>
            </button>
          ))}
      </div>

      <div className="mt-2 flex flex-col gap-2 sm:flex-row">
        <label className="sr-only" htmlFor="saved-area">
          Area
        </label>
        <select
          id="saved-area"
          value={area}
          onChange={(e) => pickArea(e.target.value)}
          className="min-h-11 rounded-xl border border-line bg-surface px-3 text-sm text-ink sm:w-80"
        >
          <option>All areas</option>
          {areas.map((a) => (
            <option key={a}>{a}</option>
          ))}
        </select>
        <div className="relative flex-1">
          <Search size={15} className="pointer-events-none absolute top-1/2 left-3 -translate-y-1/2 text-ink-3" aria-hidden="true" />
          <label className="sr-only" htmlFor="saved-search">
            Search saved places
          </label>
          <input
            id="saved-search"
            type="search"
            value={text}
            onChange={(e) => pickText(e.target.value)}
            placeholder="Search: biryani, rooftop, matcha…"
            className="min-h-11 w-full rounded-xl border border-line bg-surface pr-3 pl-9 text-sm text-ink placeholder:text-ink-3"
          />
        </div>
      </div>

      <p className="mt-3 text-[13px] text-ink-2" aria-live="polite">
        {shown.length === 0 ? "Nothing matches. Try another filter." : `${shown.length} ${shown.length === 1 ? "place" : "places"}`}
      </p>

      <ul className="mt-2 grid gap-3 sm:grid-cols-2">
        {shown.slice(0, limit).map((p) => (
          <li key={`${p.area}-${p.name}`} className="rounded-2xl border border-line bg-surface p-4 shadow-soft">
            <div className="flex items-start justify-between gap-2">
              <h3 className="font-display text-lg leading-snug font-semibold text-ink">{p.name}</h3>
              {p.picked && (
                <span className="mt-0.5 inline-flex shrink-0 items-center gap-1 rounded-full bg-rose-deep/15 px-2.5 py-0.5 text-xs font-semibold whitespace-nowrap text-rose-deep">
                  <Heart size={11} fill="currentColor" /> On our list
                </span>
              )}
            </div>
            <p className="mt-0.5 text-[12px] font-semibold text-rose-deep">{p.area}</p>
            <p className="mt-1.5 text-sm leading-relaxed text-ink">{p.says}</p>
            {p.info && <p className="mt-1.5 text-[13px] leading-relaxed text-ink-2">{p.info}</p>}
            <div className="mt-2 flex flex-wrap gap-1.5">
              {p.reels.map((url, i) => (
                <a
                  key={url}
                  href={url}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex min-h-9 items-center gap-1 rounded-full border border-line bg-surface-2 px-3 py-1 text-[12px] font-semibold text-ink-2 transition-colors hover:border-rose-deep/40 hover:text-rose-deep"
                >
                  <CirclePlay size={12} /> {reelLabel(i, p.reels.length)}
                </a>
              ))}
            </div>
          </li>
        ))}
      </ul>

      {shown.length > limit && (
        <div className="mt-4 flex justify-center">
          <button
            type="button"
            onClick={() => setLimit((l) => l + PAGE)}
            className="inline-flex min-h-11 items-center rounded-full border border-line bg-surface px-5 text-sm font-semibold text-ink-2 hover:bg-surface-2"
          >
            Show {Math.min(PAGE, shown.length - limit)} more
          </button>
        </div>
      )}
    </section>
  );
}
