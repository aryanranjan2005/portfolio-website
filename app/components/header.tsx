"use client";
import { useEffect, useState } from "react";
import { flag, moon, sun } from "../icons";
import { T, useLang } from "./lang";

const links = [
  ["work", "Work", "काम"],
  ["experience", "Experience", "अनुभव"],
  ["resume", "Resume", "रिज़्यूमे"],
  ["about", "About", "परिचय"],
  ["contact", "Contact", "संपर्क"],
] as const;

export function Header() {
  const { lang, toggle } = useLang();
  const [active, setActive] = useState("");
  const [small, setSmall] = useState(false);

  useEffect(() => {
    const visible = new Map<string, boolean>();
    const pickActive = () => {
      for (let i = links.length - 1; i >= 0; i--) {
        const id = links[i][0];
        if (visible.get(id)) {
          setActive(id);
          return;
        }
      }
      if (window.scrollY < 160) setActive("");
    };

    const io = new IntersectionObserver(
      (entries) => {
        for (const e of entries) visible.set(e.target.id, e.isIntersecting);
        pickActive();
      },
      { rootMargin: "-20% 0px -65% 0px", threshold: 0 },
    );

    for (const [id] of links) {
      const el = document.getElementById(id);
      if (el) io.observe(el);
    }

    let raf = 0;
    const onScroll = () => {
      if (raf) return;
      raf = requestAnimationFrame(() => {
        raf = 0;
        const y = window.scrollY;
        // Two thresholds prevent rapid toggling near the compact header boundary.
        setSmall((was) => y > (was ? 20 : 110));
        if (y < 160) setActive("");
      });
    };

    window.addEventListener("scroll", onScroll, { passive: true });
    onScroll();
    return () => {
      io.disconnect();
      window.removeEventListener("scroll", onScroll);
      if (raf) cancelAnimationFrame(raf);
    };
  }, []);

  const toggleTheme = () => {
    const root = document.documentElement;
    const next = root.dataset.theme === "dark" ? "light" : "dark";
    root.dataset.theme = next;
    try {
      localStorage.setItem("ar-theme", next);
    } catch {}
  };

  return (
    <header className={small ? "small" : undefined}>
      <nav className="wrap" aria-label="Main">
        <a className="brand" href="#top">
          <span className="mono-ar" aria-hidden="true">AR</span>
          <span><T en="Aryan Ranjan" hi="आर्यन रंजन" /></span>
        </a>
        <div className="nav-links">
          {links.map(([id, en, hi]) => (
            <a key={id} href={`#${id}`} aria-current={active === id ? "true" : undefined}>
              <T en={en} hi={hi} />
            </a>
          ))}
        </div>
        <div className="nav-actions">
          <button type="button" className="lang-btn" onClick={toggle} lang={lang === "hi" ? "en" : "hi"}>
            <span className="flag" role="img" aria-label="India" dangerouslySetInnerHTML={{ __html: flag }} />
            {lang === "hi" ? "EN" : "हिन्दी"}
          </button>
          <button
            type="button"
            className="theme-icon-btn"
            onClick={toggleTheme}
            aria-label="Toggle dark mode"
            dangerouslySetInnerHTML={{ __html: moon + sun }}
          />
        </div>
      </nav>
    </header>
  );
}
