import React from "react";
import Link from "next/link";
import {
  ArrowRight,
  ArrowUpRight,
  FileDown,
  ImageDown,
  Maximize2,
  GraduationCap,
  Landmark,
  Languages,
  Combine,
  PenTool,
  ShieldCheck,
  Lock,
  Zap,
} from "lucide-react";
import HeroSearch from "./HeroSearch";

// Real high-demand tools prioritized directly above the fold
// (ordered by verified Google Search Console impressions & everyday utility)
const MOST_SEARCHED_TOOLS = [
  {
    name: "Compress Image",
    meta: "20 KB · 50 KB · 100 KB",
    href: "/compress-image",
    icon: ImageDown,
  },
  {
    name: "Image DPI Converter",
    meta: "300 DPI · 600 DPI",
    href: "/image-dpi-converter",
    icon: Maximize2,
  },
  {
    name: "Compress PDF",
    meta: "Target size for portals",
    href: "/compress-pdf",
    icon: FileDown,
  },
  {
    name: "Merge PDF",
    meta: "Combine PDFs privately",
    href: "/merge-pdf",
    icon: Combine,
  },
  {
    name: "Signature Resizer",
    meta: "SSC · UPSC · NEET ready",
    href: "/signature-resizer",
    icon: PenTool,
  },
  {
    name: "GPA & CGPA Converter",
    meta: "Instant percentage",
    href: "/cgpa-to-percentage-converter",
    icon: GraduationCap,
  },
  {
    name: "GST Calculator",
    meta: "Inclusive & exclusive",
    href: "/gst-calculator",
    icon: Landmark,
  },
  {
    name: "Bamini to Unicode",
    meta: "Accurate Tamil font",
    href: "/bamini-to-unicode-converter",
    icon: Languages,
  },
];

export default function HeroSection() {
  return (
    <section className="relative border-b border-zinc-800/80 bg-[#09090b] text-zinc-100">
      {/* Subtle top-edge architectural grid — zero neon blobs or stars */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 bg-[linear-gradient(to_right,rgba(255,255,255,0.025)_1px,transparent_1px),linear-gradient(to_bottom,rgba(255,255,255,0.025)_1px,transparent_1px)] bg-[size:64px_64px] [mask-image:radial-gradient(ellipse_70%_55%_at_50%_0%,#000_60%,transparent_100%)]"
      />

      <div className="relative z-10 mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 pt-24 sm:pt-28 pb-16 lg:pb-20">
        <div className="grid gap-12 lg:grid-cols-[1.05fr_0.95fr] lg:items-center">
          {/* LEFT: Clear, direct positioning & search */}
          <div className="max-w-2xl">
            <div className="inline-flex items-center gap-2 rounded-md border border-zinc-800 bg-zinc-900/90 px-3 py-1 text-[11px] font-medium tracking-wide text-zinc-300">
              <span className="h-1.5 w-1.5 rounded-full bg-emerald-400" />
              <span>251 client-side tools</span>
              <span className="text-zinc-600">/</span>
              <span className="text-zinc-400">Zero uploads</span>
            </div>

            <h1 className="mt-5 text-4xl sm:text-5xl lg:text-[3.5rem] font-semibold tracking-[-0.03em] text-white leading-[1.08]">
              Practical browser tools for PDFs, images, and daily work.
            </h1>

            <p className="mt-4 max-w-xl text-base leading-relaxed text-zinc-400">
              Compress exam photos to exact KB sizes, convert PDFs, calculate
              GST and CGPA, or convert Tamil fonts — all processed locally in
              your browser without signup or watermarks.
            </p>

            {/* Instant Search */}
            <HeroSearch />

            {/* Clean CTAs */}
            <div className="mt-6 flex flex-wrap items-center gap-3">
              <Link
                href="#all-tools"
                className="inline-flex items-center gap-2 rounded-lg bg-white px-5 py-2.5 text-sm font-semibold text-zinc-950 transition hover:bg-zinc-200"
              >
                <span>Browse all tools</span>
                <ArrowRight className="h-4 w-4" />
              </Link>
              <Link
                href="/compress-image"
                className="inline-flex items-center gap-2 rounded-lg border border-zinc-800 bg-zinc-900/80 px-5 py-2.5 text-sm font-medium text-zinc-200 transition hover:border-zinc-600 hover:text-white"
              >
                <span>Compress to 50 KB</span>
              </Link>
            </div>

            {/* Restrained Trust Strip */}
            <div className="mt-8 pt-6 border-t border-zinc-800/80 flex flex-wrap items-center gap-x-6 gap-y-2.5 text-xs text-zinc-400">
              <span className="inline-flex items-center gap-1.5">
                <Lock className="h-3.5 w-3.5 text-zinc-300" />
                Files stay on your device
              </span>
              <span className="inline-flex items-center gap-1.5">
                <Zap className="h-3.5 w-3.5 text-zinc-300" />
                Instant local processing
              </span>
              <span className="inline-flex items-center gap-1.5">
                <ShieldCheck className="h-3.5 w-3.5 text-zinc-300" />
                No account or watermark
              </span>
            </div>
          </div>

          {/* RIGHT: High-Search Tools Front & Center (Direct Utility Panel) */}
          <div className="rounded-2xl border border-zinc-800 bg-zinc-900/40 p-4 sm:p-5">
            <div className="flex items-center justify-between border-b border-zinc-800/80 pb-3 mb-3">
              <div>
                <h2 className="text-xs font-semibold uppercase tracking-wider text-zinc-300">
                  Most Searched Tools
                </h2>
                <p className="text-[11px] text-zinc-500 mt-0.5">
                  Direct shortcuts to our top utilities
                </p>
              </div>
              <Link
                href="#all-tools"
                className="text-xs font-medium text-sky-400 hover:text-sky-300 transition-colors"
              >
                View all →
              </Link>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-2">
              {MOST_SEARCHED_TOOLS.map((tool) => {
                const Icon = tool.icon;
                return (
                  <Link
                    key={tool.href}
                    href={tool.href}
                    className="group flex items-start justify-between gap-2 rounded-xl border border-zinc-800/80 bg-zinc-950/70 p-3.5 transition-colors hover:border-zinc-600 hover:bg-zinc-900"
                  >
                    <div className="flex items-start gap-3 min-w-0">
                      <div className="mt-0.5 flex h-8 w-8 shrink-0 items-center justify-center rounded-lg border border-zinc-800 bg-zinc-900 text-zinc-300 transition-colors group-hover:border-sky-500/40 group-hover:text-sky-400">
                        <Icon className="h-4 w-4" />
                      </div>
                      <div className="min-w-0">
                        <div className="text-sm font-medium text-zinc-100 truncate group-hover:text-white">
                          {tool.name}
                        </div>
                        <div className="text-[11px] text-zinc-500 truncate mt-0.5">
                          {tool.meta}
                        </div>
                      </div>
                    </div>
                    <ArrowUpRight className="h-3.5 w-3.5 shrink-0 text-zinc-600 transition-colors group-hover:text-zinc-300 mt-1" />
                  </Link>
                );
              })}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
