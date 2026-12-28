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
}

const SHORTCUTS: ShortcutItem[] = [
  { id: "image", name: "Image Tools", icon: ImageIcon },
  { id: "pdf", name: "PDF Tools", icon: FileText },
  { id: "calculators", name: "Calculators", icon: Calculator },
  { id: "india", name: "India Tools", icon: Landmark },
  { id: "tamil", name: "Tamil Tools", icon: Languages },
  { id: "developer", name: "Developer", icon: Code2 },
  { id: "text", name: "Text & Writing", icon: Type },
  { id: "data", name: "Data Tools", icon: Database },
];

export default function QuickCategoryShortcuts() {
  const allTools = getToolDirectoryItems();
  const activeCategoriesCount = new Set(allTools.map((t) => t.category)).size;

  return (
    <section className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 my-10 [content-visibility:auto]">
      <div className="flex items-center justify-between mb-3">
        <h2 className="text-xs font-semibold uppercase tracking-wider text-zinc-400">
          Browse by Category
        </h2>
        <Link
          href="#category-directory"
          className="text-xs font-medium text-zinc-400 hover:text-white inline-flex items-center gap-1 transition-colors"
        >
          <span>All {activeCategoriesCount} categories</span>
          <ArrowRight className="w-3.5 h-3.5" />
        </Link>
      </div>

      <div className="grid grid-cols-2 sm:grid-cols-4 lg:grid-cols-8 gap-2">
        {SHORTCUTS.map((item) => {
          const Icon = item.icon;
          const count = allTools.filter((t) => t.category === item.id).length;

          return (
            <Link
              key={item.id}
              href={`/categories/${item.id}`}
              className="group rounded-xl border border-zinc-800/80 bg-zinc-900/40 px-3 py-3.5 flex flex-col items-center justify-center text-center gap-1.5 transition-colors hover:border-zinc-600 hover:bg-zinc-900"
            >
              <Icon className="w-4 h-4 text-zinc-400 transition-colors group-hover:text-sky-400" />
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
