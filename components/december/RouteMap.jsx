"use client";

import { useEffect, useRef, useState } from "react";
import "leaflet/dist/leaflet.css";

// Standard OpenStreetMap tiles. Dark mode darkens them with a CSS filter (see .route-tiles in globals.css).
const TILES = "https://tile.openstreetmap.org/{z}/{x}/{y}.png";
const ATTRIBUTION = '&copy; <a href="https://www.openstreetmap.org/copyright">OpenStreetMap</a> contributors';

function pinHtml(label, color, active) {
  const size = active ? 34 : 28;
  return `<span style="display:flex;align-items:center;justify-content:center;width:${size}px;height:${size}px;border-radius:999px;background:${color};color:#fff;font:700 ${
    active ? 14 : 12
  }px/1 var(--font-jakarta),system-ui,sans-serif;border:2.5px solid #fff;box-shadow:0 2px 8px rgba(0,0,0,.35)">${label}</span>`;
}

// A hollow pin for an "if you're nearby" stop.
function extraHtml(color, active) {
  const size = active ? 30 : 22;
  return `<span style="display:flex;align-items:center;justify-content:center;width:${size}px;height:${size}px;border-radius:999px;background:#fff;color:${color};font:800 ${
    active ? 16 : 14
  }px/1 system-ui,sans-serif;border:2.5px dashed ${color};box-shadow:0 1px 5px rgba(0,0,0,.3)">+</span>`;
}

function iconFor(L, v, on) {
  if (v.extra) {
    const size = on ? 30 : 22;
    return L.divIcon({ html: extraHtml(v.color, on), className: "", iconSize: [size, size], iconAnchor: [size / 2, size / 2] });
  }
  return L.divIcon({
    html: pinHtml(v.n, v.color, on),
    className: "",
    iconSize: on ? [34, 34] : [28, 28],
    iconAnchor: on ? [17, 17] : [14, 14],
  });
}

function homeHtml() {
  return `<span style="display:flex;align-items:center;justify-content:center;width:30px;height:30px;border-radius:10px;background:#3a2e2c;color:#fff;font-size:15px;border:2.5px solid #fff;box-shadow:0 2px 8px rgba(0,0,0,.35)">🏠</span>`;
}

// days: [{ id, color, points: [{ key, n, name, time, lat, lng }], extras: [{ key, name, lat, lng }] }]
// visible: array of day ids to draw. selected: point key or null.
export default function RouteMap({ days, home, visible, selected, onSelect }) {
  const boxRef = useRef(null);
  const state = useRef({ L: null, map: null, tiles: null, layer: null, markers: new Map() });
  const [ready, setReady] = useState(false);
  const selectedRef = useRef(selected);
  const activeRef = useRef(null);
  const onSelectRef = useRef(onSelect);
  useEffect(() => {
    onSelectRef.current = onSelect;
  }, [onSelect]);

  // Create the map once.
  useEffect(() => {
    let cancelled = false;
    const s = state.current;
    import("leaflet").then((mod) => {
      if (cancelled || !boxRef.current || s.map) return;
      const L = mod.default || mod;
      s.L = L;
      const map = L.map(boxRef.current, { zoomControl: true, scrollWheelZoom: false });
      map.attributionControl.setPrefix(false);
      s.map = map;
      s.tiles = L.tileLayer(TILES, {
        attribution: ATTRIBUTION,
        maxZoom: 19,
        className: "route-tiles",
      }).addTo(map);
      map.setView([home.lat, home.lng], 11);
      setReady(true);
    });
    return () => {
      cancelled = true;
      if (s.map) {
        s.map.remove();
        s.map = null;
        s.layer = null;
        s.markers = new Map();
      }
      setReady(false);
    };
  }, [home.lat, home.lng]);

  // Draw the visible days whenever they change.
  useEffect(() => {
    {
      const s = state.current;
      const { L, map } = s;
      if (!ready || !L || !map) return;
      if (s.layer) s.layer.remove();
      s.markers = new Map();
      activeRef.current = null;
      const layer = L.layerGroup();
      const bounds = [];
      const homeLL = [home.lat, home.lng];

      L.marker(homeLL, {
        icon: L.divIcon({ html: homeHtml(), className: "", iconSize: [30, 30], iconAnchor: [15, 15] }),
        title: home.name,
        keyboard: false,
      })
        .bindTooltip(home.name, { direction: "top", offset: [0, -14] })
        .addTo(layer);
      // With one day shown, fit the map to that day's stops so they aren't squeezed; home stays drawn.
      if (visible.length > 1) bounds.push(homeLL);

      for (const day of days) {
        if (!visible.includes(day.id)) continue;
        if (day.points.length) {
          const path = [homeLL, ...day.points.map((p) => [p.lat, p.lng])];
          L.polyline(path, { color: day.color, weight: 4, opacity: 0.85, lineJoin: "round" }).addTo(layer);
          // Dashed line back to the start at the end of the day.
          const last = day.points[day.points.length - 1];
          L.polyline([[last.lat, last.lng], homeLL], {
            color: day.color,
            weight: 3,
            opacity: 0.6,
            dashArray: "6 8",
          }).addTo(layer);
        }

        for (const p of day.points) {
          const ll = [p.lat, p.lng];
          bounds.push(ll);
          const m = L.marker(ll, {
            icon: L.divIcon({ html: pinHtml(p.n, day.color, false), className: "", iconSize: [28, 28], iconAnchor: [14, 14] }),
            title: p.name,
            riseOnHover: true,
          });
          const tip = document.createElement("div");
          const b = document.createElement("b");
          b.textContent = p.name;
          const t = document.createElement("div");
          t.textContent = `${day.label} · ${p.time}`;
          tip.append(b, t);
          m.bindPopup(tip, { closeButton: false, offset: [0, -10] });
          m.on("click", () => onSelectRef.current?.(p.key));
          m.addTo(layer);
          s.markers.set(p.key, { marker: m, color: day.color, n: p.n });
        }

        // "If you're nearby" stops: hollow pins, off the day's line.
        for (const p of day.extras || []) {
          const ll = [p.lat, p.lng];
          bounds.push(ll);
          const v = { color: day.color, extra: true };
          const m = L.marker(ll, { icon: iconFor(L, v, false), title: p.name, riseOnHover: true });
          const tip = document.createElement("div");
          const b = document.createElement("b");
          b.textContent = p.name;
          const t = document.createElement("div");
          t.textContent = `${day.label} · if you're nearby`;
          tip.append(b, t);
          m.bindPopup(tip, { closeButton: false, offset: [0, -8] });
          m.on("click", () => onSelectRef.current?.(p.key));
          m.addTo(layer);
          s.markers.set(p.key, { ...v, marker: m });
        }
      }
      layer.addTo(map);
      s.layer = layer;
      map.invalidateSize();
      // A day with one pin or none (an open evening) centres on that pin, or on the start.
      if (bounds.length > 1) map.fitBounds(bounds, { padding: [28, 28], maxZoom: 14 });
      else if (bounds.length === 1) map.setView(bounds[0], 13);
      else map.setView(homeLL, 12);
      highlight(selectedRef.current, false);
    }
  }, [ready, days, home, visible]);

  // Make one marker bigger (or none), touching only the old and new active markers.
  function highlight(key, fly) {
    const s = state.current;
    const { L, map } = s;
    if (!L || !map) return;
    const setActive = (k, on) => {
      const v = s.markers.get(k);
      if (!v) return;
      v.marker.setIcon(iconFor(L, v, on));
      v.marker.setZIndexOffset(on ? 1000 : 0);
    };
    if (activeRef.current && activeRef.current !== key) setActive(activeRef.current, false);
    activeRef.current = null;
    const v = key ? s.markers.get(key) : null;
    if (!v) {
      map.closePopup();
      return;
    }
    setActive(key, true);
    activeRef.current = key;
    if (fly) map.flyTo(v.marker.getLatLng(), Math.max(map.getZoom(), 14), { duration: 0.6 });
    v.marker.openPopup();
  }

  // Highlight and fly to the selected stop (also after the map finishes loading).
  useEffect(() => {
    selectedRef.current = selected;
    highlight(selected, true);
  }, [selected, ready]);

  // Keep the map sized right when its box changes (rotation, layout).
  useEffect(() => {
    const el = boxRef.current;
    if (!el || typeof ResizeObserver === "undefined") return;
    const ro = new ResizeObserver(() => state.current.map?.invalidateSize());
    ro.observe(el);
    return () => ro.disconnect();
  }, []);

  return (
    <div
      ref={boxRef}
      role="region"
      aria-label="Route map"
      className="isolate h-full w-full overflow-hidden rounded-2xl border border-line bg-surface-2 shadow-soft"
    />
  );
}
