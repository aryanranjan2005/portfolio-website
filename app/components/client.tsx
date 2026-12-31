"use client";
import { useEffect, useRef, useState, type ReactNode } from "react";
import { T } from "./lang";

const RESUME_IMG = "/resume-page-1-v2.webp";
const PRINT_EVENT = "ar-print-resume";

const istTimeFmt = new Intl.DateTimeFormat("en-GB", {
  timeZone: "Asia/Kolkata",
  hour: "2-digit",
  minute: "2-digit",
  second: "2-digit",
  hour12: false,
});
const utcTimeFmt = new Intl.DateTimeFormat("en-GB", {
  timeZone: "UTC",
  hour: "2-digit",
  minute: "2-digit",
  second: "2-digit",
  hour12: false,
});
const istDateFmt = new Intl.DateTimeFormat("en-IN", {
  timeZone: "Asia/Kolkata",
  weekday: "short",
  day: "2-digit",
  month: "short",
  year: "numeric",
});

export function ViewResume({ className, children }: { className?: string; children?: ReactNode }) {
  const box = useRef<HTMLDialogElement>(null);
  const [opened, setOpened] = useState(false);
  const [zoomed, setZoomed] = useState(false);

  const openModal = () => {
    setOpened(true);
    box.current?.showModal();
  };

  return (
    <>
      <button type="button" className={className} onClick={openModal}>
        {children ?? <T en="View Resume" hi="रिज़्यूमे देखें" />}
      </button>
      <dialog
        ref={box}
        className="viewer"
        aria-label="Resume"
        onClose={() => setZoomed(false)}
        onClick={(e) => {
          if (e.target === box.current) box.current.close();
        }}
      >
        <div className="bar">
          <button type="button" className="zoom" onClick={() => setZoomed((z) => !z)}>
            {zoomed ? <T en="Zoom Out" hi="छोटा करें" /> : <T en="Zoom In" hi="बड़ा करें" />}
          </button>
          <a className="savecv" href="/Aryan_Ranjan_Resume.pdf?v=2" download>
            <T en="Save Resume" hi="रिज़्यूमे सेव करें" />
          </a>
          <button type="button" onClick={() => box.current?.close()}>
            <T en="Close" hi="बंद करें" />
          </button>
        </div>
        {opened && (
          <img
            src={RESUME_IMG}
            width={1241}
            height={1754}
            decoding="async"
            alt="Resume of Aryan Ranjan"
            className={zoomed ? "zoomed" : undefined}
            onClick={() => setZoomed((z) => !z)}
          />
        )}
      </dialog>
    </>
  );
}

export function ResumeButtons() {
  const handlePrint = () => {
    window.dispatchEvent(new CustomEvent(PRINT_EVENT));
  };

  return (
    <>
      <ViewResume />
      <a className="savecv" href="/Aryan_Ranjan_Resume.pdf?v=2" download>
        <T en="Save Resume" hi="रिज़्यूमे सेव करें" />
      </a>
      <button type="button" className="printcv" onClick={handlePrint}>
        <T en="Print Resume" hi="रिज़्यूमे प्रिंट करें" />
      </button>
    </>
  );
}

export function PrintResume() {
  const [mounted, setMounted] = useState(false);
  const pendingPrint = useRef(false);

  useEffect(() => {
    const onBeforePrint = () => setMounted(true);
    const onRequestPrint = () => {
      pendingPrint.current = true;
      setMounted(true);
    };
    window.addEventListener("beforeprint", onBeforePrint);
    window.addEventListener(PRINT_EVENT, onRequestPrint);
    return () => {
      window.removeEventListener("beforeprint", onBeforePrint);
      window.removeEventListener(PRINT_EVENT, onRequestPrint);
    };
  }, []);

  useEffect(() => {
    if (!mounted || !pendingPrint.current) return;
    pendingPrint.current = false;
    const img = new window.Image();
    img.src = RESUME_IMG;
    const go = () => window.print();
    if (img.complete) {
      requestAnimationFrame(go);
    } else {
      img.onload = go;
      img.onerror = go;
    }
  }, [mounted]);

  return (
    <div className="cv">
      {mounted && (
        <img
          src={RESUME_IMG}
          width={1241}
          height={1754}
          alt="Resume of Aryan Ranjan, page 1"
        />
      )}
    </div>
  );
}

export function Clock() {
  const cardRef = useRef<HTMLDivElement>(null);
  const [now, setNow] = useState<Date | null>(null);

  useEffect(() => {
    const el = cardRef.current;
    if (!el) return;

    let visible = false;
    let timer: ReturnType<typeof setInterval> | null = null;

    const stop = () => {
      if (timer !== null) {
        clearInterval(timer);
        timer = null;
      }
    };

    const start = () => {
      if (timer !== null || !visible || document.hidden) return;
      setNow(new Date());
      timer = setInterval(() => setNow(new Date()), 1000);
    };

    const io = new IntersectionObserver(
      (entries) => {
        visible = entries[0]?.isIntersecting ?? false;
        if (visible) start();
        else stop();
      },
      { rootMargin: "120px 0px" },
    );
    io.observe(el);

    const onVis = () => {
      if (document.hidden) stop();
      else start();
    };
    document.addEventListener("visibilitychange", onVis);

    return () => {
      stop();
      io.disconnect();
      document.removeEventListener("visibilitychange", onVis);
    };
  }, []);

  return (
    <div ref={cardRef} className="atomic-card">
      <div className="atomic-head">
        <span className="atomic-badge">
          <span className="atomic-dot" aria-hidden="true" />
          <span>Live Time · IST</span>
        </span>
        <span className="mono">UTC+05:30</span>
      </div>
      <div className="atomic-time mono">{now ? istTimeFmt.format(now) : "--:--:--"}</div>
      <div className="atomic-meta mono">
        <span>{now ? istDateFmt.format(now) : " "}</span>
        <span>UTC {now ? utcTimeFmt.format(now) : "--:--:--"}</span>
      </div>
    </div>
  );
}
