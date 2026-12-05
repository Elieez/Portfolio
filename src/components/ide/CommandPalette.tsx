"use client";

import { useRouter } from "next/navigation";
import { useState } from "react";
import type { SiteFile } from "@/lib/files";

export default function CommandPalette({ files, onClose }: { files: SiteFile[]; onClose: () => void }) {
  const router = useRouter();
  const [query, setQuery] = useState("");
  const [active, setActive] = useState(0);

  const q = query.trim().toLowerCase();
  const results = q ? files.filter((f) => f.path.toLowerCase().includes(q)) : files;
  const selected = Math.min(active, Math.max(results.length - 1, 0));

  function open(file: SiteFile | undefined) {
    if (!file) return;
    onClose();
    router.push(file.href);
  }

  function onKeyDown(e: React.KeyboardEvent) {
    if (e.key === "ArrowDown") {
      e.preventDefault();
      setActive((selected + 1) % Math.max(results.length, 1));
    } else if (e.key === "ArrowUp") {
      e.preventDefault();
      setActive((selected - 1 + results.length) % Math.max(results.length, 1));
    } else if (e.key === "Enter") {
      e.preventDefault();
      open(results[selected]);
    } else if (e.key === "Escape") {
      onClose();
    }
  }

  return (
    <div className="fixed inset-0 z-50 flex items-start justify-center bg-black/60 px-4 pt-[15vh]" onMouseDown={onClose}>
      <div
        role="dialog"
        aria-modal="true"
        aria-label="Go to file"
        className="w-full max-w-xl overflow-hidden rounded-xl border border-line-strong bg-panel shadow-2xl"
        onMouseDown={(e) => e.stopPropagation()}
      >
        <input
          autoFocus
          value={query}
          onChange={(e) => {
            setQuery(e.target.value);
            setActive(0);
          }}
          onKeyDown={onKeyDown}
          placeholder="Go to file…"
          aria-label="Search files"
          className="w-full border-b border-line bg-transparent px-4 py-3.5 text-fg outline-none placeholder:text-muted"
        />
        <ul className="max-h-80 overflow-y-auto py-1">
          {results.map((f, i) => (
            <li key={f.href}>
              <button
                type="button"
                onClick={() => open(f)}
                onMouseEnter={() => setActive(i)}
                className={`flex w-full items-center gap-3 px-4 py-2 text-left ${i === selected ? "bg-hover text-fg" : "text-soft"}`}
              >
                <span className={`w-6 text-[11px] font-bold ${f.iconClass}`}>{f.icon}</span>
                <span className="flex-1 truncate">{f.path}</span>
                {f.draft && <span className="text-[11px] text-peach">draft</span>}
              </button>
            </li>
          ))}
          {results.length === 0 && <li className="px-4 py-3 text-muted">No matching files</li>}
        </ul>
      </div>
    </div>
  );
}
