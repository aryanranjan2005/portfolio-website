"use client";
import { useEffect, useRef, useState, type ReactNode } from "react";
import { T } from "./lang";

export function ViewResume({ className, children }: { className?: string; children?: ReactNode }) {
  const box = useRef<HTMLDialogElement>(null);
  return (
    <>
      <button type="button" className={className} onClick={() => box.current?.showModal()}>{children ?? <T en="View Resume" hi="रिज़्यूमे देखें" />}</button>
      <dialog ref={box} className="viewer" aria-label="Resume" onClick={(e) => { if (e.target === box.current) box.current.close(); }}>
        <div className="bar">
          <a className="savecv" href="/Aryan_Ranjan_Resume.pdf" download><T en="Save Resume" hi="रिज़्यूमे सेव करें" /></a>
          <button type="button" onClick={() => box.current?.close()}><T en="Close" hi="बंद करें" /></button>
        </div>
        <img src="/resume-page-1.jpg" alt="Resume of Aryan Ranjan" />
      </dialog>
    </>
  );
}

export function ResumeButtons() {
  return (
    <>
      <ViewResume />
      <a className="savecv" href="/Aryan_Ranjan_Resume.pdf" download><T en="Save Resume" hi="रिज़्यूमे सेव करें" /></a>
      <button type="button" className="printcv" onClick={() => print()}><T en="Print Resume" hi="रिज़्यूमे प्रिंट करें" /></button>
    </>
  );
}

export function Effects() {
  useEffect(() => {
    const bar = document.getElementById("scrollProgress")!;
    const head = document.getElementById("siteHeader")!;
    const scroll = () => {
      const max = document.documentElement.scrollHeight - innerHeight;
      bar.style.transform = `scaleX(${max > 0 ? scrollY / max : 0})`;
      head.classList.toggle("scrolled", scrollY > 16);
    };
    const move = (e: PointerEvent) => {
      const card = (e.target as Element).closest<HTMLElement>(".spotlight");
      if (!card) return;
      const r = card.getBoundingClientRect();
      card.style.setProperty("--mx", `${e.clientX - r.left}px`);
      card.style.setProperty("--my", `${e.clientY - r.top}px`);
    };
    const io = new IntersectionObserver((entries) => entries.forEach((e) => {
      if (e.isIntersecting) { e.target.classList.add("in"); io.unobserve(e.target); }
    }));
    document.querySelectorAll(".reveal").forEach((el) => io.observe(el));
    addEventListener("scroll", scroll, { passive: true });
    document.addEventListener("pointermove", move, { passive: true });
    scroll();
    return () => { io.disconnect(); removeEventListener("scroll", scroll); document.removeEventListener("pointermove", move); };
  }, []);
  return null;
}

export function Clock() {
  const [now, setNow] = useState<Date | null>(null);
  useEffect(() => {
    setNow(new Date());
    const id = setInterval(() => setNow(new Date()), 1000);
    return () => clearInterval(id);
  }, []);
  const time = (timeZone: string) => now?.toLocaleTimeString("en-GB", { timeZone }) ?? "--:--:--";
  return (
    <div className="atomic-card">
      <div className="atomic-head">
        <span className="atomic-badge"><span className="atomic-dot" aria-hidden="true" /><span>Live Time · IST</span></span>
        <span className="mono">UTC+05:30</span>
      </div>
      <div className="atomic-time mono">{time("Asia/Kolkata")}</div>
      <div className="atomic-meta mono">
        <span>{now?.toLocaleDateString("en-IN", { timeZone: "Asia/Kolkata", weekday: "short", day: "2-digit", month: "short", year: "numeric" })}</span>
        <span>UTC {time("UTC")}</span>
      </div>
    </div>
  );
}
