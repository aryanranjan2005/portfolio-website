"use client";
import { useEffect, useRef, useState } from "react";
import content from "../content.json";
import { T } from "./lang";

const { logos } = content;

export function Carousel() {
  const [i, setI] = useState(0);
  const [paused, setPaused] = useState(false);
  const startX = useRef(0);
  const go = (n: number) => setI((n + logos.length) % logos.length);

  useEffect(() => {
    if (paused || matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    const id = setTimeout(() => setI((i + 1) % logos.length), 2500);
    return () => clearTimeout(id);
  }, [i, paused]);

  return (
    <aside className="worked" aria-label="Organisations worked with"
      onMouseEnter={() => setPaused(true)} onMouseLeave={() => setPaused(false)}
      onFocus={() => setPaused(true)} onBlur={() => setPaused(false)}
      onKeyDown={(e) => { if (e.key === "ArrowLeft") go(i - 1); if (e.key === "ArrowRight") go(i + 1); }}
      onTouchStart={(e) => { startX.current = e.touches[0].clientX; }}
      onTouchEnd={(e) => { const dx = e.changedTouches[0].clientX - startX.current; if (Math.abs(dx) > 40) go(i + (dx < 0 ? 1 : -1)); }}>
      <p><T en="Worked with" hi="इनके साथ काम किया" /></p>
      <div className="stagebox">
        <button type="button" className="arr" aria-label="Previous organisation" onClick={() => go(i - 1)}>&#8249;</button>
        <div className="slides">
          {logos.map((l, n) => (
            <figure key={l.name} className={n === i ? "slide on" : "slide"}>
              <img src={l.src} alt={`${l.name} logo`} />
              <figcaption>{l.name}</figcaption>
            </figure>
          ))}
        </div>
        <button type="button" className="arr" aria-label="Next organisation" onClick={() => go(i + 1)}>&#8250;</button>
      </div>
      <div className="dots">
        {logos.map((l, n) => <button key={l.name} type="button" aria-label={`Show ${l.name}`} className={n === i ? "on" : ""} onClick={() => go(n)} />)}
      </div>
      <a className="more" href="#experience"><T en="See experience" hi="अनुभव देखें" /></a>
    </aside>
  );
}
