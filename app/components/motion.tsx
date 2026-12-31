"use client";
import { useEffect } from "react";

// Only animate below-the-fold content; never hide hero elements on hydration.
const targets = "section>h2, .work>div, .rows>div, section ol li, .results li, .resume, .convocation, .dispatch, .also .logo, .ieee, .contacts a, footer h2, .mail";

export function Motion() {
  useEffect(() => {
    const reduced = matchMedia("(prefers-reduced-motion: reduce)").matches;
    const animRegions = document.querySelectorAll<HTMLElement>(".scene, .land-wrap");

    // Pause infinite SVG turbines, power lines and logo marquee whenever off-screen.
    const pauseIO = new IntersectionObserver(
      (entries) => {
        for (const e of entries) {
          (e.target as HTMLElement).classList.toggle("paused", !e.isIntersecting);
        }
      },
      { rootMargin: "100px 0px" },
    );
    animRegions.forEach((el) => pauseIO.observe(el));

    if (reduced) {
      return () => {
        pauseIO.disconnect();
        animRegions.forEach((el) => el.classList.remove("paused"));
      };
    }

    const frames = new Set<number>();
    const count = (el: HTMLElement) => {
      const full = el.textContent ?? "";
      const end = parseInt(full, 10);
      if (!end) return;
      const start = performance.now();
      const step = (now: number) => {
        const p = Math.min((now - start) / 1200, 1);
        el.textContent = full.replace(String(end), String(Math.round(end * (1 - (1 - p) ** 3))));
        if (p < 1) {
          const id = requestAnimationFrame(step);
          frames.add(id);
        }
      };
      frames.add(requestAnimationFrame(step));
    };

    const seen = new IntersectionObserver(
      (entries) => {
        entries
          .filter((e) => e.isIntersecting)
          .forEach((e, i) => {
            const el = e.target as HTMLElement;
            el.style.setProperty("--d", `${i * 70}ms`);
            el.dataset.m = "in";
            const number = el.querySelector<HTMLElement>(":scope > strong");
            if (number) count(number);
            seen.unobserve(el);
          });
      },
      { rootMargin: "0px 0px -6% 0px" },
    );

    const cutoff = window.innerHeight * 0.95;
    const all = document.querySelectorAll<HTMLElement>(targets);
    all.forEach((el) => {
      if (el.getBoundingClientRect().top > cutoff) {
        el.dataset.m = "pre";
        seen.observe(el);
      }
    });

    return () => {
      pauseIO.disconnect();
      seen.disconnect();
      frames.forEach((id) => cancelAnimationFrame(id));
      all.forEach((el) => delete el.dataset.m);
      animRegions.forEach((el) => el.classList.remove("paused"));
    };
  }, []);

  return <div className="progress" aria-hidden="true" />;
}
