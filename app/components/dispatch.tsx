"use client";
import { useState } from "react";
import { T } from "./lang";

// Illustrative shapes only. Not BYPL or grid data.
const SOURCES = [
  ["solar", "Solar", "सौर"], ["wind", "Wind", "पवन"], ["hydro", "Hydro", "जल"],
  ["thermal", "Thermal", "थर्मल"], ["gas", "Gas", "गैस"], ["market", "Exchange", "एक्सचेंज"],
] as const;
const bump = (h: number, at: number, w: number) => Math.exp(-(((h - at) / w) ** 2));
const DAY = Array.from({ length: 96 }, (_, i) => {
  const h = i / 4;
  const demand = 56 + 30 * bump(h, 15, 4) + 27 * bump(h, 23, 2.5) + 27 * bump(h, -1, 2.5) - 12 * bump(h, 6, 2.5);
  let left = demand;
  return [34 * bump(h, 12.3, 3.4), 6 + 3 * Math.sin(h / 3), 9 + 6 * bump(h, 20, 3), 36, 10, 100]
    .map((cap) => { const used = Math.min(cap, left); left -= used; return used; });
});
const clock = (i: number) => `${String(Math.floor(i / 4) % 24).padStart(2, "0")}:${String((i % 4) * 15).padStart(2, "0")}`;

export function Dispatch() {
  const [block, setBlock] = useState(59);
  const now = DAY[block];
  const total = now.reduce((a, b) => a + b, 0);
  return (
    <figure className="dispatch">
      <figcaption>
        <h2><T en="A day of power, in 96 blocks" hi="बिजली का एक दिन, 96 ब्लॉक में" /></h2>
        <p><T en="Each bar is 15 minutes of demand, met source by source. Drag to move through the day." hi="हर पट्टी 15 मिनट की मांग है, जिसे एक-एक स्रोत से पूरा किया जाता है। दिन देखने के लिए स्लाइडर खिसकाएँ।" /></p>
        <output>{clock(block)}–{clock(block + 1)}<small><T en={`Block ${block + 1} of 96`} hi={`96 में से ब्लॉक ${block + 1}`} /></small></output>
      </figcaption>
      <svg viewBox="0 0 960 240" preserveAspectRatio="none" aria-hidden="true">
        {DAY.map((parts, i) => {
          let y = 240;
          return <g key={i} opacity={i === block ? 1 : 0.42} onPointerEnter={() => setBlock(i)} onPointerDown={() => setBlock(i)}>
            <rect x={i * 10} width="10" height="240" fill="transparent" />
            {parts.map((v, s) => { const h = v * 2.05; y -= h; return <rect key={s} className={SOURCES[s][0]} x={i * 10 + 1} y={y} width="8" height={h} />; })}
          </g>;
        })}
      </svg>
      <input type="range" min="0" max="95" value={block} onChange={(e) => setBlock(+e.target.value)} aria-label="Time block" aria-valuetext={`${clock(block)} to ${clock(block + 1)}`} />
      <ul>
        {SOURCES.map(([key, en, hi], s) => <li key={key}><i className={key} /><T en={en} hi={hi} /><b>{Math.round((now[s] / total) * 100)}%</b></li>)}
      </ul>
      <p className="note"><T en="Illustrative summer day to explain the idea. Not BYPL data." hi="समझाने के लिए गर्मी का एक काल्पनिक दिन। यह BYPL का डेटा नहीं है।" /></p>
    </figure>
  );
}
