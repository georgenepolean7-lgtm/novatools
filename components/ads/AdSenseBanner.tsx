"use client";

import React, { useEffect, useRef } from "react";
import { useAuth } from "@/components/auth/AuthContext";

interface AdSenseBannerProps {
  slotId?: string;
  format?: "auto" | "horizontal" | "rectangle";
  responsive?: boolean;
  className?: string;
}

const VALID_AD_SLOT_RE = /^\d{8,14}$/;
const PLACEHOLDER_SLOTS = new Set(["1234567890", "0000000000"]);

export default function AdSenseBanner({
  slotId,
  format = "auto",
  responsive = true,
  className = "",
}: AdSenseBannerProps) {
  const { profile } = useAuth();
  const adRef = useRef<HTMLModElement>(null);
  const isLoaded = useRef(false);

  const isPremiumUser = profile?.isPremium === true;
  const resolvedSlot = slotId?.trim() || "";
  const hasValidSlot =
    VALID_AD_SLOT_RE.test(resolvedSlot) && !PLACEHOLDER_SLOTS.has(resolvedSlot);

  useEffect(() => {
    if (isPremiumUser || !hasValidSlot || isLoaded.current) return;

    const el = adRef.current;
    if (!el || typeof window === "undefined") return;

    const pushAd = () => {
      if (isLoaded.current) return;
      try {
        // @ts-expect-error - adsbygoogle is dynamically provided by Google AdSense script
        (window.adsbygoogle = window.adsbygoogle || []).push({});
        isLoaded.current = true;
      } catch {
        // Suppress AdSense push errors if script is still loading or ad blocked
      }
    };

    if ("IntersectionObserver" in window) {
      const observer = new IntersectionObserver(
        (entries) => {
          if (entries[0]?.isIntersecting) {
            pushAd();
            observer.disconnect();
          }
        },
        { rootMargin: "300px" }
      );
      observer.observe(el);
      return () => observer.disconnect();
    } else {
      const timer = setTimeout(pushAd, 1000);
      return () => clearTimeout(timer);
    }
  }, [isPremiumUser, hasValidSlot]);

  // Never render invalid/placeholder ad slots (prevents Google HTTP 400 errors)
  // Auto Ads script in app/layout.tsx still runs cleanly across the site.
  if (isPremiumUser || !hasValidSlot) {
    return null;
  }

  return (
    <aside
      aria-label="Advertisement"
      className={`mx-auto w-full max-w-7xl px-4 sm:px-6 my-4 sm:my-6 ${className}`}
    >
      <div className="relative overflow-hidden rounded-2xl border border-slate-800/80 bg-slate-900/30 p-2 sm:p-3 text-center">
        <div className="mb-1.5 flex items-center justify-center gap-1.5">
          <span className="text-[10px] font-semibold uppercase tracking-wider text-slate-400">
            Advertisement
          </span>
        </div>
        <div className="min-h-[90px] w-full flex items-center justify-center overflow-hidden">
          <ins
            ref={adRef}
            className="adsbygoogle"
            style={{ display: "block", width: "100%" }}
            data-ad-client="ca-pub-7888119602395886"
            data-ad-slot={resolvedSlot}
            data-ad-format={format}
            data-full-width-responsive={responsive ? "true" : "false"}
          />
        </div>
      </div>
    </aside>
  );
}
