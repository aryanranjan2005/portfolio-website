"use client";
import { createContext, useContext, useEffect, useState, type ReactNode } from "react";

export type Lang = "en" | "hi";
export type Text = Record<Lang, string>;
const Ctx = createContext<{ lang: Lang; toggle: () => void }>({ lang: "en", toggle: () => {} });
export const useLang = () => useContext(Ctx);

export function LangProvider({ children }: { children: ReactNode }) {
  const [lang, setLang] = useState<Lang>("en");
  useEffect(() => {
    try { if (localStorage.getItem("ar-lang") === "hi") setLang("hi"); } catch {}
  }, []);
  useEffect(() => { document.documentElement.lang = lang === "hi" ? "hi" : "en-IN"; }, [lang]);
  const toggle = () => {
    const next = lang === "en" ? "hi" : "en";
    setLang(next);
    try { localStorage.setItem("ar-lang", next); } catch {}
  };
  return <Ctx value={{ lang, toggle }}>{children}</Ctx>;
}

export function T({ en, hi }: Text) {
  return <>{useLang().lang === "hi" ? hi : en}</>;
}
