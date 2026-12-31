"use client";
import { useEffect, useState } from "react";
import { flag, moon, sun } from "../art";
import { T, useLang } from "./lang";

const links = [
  ["work", "Work", "काम"],
  ["experience", "Experience", "अनुभव"],
  ["resume", "Resume", "रिज़्यूमे"],
  ["about", "About", "परिचय"],
  ["contact", "Contact", "संपर्क"],
];

export function Header() {
  const { lang, toggle } = useLang();
  const [active, setActive] = useState("");
  const [small, setSmall] = useState(false);
  useEffect(() => {
    const spy = () => {
      // two thresholds, so the height change cannot make the header flicker
      setSmall((was) => scrollY > (was ? 20 : 110));
      const end = innerHeight + scrollY >= document.documentElement.scrollHeight - 4;
      const passed = links.filter(([id]) => (document.getElementById(id)?.getBoundingClientRect().top ?? 1e9) < 200);
      setActive(end ? "contact" : passed.at(-1)?.[0] ?? "");
    };
    addEventListener("scroll", spy, { passive: true });
    spy();
    return () => removeEventListener("scroll", spy);
  }, []);
  const toggleTheme = () => {
    const root = document.documentElement;
    const next = root.dataset.theme === "dark" ? "light" : "dark";
    root.dataset.theme = next;
    try { localStorage.setItem("ar-theme", next); } catch {}
  };
  return (
    <header className={small ? "small" : undefined}>
      <nav className="wrap" aria-label="Main">
        <a className="brand" href="#top">
          <span className="mono-ar" aria-hidden="true">AR</span>
          <span><T en="Aryan Ranjan" hi="आर्यन रंजन" /></span>
        </a>
        <div className="nav-links">
          {links.map(([id, en, hi]) => <a key={id} href={`#${id}`} aria-current={active === id ? "true" : undefined}><T en={en} hi={hi} /></a>)}
        </div>
        <div className="nav-actions">
          <button type="button" className="lang-btn" onClick={toggle} lang={lang === "hi" ? "en" : "hi"}><span className="flag" role="img" aria-label="India" dangerouslySetInnerHTML={{ __html: flag }} />{lang === "hi" ? "EN" : "हिन्दी"}</button>
          <button type="button" className="theme-icon-btn" onClick={toggleTheme} aria-label="Toggle dark mode"
            dangerouslySetInnerHTML={{ __html: moon + sun }} />
        </div>
      </nav>
    </header>
  );
}
