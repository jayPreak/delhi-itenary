"use client";

import { useCallback, useEffect, useMemo, useRef, useState } from "react";
import { MapPin, Clock, AlertCircle, Navigation, UtensilsCrossed, Plus, Sparkles, CirclePlay } from "lucide-react";
import RouteMap from "./RouteMap";

const MODE = {
  walk: { label: "🚶 Walk", cls: "bg-sage/20 text-ink-2" },
  metro: { label: "🚇 Metro", cls: "bg-sky/25 text-ink-2" },
  auto: { label: "🛺 Auto", cls: "bg-gold/25 text-ink-2" },
  cab: { label: "🚕 Cab", cls: "bg-peach/25 text-ink-2" },
};

function Leg({ mode, text }) {
  return (
    <p className="mb-2 flex items-start gap-1.5 text-[13px] text-ink-2">
      {MODE[mode] ? (
        <span className={`shrink-0 rounded-full px-2 py-0.5 text-[11px] font-semibold whitespace-nowrap ${MODE[mode].cls}`}>
          {MODE[mode].label}
        </span>
      ) : (
        <Navigation size={13} className="mt-0.5 shrink-0 text-ink-3" />
      )}
      <span>{text}</span>
    </p>
  );
}

const KIND = {
  biennale: { label: "Biennale", cls: "bg-lavender/20 text-lavender-deep" },
  market: { label: "Shopping", cls: "bg-rose/15 text-rose-deep" },
  visit: { label: "Visit", cls: "bg-sky/20 text-ink-2" },
  food: { label: "Food", cls: "bg-peach/25 text-ink-2" },
  bar: { label: "Bar", cls: "bg-gold/25 text-ink-2" },
};

// Links to the saved Instagram reel or post for a place.
export function Reels({ reels }) {
  if (!reels?.length) return null;
  return (
    <span className="mt-2 flex flex-wrap gap-1.5">
      {reels.map((r) => (
        <a
          key={r.url}
          href={r.url}
          target="_blank"
          rel="noopener noreferrer"
          className="inline-flex min-h-9 items-center gap-1 rounded-full border border-line bg-surface-2 px-3 py-1 text-[12px] font-semibold text-ink-2 transition-colors hover:border-rose-deep/40 hover:text-rose-deep"
        >
          <CirclePlay size={12} /> {r.label}
        </a>
      ))}
    </span>
  );
}

// Number every fixed stop that has a pin, day by day, and give each stop a stable key.
// "If you're nearby" stops (optional) keep their pin but get no number and stay off the day's line.
function withNumbers(days) {
  return days.map((d) => {
    let n = 0;
    const stops = d.stops.map((s, i) => {
      const hasPin = typeof s.lat === "number" && typeof s.lng === "number";
      return { ...s, key: `${d.id}-${i}`, hasPin, n: hasPin && !s.optional ? ++n : null };
    });
    return { ...d, stops, points: stops.filter((s) => s.n), extras: stops.filter((s) => s.optional && s.hasPin) };
  });
}

export default function RouteExplorer({ days: rawDays, home, notes, placeCount }) {
  const days = useMemo(() => withNumbers(rawDays), [rawDays]);
  const [active, setActive] = useState("all");
  const [selected, setSelected] = useState(null);
  const listRef = useRef(null);
  const topRef = useRef(null);

  // Open on a day from the URL hash (#day-2), and keep the hash in step.
  useEffect(() => {
    const fromHash = () => {
      const h = window.location.hash.slice(1);
      if (days.some((d) => d.id === h)) {
        setActive(h);
        setSelected(null);
      }
    };
    fromHash();
    window.addEventListener("hashchange", fromHash);
    return () => window.removeEventListener("hashchange", fromHash);
  }, [days]);

  const pickDay = (id) => {
    setActive(id);
    setSelected(null);
    const url = id === "all" ? window.location.pathname : `#${id}`;
    window.history.replaceState(null, "", url);
    // If you're scrolled down the list, jump back to the start of the new day.
    const el = topRef.current;
    if (el) {
      const y = el.getBoundingClientRect().top + window.scrollY - 60;
      if (window.scrollY > y) window.scrollTo({ top: y });
    }
  };

  const visible = useMemo(() => (active === "all" ? days.map((d) => d.id) : [active]), [active, days]);
  const mapDays = useMemo(
    () => days.map((d) => ({ id: d.id, label: d.label, color: d.color, points: d.points, extras: d.extras })),
    [days]
  );
  const shownDays = days.filter((d) => visible.includes(d.id));
  const totalStops = days.reduce((a, d) => a + d.points.length, 0);
  const totalExtras = days.reduce((a, d) => a + d.extras.length, 0);

  const selectFromMap = useCallback((key) => {
    setSelected(key);
    const el = document.getElementById(`stop-${key}`);
    if (el) el.scrollIntoView({ behavior: "smooth", block: "start" });
  }, []);

  const tab = (on) =>
    `inline-flex min-h-11 shrink-0 items-center gap-2 rounded-full border px-4 text-sm font-semibold whitespace-nowrap transition-colors ${
      on ? "border-rose-deep/40 bg-rose-deep/15 text-rose-deep" : "border-line bg-surface text-ink-2 hover:bg-surface-2"
    }`;

  return (
    <div ref={topRef} className="mx-auto max-w-6xl px-4 sm:px-6">
      <div
        role="group"
        aria-label="Choose a day"
        className="sticky top-[60px] z-30 -mx-4 flex h-16 items-center gap-2 overflow-x-auto border-b border-line bg-bg/95 px-4 backdrop-blur-md [scrollbar-width:none] sm:-mx-6 sm:px-6"
      >
        <button type="button" aria-pressed={active === "all"} onClick={() => pickDay("all")} className={tab(active === "all")}>
          All {days.length} days
        </button>
        {days.map((d) => (
          <button key={d.id} type="button" aria-pressed={active === d.id} onClick={() => pickDay(d.id)} className={tab(active === d.id)}>
            <span className="h-2.5 w-2.5 rounded-full" style={{ background: d.color }} aria-hidden="true" />
            {d.label}
          </button>
        ))}
      </div>

      <div className="mt-4 lg:grid lg:grid-cols-[minmax(0,1fr)_minmax(0,1.1fr)] lg:gap-8">
        {/* Map: sticky under the tabs on phones, sticky column on big screens */}
        <div className="sticky top-[124px] z-20 -mx-4 h-[42svh] min-h-[260px] [@media(max-height:560px)]:static [@media(max-height:560px)]:h-[75svh] bg-bg px-4 pb-3 sm:-mx-6 sm:px-6 lg:order-2 lg:mx-0 lg:h-[calc(100svh-140px)] lg:self-start lg:px-0">
          <RouteMap days={mapDays} home={home} visible={visible} selected={selected} onSelect={selectFromMap} />
        </div>

        <div ref={listRef} className="lg:order-1">
          {active === "all" && (
            <p className="mt-2 mb-4 text-sm text-ink-2">
              {placeCount} places at {totalStops} stops
              {totalExtras > 0 && `, plus ${totalExtras} more to add if you're nearby`}. Route days start at 10 AM from Sector 43, Gurugram. Tap a day to see just its plan, or a stop to find it on the map.
            </p>
          )}
          {shownDays.map((d) => (
            <section key={d.id} aria-labelledby={`h-${d.id}`} className="mb-8">
              <div className="mb-3 flex items-start gap-3">
                <span className="mt-1.5 h-3.5 w-3.5 shrink-0 rounded-full" style={{ background: d.color }} aria-hidden="true" />
                <div className="min-w-0">
                  <h2 id={`h-${d.id}`} className="font-display text-2xl leading-tight font-semibold text-ink">
                    {d.label}: {d.title}
                  </h2>
                  <p className="mt-1 text-sm font-semibold text-rose-deep">{d.when}</p>
                  <p className="mt-1 text-sm text-ink-2">{d.summary}</p>
                </div>
              </div>

              <ol className="relative ml-[13px] border-l-2 pl-5" style={{ borderColor: d.color }}>
                <li className="pb-3 text-[13px] text-ink-2">
                  <span className="absolute -left-[9px] flex h-4 w-4 items-center justify-center rounded bg-ink text-[9px]" aria-hidden="true">
                    🏠
                  </span>
                  {d.start || "Start at 10:00 AM from Sector 43"}
                </li>
                {d.stops.map((s) => (
                  <li key={s.key} className="relative pb-4">
                    {s.leg && <Leg mode={s.mode} text={s.leg} />}
                    {s.optional ? (
                      <span
                        className="absolute -left-[31px] flex h-5 w-5 items-center justify-center rounded-full border-2 border-dashed bg-bg"
                        style={{ borderColor: d.color, color: d.color }}
                        aria-hidden="true"
                      >
                        <Plus size={11} strokeWidth={3} />
                      </span>
                    ) : s.n ? (
                      <span
                        className="absolute -left-[35px] flex h-7 w-7 items-center justify-center rounded-full border-2 border-bg text-xs font-bold text-white"
                        style={{ background: d.color, top: s.leg ? "auto" : 0 }}
                        aria-hidden="true"
                      >
                        {s.n}
                      </span>
                    ) : (
                      <span
                        className="absolute -left-[31px] flex h-5 w-5 items-center justify-center rounded-full border border-line bg-surface text-ink-3"
                        aria-hidden="true"
                      >
                        {s.kind === "slot" ? <Sparkles size={11} /> : <UtensilsCrossed size={11} />}
                      </span>
                    )}
                    {s.n || s.optional ? (
                      <article
                        id={`stop-${s.key}`}
                        className={`scroll-mt-[calc(148px+max(42svh,260px))] [@media(max-height:560px)]:scroll-mt-[136px] rounded-2xl border p-4 transition-colors lg:scroll-mt-32 ${
                          s.optional ? "border-dashed bg-surface/60" : "bg-surface shadow-soft"
                        } ${selected === s.key ? "border-rose-deep/60 ring-2 ring-rose-deep/25" : "border-line"}`}
                      >
                        <button
                          type="button"
                          onClick={() => setSelected(s.key)}
                          className="block w-full text-left"
                        >
                          <span className="sr-only">Show on the map: </span>
                          {s.optional ? (
                            <span className="flex items-center gap-1.5 text-[13px] font-semibold text-ink-2">
                              <Plus size={13} /> If you&apos;re nearby
                            </span>
                          ) : (
                            <span className="flex items-center gap-1.5 text-[13px] font-semibold text-ink-2">
                              <Clock size={13} /> {s.time}
                            </span>
                          )}
                          <span className="mt-1 flex items-start justify-between gap-2">
                            <span className="font-display text-lg leading-snug font-semibold text-ink">{s.name}</span>
                            {KIND[s.kind] && (
                              <span className={`mt-0.5 shrink-0 rounded-full px-2.5 py-0.5 text-xs font-semibold whitespace-nowrap ${KIND[s.kind].cls}`}>
                                {KIND[s.kind].label}
                              </span>
                            )}
                          </span>
                          {s.note && (
                            <span className={`mt-1.5 flex items-start gap-1.5 text-sm leading-relaxed ${s.warn ? "text-ink" : "text-ink-2"}`}>
                              {s.warn && <AlertCircle size={14} className="mt-[3px] shrink-0 text-peach-deep" />}
                              <span>{s.note}</span>
                            </span>
                          )}
                        </button>
                        <Reels reels={s.reels} />
                        <a
                          href={s.maps}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="mt-3 inline-flex min-h-11 items-center gap-1.5 rounded-full border border-line bg-surface-2 px-3.5 py-2 text-[13px] font-semibold text-ink-2 transition-colors hover:border-rose-deep/40 hover:text-rose-deep"
                        >
                          <MapPin size={13} /> Open in Google Maps
                        </a>
                      </article>
                    ) : (
                      <div className={s.kind === "slot" ? "rounded-2xl border border-dashed border-line px-4 py-3" : ""}>
                        <p className="pt-0.5 text-sm font-semibold text-ink-2">
                          {s.time} · {s.name}
                        </p>
                        {s.note && <p className="mt-1 text-sm leading-relaxed text-ink-2">{s.note}</p>}
                        <Reels reels={s.reels} />
                      </div>
                    )}
                  </li>
                ))}
                {d.homeLeg && (
                  <li className="relative pb-1">
                    <span
                      className="absolute -left-[31px] flex h-5 w-5 items-center justify-center rounded bg-ink text-[10px]"
                      aria-hidden="true"
                    >
                      🏠
                    </span>
                    <p className="mb-1 text-sm font-semibold text-ink-2">Back home</p>
                    <Leg mode={d.homeLeg.mode} text={d.homeLeg.text} />
                  </li>
                )}
              </ol>
            </section>
          ))}

          <div className="space-y-4 pb-6">
            {[
              ["Before you go", notes.before],
              ["Left off, and why", notes.leftOff],
              ["Not confirmed", notes.unconfirmed],
            ].map(([title, items]) => (
              <section key={title} className="rounded-2xl border border-line bg-surface p-4 shadow-soft">
                <h2 className="font-display text-xl font-semibold text-ink">{title}</h2>
                <ul className="mt-2 list-disc space-y-1.5 pl-5 text-sm leading-relaxed text-ink-2 marker:text-rose-deep/60">
                  {items.map((t) => (
                    <li key={t}>{t}</li>
                  ))}
                </ul>
              </section>
            ))}
            <p className="text-xs text-ink-2">{notes.sources}</p>
          </div>
        </div>
      </div>
    </div>
  );
}
