"use client";

import React, { useState, useRef, useEffect, useCallback } from "react";
import Link from "next/link";
import { Search, ArrowRight, X } from "lucide-react";
import type { ToolDirectoryItem } from "@/lib/tools/directory-index";

export default function HeroSearch() {
  const [query, setQuery] = useState("");
  const [isOpen, setIsOpen] = useState(false);
  const [results, setResults] = useState<ToolDirectoryItem[]>([]);
  const searchRef = useRef<HTMLDivElement>(null);
  const searchFnRef = useRef<((q: string) => ToolDirectoryItem[]) | null>(null);

  // Preload search module on idle or first focus/input
  const loadSearchModule = useCallback(async () => {
    if (searchFnRef.current) return searchFnRef.current;
    const { searchTools } = await import("@/lib/tools/search");
    searchFnRef.current = (q: string) => searchTools(q).slice(0, 6);
    return searchFnRef.current;
  }, []);

  // Preload during idle time after initial critical paint
  useEffect(() => {
    if (typeof window !== "undefined" && "requestIdleCallback" in window) {
      const win = window as unknown as {
        requestIdleCallback: (cb: () => void, opts?: { timeout: number }) => number;
        cancelIdleCallback: (id: number) => void;
      };
      const handle = win.requestIdleCallback(() => {
        loadSearchModule();
      }, { timeout: 3000 });
      return () => {
        win.cancelIdleCallback(handle);
      };
    } else {
      const timer = setTimeout(() => {
        loadSearchModule();
      }, 2000);
      return () => clearTimeout(timer);
    }
  }, [loadSearchModule]);

  const performSearch = useCallback((searchTerm: string) => {
    const trimmed = searchTerm.trim();
    if (!trimmed) {
      setResults([]);
      return;
    }
    loadSearchModule().then((searchFn) => {
      if (searchFn) {
        setResults(searchFn(trimmed));
      }
    });
  }, [loadSearchModule]);

  const handleInputChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const val = e.target.value;
    setQuery(val);
    setIsOpen(true);
    performSearch(val);
  };

  const handleQuickCategory = (cat: string) => {
    setQuery(cat);
    setIsOpen(true);
    performSearch(cat);
  };

  // Handle click outside
  useEffect(() => {
    function handleClickOutside(event: MouseEvent) {
      if (searchRef.current && !searchRef.current.contains(event.target as Node)) {
        setIsOpen(false);
      }
    }
    document.addEventListener("mousedown", handleClickOutside);
    return () => document.removeEventListener("mousedown", handleClickOutside);
  }, []);

  const handleKeyDown = (e: React.KeyboardEvent) => {
    if (e.key === "Escape") {
      setIsOpen(false);
    }
  };

  return (
    <div ref={searchRef} className="relative w-full max-w-xl mt-6 z-30">
      <div className="relative flex items-center">
        <div className="absolute left-3.5 top-1/2 -translate-y-1/2 text-zinc-500 pointer-events-none">
          <Search className="w-4 h-4" />
        </div>

        <input
          type="text"
          value={query}
          onChange={handleInputChange}
          onFocus={() => {
            setIsOpen(true);
            if (query.trim()) performSearch(query);
            else loadSearchModule();
          }}
          onKeyDown={handleKeyDown}
          placeholder="Search 251 tools (compress pdf, 50kb photo, cgpa, gst, tamil)..."
          className="w-full pl-10 pr-20 py-3 rounded-xl bg-zinc-900/90 border border-zinc-700/80 text-white placeholder-zinc-500 text-sm focus:outline-none focus:ring-2 focus:ring-sky-500/30 focus:border-sky-500/60 transition-colors"
        />

        <div className="absolute right-1.5 top-1/2 -translate-y-1/2 flex items-center gap-1">
          {query && (
            <button
              type="button"
              onClick={() => {
                setQuery("");
                setResults([]);
                setIsOpen(false);
              }}
              className="p-1.5 rounded-lg text-zinc-400 hover:text-white hover:bg-zinc-800 transition-colors cursor-pointer"
              aria-label="Clear search"
            >
              <X className="w-3.5 h-3.5" />
            </button>
          )}

          <button
            type="button"
            onClick={() => {
              if (results.length > 0) {
                window.location.href = `/${results[0].slug}`;
              } else if (query.trim()) {
                window.location.href = `#all-tools`;
              } else {
                setIsOpen(true);
                loadSearchModule();
              }
            }}
            aria-label="Submit search"
            className="flex h-8 w-8 items-center justify-center rounded-lg bg-zinc-100 text-zinc-950 transition hover:bg-white cursor-pointer"
          >
            <ArrowRight className="h-4 w-4" />
          </button>
        </div>
      </div>

      {/* Autocomplete Dropdown */}
      {isOpen && query.trim().length > 0 && (
        <div className="absolute top-full left-0 right-0 mt-2 p-2 rounded-2xl bg-slate-900/95 border border-slate-700/80 shadow-2xl backdrop-blur-2xl divide-y divide-slate-800/80 max-h-[380px] overflow-y-auto">
          {results.length > 0 ? (
            <>
              <div className="px-3 py-1.5 text-[11px] font-semibold uppercase tracking-wider text-slate-400 flex items-center justify-between">
                <span>Matching Tools ({results.length})</span>
                <span className="text-cyan-400">251 Total Active</span>
              </div>
              <div className="py-1 space-y-1">
                {results.map((tool) => (
                  <Link
                    key={tool.slug}
                    href={`/${tool.slug}`}
                    onClick={() => setIsOpen(false)}
                    className="flex items-center justify-between p-2.5 rounded-xl hover:bg-slate-800/90 transition-colors group"
                  >
                    <div className="flex items-center gap-3">
                      <div className="w-8 h-8 rounded-lg bg-cyan-500/10 border border-cyan-500/20 text-cyan-400 flex items-center justify-center text-sm font-bold shrink-0">
                        {tool.name.charAt(0)}
                      </div>
                      <div>
                        <h4 className="text-xs font-semibold text-white group-hover:text-cyan-300 transition-colors">
                          {tool.name}
                        </h4>
                        <p className="text-[10px] text-slate-400 line-clamp-1">
                          {tool.shortDescription}
                        </p>
                      </div>
                    </div>
                    <div className="flex items-center gap-2">
                      <span className="text-[10px] px-2 py-0.5 rounded-md bg-slate-800 text-slate-300 font-medium">
                        {tool.category}
                      </span>
                      <ArrowRight className="w-3.5 h-3.5 text-slate-500 group-hover:text-cyan-400 transition-colors" />
                    </div>
                  </Link>
                ))}
              </div>
              <div className="pt-2 px-3 pb-1 text-center">
                <Link
                  href="#all-tools"
                  onClick={() => setIsOpen(false)}
                  className="text-xs font-semibold text-cyan-400 hover:text-cyan-300 transition-colors inline-flex items-center gap-1"
                >
                  <span>View all tools matching in directory</span>
                  <ArrowRight className="w-3 h-3" />
                </Link>
              </div>
            </>
          ) : (
            <div className="p-6 text-center text-xs text-slate-400 space-y-2">
              <p>No direct matches found for &quot;{query}&quot;</p>
              <Link
                href="#all-tools"
                onClick={() => setIsOpen(false)}
                className="text-cyan-400 hover:underline font-semibold"
              >
                Browse all 251 tools by category →
              </Link>
            </div>
          )}
        </div>
      )}

      {/* Popular High-Search Shortcuts */}
      <div className="mt-3 flex flex-wrap items-center gap-1.5 text-xs text-zinc-500">
        <span className="text-[11px] font-medium text-zinc-500 mr-0.5">Trending:</span>
        {["Compress Image", "DPI", "Compress PDF", "CGPA", "GST", "Signature", "Tamil", "JSON"].map((cat) => (
          <button
            key={cat}
            type="button"
            onClick={() => handleQuickCategory(cat)}
            className="px-2.5 py-1 rounded-md bg-zinc-900 border border-zinc-800 hover:border-zinc-600 hover:text-zinc-100 text-[11px] font-medium text-zinc-400 transition-colors cursor-pointer"
          >
            {cat}
          </button>
        ))}
      </div>
    </div>
  );
}
