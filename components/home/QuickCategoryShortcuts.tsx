import React from "react";
import Link from "next/link";
import {
  FileText,
  Image as ImageIcon,
  Calculator,
  Code2,
  Landmark,
  Languages,
  Type,
  Database,
  ArrowRight,
} from "lucide-react";
import { getToolDirectoryItems } from "@/lib/tools/directory-index";

interface ShortcutItem {
  id: string;
  name: string;
  icon: React.ComponentType<{ className?: string }>;
  accent: string;
  iconColor: string;
}

const SHORTCUTS: ShortcutItem[] = [
  {
    id: "image",
    name: "Image Tools",
    icon: ImageIcon,
    accent: "hover:border-cyan-500/50 hover:shadow-[0_0_20px_rgba(34,211,238,0.14)]",
    iconColor: "text-cyan-400 bg-cyan-500/10 border-cyan-500/25",
  },
  {
    id: "pdf",
    name: "PDF Tools",
    icon: FileText,
    accent: "hover:border-rose-500/50 hover:shadow-[0_0_20px_rgba(251,113,133,0.14)]",
    iconColor: "text-rose-400 bg-rose-500/10 border-rose-500/25",
  },
  {
    id: "calculators",
    name: "Calculators",
    icon: Calculator,
    accent: "hover:border-amber-500/50 hover:shadow-[0_0_20px_rgba(251,191,36,0.14)]",
    iconColor: "text-amber-400 bg-amber-500/10 border-amber-500/25",
  },
  {
    id: "india",
    name: "India Tools",
    icon: Landmark,
    accent: "hover:border-orange-500/50 hover:shadow-[0_0_20px_rgba(251,146,60,0.14)]",
    iconColor: "text-orange-400 bg-orange-500/10 border-orange-500/25",
  },
  {
    id: "tamil",
    name: "Tamil Tools",
    icon: Languages,
    accent: "hover:border-fuchsia-500/50 hover:shadow-[0_0_20px_rgba(232,121,249,0.14)]",
    iconColor: "text-fuchsia-400 bg-fuchsia-500/10 border-fuchsia-500/25",
  },
  {
    id: "developer",
    name: "Developer",
    icon: Code2,
    accent: "hover:border-violet-500/50 hover:shadow-[0_0_20px_rgba(167,139,250,0.14)]",
    iconColor: "text-violet-400 bg-violet-500/10 border-violet-500/25",
  },
  {
    id: "text",
    name: "Text & Writing",
    icon: Type,
    accent: "hover:border-emerald-500/50 hover:shadow-[0_0_20px_rgba(52,211,153,0.14)]",
    iconColor: "text-emerald-400 bg-emerald-500/10 border-emerald-500/25",
  },
  {
    id: "data",
    name: "Data Tools",
    icon: Database,
    accent: "hover:border-sky-500/50 hover:shadow-[0_0_20px_rgba(56,189,248,0.14)]",
    iconColor: "text-sky-400 bg-sky-500/10 border-sky-500/25",
  },
];

export default function QuickCategoryShortcuts() {
  const allTools = getToolDirectoryItems();
  const activeCategoriesCount = new Set(allTools.map((t) => t.category)).size;

  return (
    <section className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 my-10 [content-visibility:auto]">
      <div className="flex items-center justify-between mb-3.5">
        <h2 className="text-xs font-semibold uppercase tracking-wider text-cyan-300/90">
          Browse by Category
        </h2>
        <Link
          href="#category-directory"
          className="text-xs font-medium text-zinc-400 hover:text-cyan-300 inline-flex items-center gap-1 transition-colors"
        >
          <span>All {activeCategoriesCount} categories</span>
          <ArrowRight className="w-3.5 h-3.5" />
        </Link>
      </div>

      <div className="grid grid-cols-2 sm:grid-cols-4 lg:grid-cols-8 gap-2.5">
        {SHORTCUTS.map((item) => {
          const Icon = item.icon;
          const count = allTools.filter((t) => t.category === item.id).length;

          return (
            <Link
              key={item.id}
              href={`/categories/${item.id}`}
              className={`group rounded-xl border border-white/[0.08] bg-white/[0.025] px-3 py-3.5 flex flex-col items-center justify-center text-center gap-2 transition-all duration-200 hover:-translate-y-0.5 hover:bg-white/[0.05] ${item.accent}`}
            >
              <div className={`flex h-9 w-9 items-center justify-center rounded-lg border ${item.iconColor}`}>
                <Icon className="w-4 h-4" />
              </div>
              <span className="text-xs font-medium text-zinc-200 group-hover:text-white truncate max-w-full">
                {item.name}
              </span>
              <span className="text-[10px] font-mono text-zinc-500">
                {count} tools
              </span>
            </Link>
          );
        })}
      </div>
    </section>
  );
}
