"use client";

import { useState } from "react";
import Link from "next/link";
import {
  ImageDown,
  Maximize2,
  PenTool,
  FileDown,
  Combine,
  FileOutput,
  FileImage,
  Scissors,
  RotateCw,
  Languages,
  ArrowUpRight,
  ChevronLeft,
  ChevronRight,
} from "lucide-react";

const tools = [
  {
    title: "Compress Image",
    description: "Reduce image size to 20KB, 50KB, 100KB or your exact target.",
    Icon: ImageDown,
    color: "text-cyan-300 border-cyan-500/30 bg-cyan-500/10",
    glow: "hover:border-cyan-400/50",
    href: "/compress-image",
  },
  {
    title: "Image Resizer",
    description: "Resize JPG and PNG images to the exact width and height you need.",
    Icon: Maximize2,
    color: "text-sky-300 border-sky-500/30 bg-sky-500/10",
    glow: "hover:border-sky-400/50",
    href: "/image-resizer",
  },
  {
    title: "Signature Resizer",
    description: "Resize and compress signatures for online applications and exams.",
    Icon: PenTool,
    color: "text-violet-300 border-violet-500/30 bg-violet-500/10",
    glow: "hover:border-violet-400/50",
    href: "/signature-resizer",
  },
  {
    title: "Compress PDF",
    description: "Reduce PDF size for online forms, applications and document uploads.",
    Icon: FileDown,
    color: "text-rose-300 border-rose-500/30 bg-rose-500/10",
    glow: "hover:border-rose-400/50",
    href: "/compress-pdf",
  },
  {
    title: "Merge PDF",
    description: "Combine multiple PDF files into one ordered document.",
    Icon: Combine,
    color: "text-orange-300 border-orange-500/30 bg-orange-500/10",
    glow: "hover:border-orange-400/50",
    href: "/merge-pdf",
  },
  {
    title: "JPG to PDF",
    description: "Convert one or multiple JPG images into a PDF document.",
    Icon: FileOutput,
    color: "text-emerald-300 border-emerald-500/30 bg-emerald-500/10",
    glow: "hover:border-emerald-400/50",
    href: "/jpg-to-pdf",
  },
  {
    title: "PDF to JPG",
    description: "Convert every PDF page into high quality JPG images.",
    Icon: FileImage,
    color: "text-amber-300 border-amber-500/30 bg-amber-500/10",
    glow: "hover:border-amber-400/50",
    href: "/pdf-to-jpg",
  },
  {
    title: "Split PDF",
    description: "Extract selected pages or split PDF into multiple files.",
    Icon: Scissors,
    color: "text-pink-300 border-pink-500/30 bg-pink-500/10",
    glow: "hover:border-pink-400/50",
    href: "/split-pdf",
  },
  {
    title: "Rotate PDF",
    description: "Rotate PDF pages by 90°, 180° or 270° instantly.",
    Icon: RotateCw,
    color: "text-indigo-300 border-indigo-500/30 bg-indigo-500/10",
    glow: "hover:border-indigo-400/50",
    href: "/rotate-pdf",
  },
  {
    title: "Tamil Image to Text",
    description: "Extract Tamil text from photos, screenshots and scanned images.",
    Icon: Languages,
    color: "text-fuchsia-300 border-fuchsia-500/30 bg-fuchsia-500/10",
    glow: "hover:border-fuchsia-400/50",
    href: "/tamil-image-to-text",
  },
];

export default function ToolCarousel() {
  const [active, setActive] = useState(Math.floor(tools.length / 2));

  const moveLeft = () => {
    setActive((current) => (current === 0 ? tools.length - 1 : current - 1));
  };

  const moveRight = () => {
    setActive((current) => (current === tools.length - 1 ? 0 : current + 1));
  };

  return (
    <div className="relative mx-auto mt-14 max-w-7xl">
      <div className="relative h-[380px] overflow-hidden">
        {tools.map((tool, index) => {
          const Icon = tool.Icon;
          let offset = index - active;

          if (offset > tools.length / 2) offset -= tools.length;
          if (offset < -tools.length / 2) offset += tools.length;

          const distance = Math.abs(offset);

          return (
            <Link
              key={tool.title}
              href={tool.href}
              className={`group absolute left-1/2 top-1/2 w-[310px] rounded-2xl border border-white/10 bg-zinc-950/90 p-6 backdrop-blur-xl transition-all duration-500 hover:-translate-y-2 ${tool.glow} ${
                distance > 1 ? "pointer-events-none select-none" : ""
              }`}
              style={{
                transform: `
                  translate(-50%, -50%)
                  translateX(${offset * 280}px)
                  translateY(${distance * 22}px)
                  scale(${distance === 0 ? 1.06 : 0.84})
                  rotateY(${offset * -8}deg)
                `,
                opacity: distance > 2 ? 0 : 1 - distance * 0.2,
                zIndex: 20 - distance,
                boxShadow:
                  distance === 0
                    ? "0 24px 60px rgba(34,211,238,0.16)"
                    : "0 10px 30px rgba(0,0,0,0.3)",
                transition:
                  "transform 750ms cubic-bezier(0.22, 1, 0.36, 1), opacity 550ms ease",
                filter: distance === 0 ? "blur(0px)" : "blur(1.5px)",
              }}
            >
              <div className="flex items-start justify-between">
                <div
                  className={`flex h-12 w-12 items-center justify-center rounded-xl border ${tool.color}`}
                >
                  <Icon className="h-5 w-5" />
                </div>

                <div className="flex h-9 w-9 items-center justify-center rounded-full border border-white/10 bg-white/5 text-zinc-400 group-hover:text-white">
                  <ArrowUpRight className="h-4 w-4" />
                </div>
              </div>

              <h3 className="mt-6 text-lg font-semibold text-white">
                {tool.title}
              </h3>

              <p className="mt-2 min-h-[3.5rem] text-sm leading-relaxed text-zinc-400">
                {tool.description}
              </p>

              <div className="mt-4 inline-flex items-center gap-1.5 text-xs font-semibold text-cyan-300 transition-all group-hover:gap-2.5 group-hover:text-cyan-200">
                Open Tool <span>→</span>
              </div>
            </Link>
          );
        })}
      </div>

      <button
        type="button"
        onClick={moveLeft}
        className="absolute left-2 top-1/2 z-40 flex h-11 w-11 -translate-y-1/2 items-center justify-center rounded-full border border-white/10 bg-zinc-900/80 text-white backdrop-blur-xl transition hover:border-cyan-400/50 hover:bg-zinc-800 cursor-pointer"
        aria-label="Previous tool"
      >
        <ChevronLeft className="h-5 w-5" />
      </button>

      <button
        type="button"
        onClick={moveRight}
        className="absolute right-2 top-1/2 z-40 flex h-11 w-11 -translate-y-1/2 items-center justify-center rounded-full border border-white/10 bg-zinc-900/80 text-white backdrop-blur-xl transition hover:border-cyan-400/50 hover:bg-zinc-800 cursor-pointer"
        aria-label="Next tool"
      >
        <ChevronRight className="h-5 w-5" />
      </button>

      <div className="mt-2 flex justify-center items-center gap-1">
        {tools.map((tool, index) => (
          <button
            key={tool.title}
            type="button"
            onClick={() => setActive(index)}
            aria-label={`Show ${tool.title}`}
            className="flex items-center justify-center p-2.5 min-h-[36px] min-w-[36px] cursor-pointer"
          >
            <span
              className={`h-2 rounded-full transition-all duration-500 block ${
                index === active
                  ? "w-8 bg-gradient-to-r from-cyan-400 to-violet-400"
                  : "w-2 bg-white/30 hover:bg-white/60"
              }`}
            />
          </button>
        ))}
      </div>
    </div>
  );
}
