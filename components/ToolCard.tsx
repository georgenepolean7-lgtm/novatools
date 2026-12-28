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

function getCategoryStyle(category?: string) {
  switch (category) {
    case "pdf":
      return {
        Icon: FileText,
        iconBox: "text-rose-300 border-rose-500/25 bg-rose-500/10",
        hover: "hover:border-rose-500/45 hover:shadow-[0_0_24px_rgba(251,113,133,0.12)]",
        badge: "text-rose-400/90",
      };
    case "image":
      return {
        Icon: ImageIcon,
        iconBox: "text-cyan-300 border-cyan-500/25 bg-cyan-500/10",
        hover: "hover:border-cyan-500/45 hover:shadow-[0_0_24px_rgba(34,211,238,0.12)]",
        badge: "text-cyan-400/90",
      };
    case "developer":
      return {
        Icon: Code2,
        iconBox: "text-violet-300 border-violet-500/25 bg-violet-500/10",
        hover: "hover:border-violet-500/45 hover:shadow-[0_0_24px_rgba(167,139,250,0.12)]",
        badge: "text-violet-400/90",
      };
    case "calculators":
      return {
        Icon: Calculator,
        iconBox: "text-amber-300 border-amber-500/25 bg-amber-500/10",
        hover: "hover:border-amber-500/45 hover:shadow-[0_0_24px_rgba(251,191,36,0.12)]",
        badge: "text-amber-400/90",
      };
    case "finance":
    case "india":
      return {
        Icon: Landmark,
        iconBox: "text-emerald-300 border-emerald-500/25 bg-emerald-500/10",
        hover: "hover:border-emerald-500/45 hover:shadow-[0_0_24px_rgba(52,211,153,0.12)]",
        badge: "text-emerald-400/90",
      };
    case "tamil":
      return {
        Icon: Languages,
        iconBox: "text-fuchsia-300 border-fuchsia-500/25 bg-fuchsia-500/10",
        hover: "hover:border-fuchsia-500/45 hover:shadow-[0_0_24px_rgba(232,121,249,0.12)]",
        badge: "text-fuchsia-400/90",
      };
    case "text":
      return {
        Icon: Type,
        iconBox: "text-teal-300 border-teal-500/25 bg-teal-500/10",
        hover: "hover:border-teal-500/45 hover:shadow-[0_0_24px_rgba(45,212,191,0.12)]",
        badge: "text-teal-400/90",
      };
    case "data":
      return {
        Icon: Database,
        iconBox: "text-sky-300 border-sky-500/25 bg-sky-500/10",
        hover: "hover:border-sky-500/45 hover:shadow-[0_0_24px_rgba(56,189,248,0.12)]",
        badge: "text-sky-400/90",
      };
    case "privacy":
    case "security":
      return {
        Icon: Shield,
        iconBox: "text-indigo-300 border-indigo-500/25 bg-indigo-500/10",
        hover: "hover:border-indigo-500/45 hover:shadow-[0_0_24px_rgba(129,140,248,0.12)]",
        badge: "text-indigo-400/90",
      };
    default:
      return {
        Icon: Wrench,
        iconBox: "text-sky-300 border-sky-500/25 bg-sky-500/10",
        hover: "hover:border-sky-500/45 hover:shadow-[0_0_24px_rgba(56,189,248,0.12)]",
        badge: "text-sky-400/90",
      };
  }
}

export default function ToolCard({
  title,
  description,
  category,
  href,
}: ToolCardProps) {
  const { Icon, iconBox, hover, badge } = getCategoryStyle(category);

  return (
    <Link
      href={href}
      className={`group flex flex-col justify-between rounded-xl border border-white/[0.08] bg-white/[0.025] p-5 transition-all duration-200 hover:-translate-y-0.5 hover:bg-white/[0.05] ${hover}`}
    >
      <div>
        <div className="flex items-start justify-between gap-2">
          <div className={`flex h-9 w-9 items-center justify-center rounded-lg border ${iconBox}`}>
            <Icon className="h-4 w-4" />
          </div>
          <ArrowUpRight className="h-4 w-4 text-zinc-500 transition-colors group-hover:text-white" />
        </div>

        <h3 className="mt-4 text-sm font-semibold tracking-tight text-zinc-100 group-hover:text-white">
          {title}
        </h3>

        <p className="mt-1.5 text-xs leading-relaxed text-zinc-400 line-clamp-2">
          {description}
        </p>
      </div>

      <div className="mt-4 pt-3 border-t border-white/[0.06] flex items-center justify-between text-[11px] font-medium">
        <span className={`capitalize ${badge}`}>
          {category || "Utility"}
        </span>
        <span className="text-zinc-300 group-hover:text-white">
          Open →
        </span>
      </div>
    </Link>
  );
}
