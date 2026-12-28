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
    iconStyle: "text-cyan-300 border-cyan-500/30 bg-cyan-500/10 group-hover:bg-cyan-500/20 group-hover:shadow-[0_0_16px_rgba(34,211,238,0.28)]",
    hoverBorder: "hover:border-cyan-500/50",
  },
  {
    name: "Image DPI Converter",
    meta: "300 DPI · 600 DPI",
    href: "/image-dpi-converter",
    icon: Maximize2,
    iconStyle: "text-sky-300 border-sky-500/30 bg-sky-500/10 group-hover:bg-sky-500/20 group-hover:shadow-[0_0_16px_rgba(56,189,248,0.28)]",
    hoverBorder: "hover:border-sky-500/50",
  },
  {
    name: "Compress PDF",
    meta: "Target size for portals",
    href: "/compress-pdf",
    icon: FileDown,
    iconStyle: "text-rose-300 border-rose-500/30 bg-rose-500/10 group-hover:bg-rose-500/20 group-hover:shadow-[0_0_16px_rgba(251,113,133,0.28)]",
    hoverBorder: "hover:border-rose-500/50",
  },
  {
    name: "Merge PDF",
    meta: "Combine PDFs privately",
    href: "/merge-pdf",
    icon: Combine,
    iconStyle: "text-orange-300 border-orange-500/30 bg-orange-500/10 group-hover:bg-orange-500/20 group-hover:shadow-[0_0_16px_rgba(251,146,60,0.28)]",
    hoverBorder: "hover:border-orange-500/50",
  },
  {
    name: "Signature Resizer",
    meta: "SSC · UPSC · NEET ready",
    href: "/signature-resizer",
    icon: PenTool,
    iconStyle: "text-violet-300 border-violet-500/30 bg-violet-500/10 group-hover:bg-violet-500/20 group-hover:shadow-[0_0_16px_rgba(167,139,250,0.28)]",
    hoverBorder: "hover:border-violet-500/50",
  },
  {
    name: "GPA & CGPA Converter",
    meta: "Instant percentage",
    href: "/cgpa-to-percentage-converter",
    icon: GraduationCap,
    iconStyle: "text-amber-300 border-amber-500/30 bg-amber-500/10 group-hover:bg-amber-500/20 group-hover:shadow-[0_0_16px_rgba(251,191,36,0.28)]",
    hoverBorder: "hover:border-amber-500/50",
  },
  {
    name: "GST Calculator",
    meta: "Inclusive & exclusive",
    href: "/gst-calculator",
    icon: Landmark,
    iconStyle: "text-emerald-300 border-emerald-500/30 bg-emerald-500/10 group-hover:bg-emerald-500/20 group-hover:shadow-[0_0_16px_rgba(52,211,153,0.28)]",
    hoverBorder: "hover:border-emerald-500/50",
  },
  {
    name: "Bamini to Unicode",
    meta: "Accurate Tamil font",
    href: "/bamini-to-unicode-converter",
    icon: Languages,
    iconStyle: "text-fuchsia-300 border-fuchsia-500/30 bg-fuchsia-500/10 group-hover:bg-fuchsia-500/20 group-hover:shadow-[0_0_16px_rgba(232,121,249,0.28)]",
    hoverBorder: "hover:border-fuchsia-500/50",
  },
];

export default function HeroSection() {
  return (
    <section className="relative overflow-hidden border-b border-cyan-500/15 bg-[#070910] text-zinc-100">
      {/* Tasteful luminous ambient lighting (clean, rich depth — no cluttered stars/mountains) */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 bg-[radial-gradient(ellipse_65%_50%_at_20%_0%,rgba(34,211,238,0.16),transparent_65%),radial-gradient(ellipse_55%_45%_at_85%_15%,rgba(139,92,246,0.15),transparent_65%),radial-gradient(ellipse_45%_40%_at_50%_100%,rgba(16,185,129,0.08),transparent_65%)]"
      />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 bg-[linear-gradient(to_right,rgba(255,255,255,0.025)_1px,transparent_1px),linear-gradient(to_bottom,rgba(255,255,255,0.025)_1px,transparent_1px)] bg-[size:60px_60px] [mask-image:radial-gradient(ellipse_75%_65%_at_50%_0%,#000_50%,transparent_100%)]"
      />

      <div className="relative z-10 mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 pt-24 sm:pt-28 pb-16 lg:pb-20">
        <div className="grid gap-12 lg:grid-cols-[1.05fr_0.95fr] lg:items-center">
          {/* LEFT: Clear, direct positioning & search */}
          <div className="max-w-2xl">
            <div className="inline-flex items-center gap-2 rounded-full border border-emerald-500/30 bg-emerald-500/10 px-3.5 py-1 text-[11px] font-medium tracking-wide text-emerald-300 shadow-[0_0_20px_rgba(16,185,129,0.12)]">
              <span className="h-1.5 w-1.5 rounded-full bg-emerald-400 shadow-[0_0_8px_#34d399]" />
              <span>251 live browser tools</span>
              <span className="text-emerald-500/50">•</span>
              <span className="text-zinc-200">Zero uploads</span>
            </div>

            <h1 className="mt-5 text-4xl sm:text-5xl lg:text-[3.5rem] font-semibold tracking-[-0.03em] text-white leading-[1.08]">
              Practical browser tools for{" "}
              <span className="bg-gradient-to-r from-cyan-300 via-sky-300 to-violet-400 bg-clip-text text-transparent">
                PDFs, images, and daily work.
              </span>
            </h1>

            <p className="mt-4 max-w-xl text-base leading-relaxed text-zinc-300/90">
              Compress exam photos to exact KB sizes, convert PDFs, calculate
              GST and CGPA, or convert Tamil fonts — all processed locally in
              your browser without signup or watermarks.
            </p>

            {/* Instant Search */}
            <HeroSearch />

            {/* Clean Luminous CTAs */}
            <div className="mt-6 flex flex-wrap items-center gap-3">
              <Link
                href="#all-tools"
                className="inline-flex items-center gap-2 rounded-xl bg-gradient-to-r from-cyan-400 to-sky-400 px-5 py-2.5 text-sm font-semibold text-zinc-950 shadow-[0_0_24px_rgba(34,211,238,0.3)] transition hover:brightness-110"
              >
                <span>Browse all tools</span>
                <ArrowRight className="h-4 w-4" />
              </Link>
              <Link
                href="/compress-image"
                className="inline-flex items-center gap-2 rounded-xl border border-violet-500/35 bg-violet-500/10 px-5 py-2.5 text-sm font-medium text-violet-200 transition hover:border-violet-400/60 hover:bg-violet-500/20 hover:text-white"
              >
                <span>Compress to 50 KB</span>
              </Link>
            </div>

            {/* Colored Trust Strip */}
            <div className="mt-8 pt-6 border-t border-white/10 flex flex-wrap items-center gap-x-6 gap-y-2.5 text-xs text-zinc-300">
              <span className="inline-flex items-center gap-1.5">
                <Lock className="h-3.5 w-3.5 text-cyan-400" />
                Files stay on your device
              </span>
              <span className="inline-flex items-center gap-1.5">
                <Zap className="h-3.5 w-3.5 text-amber-400" />
                Instant local processing
              </span>
              <span className="inline-flex items-center gap-1.5">
                <ShieldCheck className="h-3.5 w-3.5 text-emerald-400" />
                No account or watermark
              </span>
            </div>
          </div>

          {/* RIGHT: High-Search Tools Panel with crisp neon accent glow */}
          <div className="relative rounded-2xl border border-white/10 bg-zinc-950/60 p-4 sm:p-5 backdrop-blur-xl shadow-[0_0_60px_rgba(34,211,238,0.08),0_20px_50px_rgba(0,0,0,0.45)]">
            <div
              aria-hidden="true"
              className="pointer-events-none absolute inset-x-8 top-0 h-px bg-gradient-to-r from-transparent via-cyan-400/60 to-transparent"
            />
            <div className="flex items-center justify-between border-b border-white/10 pb-3 mb-3">
              <div>
                <h2 className="text-xs font-semibold uppercase tracking-wider text-cyan-300">
                  Most Searched Tools
                </h2>
                <p className="text-[11px] text-zinc-400 mt-0.5">
                  Direct shortcuts to our top utilities
                </p>
              </div>
              <Link
                href="#all-tools"
                className="text-xs font-medium text-sky-400 hover:text-cyan-300 transition-colors"
              >
                View all →
              </Link>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-2.5">
              {MOST_SEARCHED_TOOLS.map((tool) => {
                const Icon = tool.icon;
                return (
                  <Link
                    key={tool.href}
                    href={tool.href}
                    className={`group flex items-start justify-between gap-2 rounded-xl border border-white/[0.08] bg-white/[0.025] p-3.5 transition-all duration-200 hover:-translate-y-0.5 hover:bg-white/[0.05] ${tool.hoverBorder}`}
                  >
                    <div className="flex items-start gap-3 min-w-0">
                      <div
                        className={`mt-0.5 flex h-8 w-8 shrink-0 items-center justify-center rounded-lg border transition-all duration-200 ${tool.iconStyle}`}
                      >
                        <Icon className="h-4 w-4" />
                      </div>
                      <div className="min-w-0">
                        <div className="text-sm font-medium text-zinc-100 truncate group-hover:text-white">
                          {tool.name}
                        </div>
                        <div className="text-[11px] text-zinc-400 truncate mt-0.5">
                          {tool.meta}
                        </div>
                      </div>
                    </div>
                    <ArrowUpRight className="h-3.5 w-3.5 shrink-0 text-zinc-500 transition-colors group-hover:text-white mt-1" />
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
