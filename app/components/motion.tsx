"use client";
import { useEffect } from "react";

const targets = "section>h2, .work>div, .rows>div, section ol li, .results li, .resume, .convocation, .dispatch, .also .logo, .ieee, .worked, .view, .contacts a, footer h2, .mail";

export function Motion() {
  useEffect(() => {
    if (matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    let frame = 0;
    const count = (el: HTMLElement) => {
      const full = el.textContent ?? "";
      const end = parseInt(full, 10);
      const start = performance.now();
      const step = (now: number) => {
        const p = Math.min((now - start) / 1200, 1);
        el.textContent = full.replace(String(end), String(Math.round(end * (1 - (1 - p) ** 3))));
        if (p < 1) frame = requestAnimationFrame(step);
      };
      if (end) requestAnimationFrame(step);
    };
    const seen = new IntersectionObserver((entries) => {
      entries.filter((e) => e.isIntersecting).forEach((e, i) => {
        const el = e.target as HTMLElement;
        el.style.setProperty("--d", `${i * 90}ms`);
        el.dataset.m = "in";
        const number = el.querySelector<HTMLElement>(":scope > strong");
        if (number) count(number);
        seen.unobserve(el);
      });
    }, { rootMargin: "0px 0px -8% 0px" });
    const all = document.querySelectorAll<HTMLElement>(targets);
    all.forEach((el) => { el.dataset.m = "pre"; seen.observe(el); });
    return () => { seen.disconnect(); cancelAnimationFrame(frame); all.forEach((el) => delete el.dataset.m); };
  }, []);
  return <div className="progress" aria-hidden="true" />;
}
