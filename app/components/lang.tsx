"use client";
import { createContext, useCallback, useContext, useEffect, useMemo, useState, type ReactNode } from "react";

export type Lang = "en" | "hi";
export type Text = Record<Lang, string>;

const Ctx = createContext<{ lang: Lang; toggle: () => void }>({ lang: "en", toggle: () => {} });
export const useLang = () => useContext(Ctx);

export function LangProvider({ children }: { children: ReactNode }) {
  const [lang, setLang] = useState<Lang>("en");

  useEffect(() => {
    try {
      if (localStorage.getItem("ar-lang") === "hi") setLang("hi");
    } catch {}
  }, []);

  useEffect(() => {
    document.documentElement.lang = lang === "hi" ? "hi" : "en-IN";
  }, [lang]);

  const toggle = useCallback(() => {
    setLang((prev) => {
      const next = prev === "en" ? "hi" : "en";
      try {
        localStorage.setItem("ar-lang", next);
      } catch {}
      return next;
    });
  }, []);

  const value = useMemo(() => ({ lang, toggle }), [lang, toggle]);
  return <Ctx value={value}>{children}</Ctx>;
}

export function T({ en, hi }: Text) {
  return <>{useLang().lang === "hi" ? hi : en}</>;
}
