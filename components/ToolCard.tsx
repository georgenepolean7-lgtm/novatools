import Link from "next/link";
import {
  FileText,
  Image as ImageIcon,
  Code2,
  Calculator,
  Landmark,
  Languages,
  Type,
  Database,
  Shield,
  Wrench,
  ArrowUpRight,
} from "lucide-react";

type ToolCardProps = {
  title: string;
  description: string;
  icon?: string;
  category?: string;
  href: string;
};

function getCategoryIcon(category?: string) {
  switch (category) {
    case "pdf":
      return FileText;
    case "image":
      return ImageIcon;
    case "developer":
      return Code2;
    case "calculators":
      return Calculator;
    case "finance":
    case "india":
      return Landmark;
    case "tamil":
      return Languages;
    case "text":
      return Type;
    case "data":
      return Database;
    case "privacy":
    case "security":
      return Shield;
    default:
      return Wrench;
  }
}

export default function ToolCard({
  title,
  description,
  category,
  href,
}: ToolCardProps) {
  const Icon = getCategoryIcon(category);

  return (
    <Link
      href={href}
      className="group flex flex-col justify-between rounded-xl border border-zinc-800/80 bg-zinc-900/40 p-5 transition-colors duration-150 hover:border-zinc-600 hover:bg-zinc-900/80"
    >
      <div>
        <div className="flex items-start justify-between gap-2">
          <div className="flex h-9 w-9 items-center justify-center rounded-lg border border-zinc-800 bg-zinc-950 text-zinc-300 transition-colors group-hover:border-sky-500/40 group-hover:text-sky-400">
            <Icon className="h-4 w-4" />
          </div>
          <ArrowUpRight className="h-4 w-4 text-zinc-600 transition-colors group-hover:text-zinc-300" />
        </div>

        <h3 className="mt-4 text-sm font-semibold tracking-tight text-zinc-100 group-hover:text-white">
          {title}
        </h3>

        <p className="mt-1.5 text-xs leading-relaxed text-zinc-400 line-clamp-2">
          {description}
        </p>
      </div>

      <div className="mt-4 pt-3 border-t border-zinc-800/60 flex items-center justify-between text-[11px] font-medium">
        <span className="capitalize text-zinc-500">
          {category || "Utility"}
        </span>
        <span className="text-sky-400/90 group-hover:text-sky-300">
          Open →
        </span>
      </div>
    </Link>
  );
}
