"use client";
import { memo, useCallback, useState, type PointerEvent } from "react";
import { T } from "./lang";

// Illustrative shapes only. Not BYPL or grid data.
const SOURCES = [
  ["solar", "Solar", "सौर"],
  ["wind", "Wind", "पवन"],
  ["hydro", "Hydro", "जल"],
  ["thermal", "Thermal", "थर्मल"],
  ["gas", "Gas", "गैस"],
  ["market", "Exchange", "एक्सचेंज"],
] as const;

const bump = (h: number, at: number, w: number) => Math.exp(-(((h - at) / w) ** 2));

const DAY = Array.from({ length: 96 }, (_, i) => {
  const h = i / 4;
  const demand = 56 + 30 * bump(h, 15, 4) + 27 * bump(h, 23, 2.5) + 27 * bump(h, -1, 2.5) - 12 * bump(h, 6, 2.5);
  let left = demand;
  const parts = [34 * bump(h, 12.3, 3.4), 6 + 3 * Math.sin(h / 3), 9 + 6 * bump(h, 20, 3), 36, 10, 100].map((cap) => {
    const used = Math.min(cap, left);
    left -= used;
    return used;
  });
  const total = parts.reduce((a, b) => a + b, 0);
  let y = 240;
  const rects = parts.map((v, s) => {
    const bh = Number((v * 2.05).toFixed(2));
    y = Number((y - bh).toFixed(2));
    return { cls: SOURCES[s][0], y, h: bh };
  });
  const pct = parts.map((v) => Math.round((v / total) * 100));
  return { rects, pct };
});

const clock = (i: number) => `${String(Math.floor(i / 4) % 24).padStart(2, "0")}:${String((i % 4) * 15).padStart(2, "0")}`;

const StaticBars = memo(function StaticBars() {
  return (
    <g opacity="0.42">
      {DAY.map((bar, i) => (
        <g key={i}>
          {bar.rects.map((r, s) => (
            <rect key={s} className={r.cls} x={i * 10 + 1} y={r.y} width="8" height={r.h} />
          ))}
        </g>
      ))}
    </g>
  );
});

export function Dispatch() {
  const [block, setBlock] = useState(59);
  const current = DAY[block];

  const selectFromPointer = useCallback((e: PointerEvent<SVGSVGElement>) => {
    const rect = e.currentTarget.getBoundingClientRect();
    if (!rect.width) return;
    const ratio = (e.clientX - rect.left) / rect.width;
    const idx = Math.max(0, Math.min(95, Math.floor(ratio * 96)));
    setBlock((prev) => (prev === idx ? prev : idx));
  }, []);

  return (
    <figure className="dispatch">
      <figcaption>
        <h2><T en="A day of power, in 96 blocks" hi="बिजली का एक दिन, 96 ब्लॉक में" /></h2>
        <p><T en="Each bar is 15 minutes of demand, met source by source. Drag to move through the day." hi="हर पट्टी 15 मिनट की मांग है, जिसे एक-एक स्रोत से पूरा किया जाता है। दिन देखने के लिए स्लाइडर खिसकाएँ।" /></p>
        <output>
          {clock(block)}–{clock(block + 1)}
          <small><T en={`Block ${block + 1} of 96`} hi={`96 में से ब्लॉक ${block + 1}`} /></small>
        </output>
      </figcaption>
      <svg
        viewBox="0 0 960 240"
        preserveAspectRatio="none"
        aria-hidden="true"
        onPointerDown={(e) => {
          e.currentTarget.setPointerCapture(e.pointerId);
          selectFromPointer(e);
        }}
        onPointerMove={(e) => {
          if (e.pointerType === "mouse" || e.buttons > 0) selectFromPointer(e);
        }}
      >
        <StaticBars />
        <g>
          {current.rects.map((r, s) => (
            <rect key={s} className={r.cls} x={block * 10 + 1} y={r.y} width="8" height={r.h} />
          ))}
        </g>
      </svg>
      <input
        type="range"
        min="0"
        max="95"
        value={block}
        onChange={(e) => setBlock(+e.target.value)}
        aria-label="Time block"
        aria-valuetext={`${clock(block)} to ${clock(block + 1)}`}
      />
      <ul>
        {SOURCES.map(([key, en, hi], s) => (
          <li key={key}>
            <i className={key} />
            <T en={en} hi={hi} />
            <b>{current.pct[s]}%</b>
          </li>
        ))}
      </ul>
      <p className="note"><T en="Illustrative figures, not BYPL or grid data." hi="ये केवल उदाहरण के आँकड़े हैं, BYPL या ग्रिड का डेटा नहीं।" /></p>
    </figure>
  );
}
