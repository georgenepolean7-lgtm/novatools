"use client";

import { useEffect, useState } from "react";

export default function CookieConsent() {
  const [show, setShow] = useState(false);

  useEffect(() => {
    try {
      const accepted = localStorage.getItem("cookie-consent");
      if (!accepted) {
        // Delay popup to keep initial render completely unblocked
        const timer = setTimeout(() => setShow(true), 2500);
        return () => clearTimeout(timer);
      }
    } catch {
      // In case localStorage is disabled or restricted
    }
  }, []);

  function accept() {
    try {
      localStorage.setItem("cookie-consent", "accepted");
    } catch {}
    setShow(false);
  }

  if (!show) return null;

  return (
    <aside
      aria-label="Cookie consent banner"
      className="fixed bottom-3 left-3 sm:bottom-4 sm:left-4 max-w-[calc(100vw-1.5rem)] sm:max-w-sm z-40 rounded-2xl border border-white/10 bg-slate-900/95 px-3.5 py-2.5 shadow-2xl backdrop-blur-xl animate-in fade-in slide-in-from-bottom-4 duration-300"
    >
      <div className="flex items-center justify-between gap-3">
        <p className="text-[11px] text-slate-300 leading-snug">
          We use cookies for analytics and ads.
        </p>
        <button
          type="button"
          onClick={accept}
          className="shrink-0 rounded-lg bg-cyan-500 px-3 py-1.5 text-[11px] font-bold text-slate-950 transition hover:bg-cyan-400 cursor-pointer"
        >
          OK
        </button>
      </div>
    </aside>
  );
}