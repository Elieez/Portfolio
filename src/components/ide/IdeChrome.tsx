"use client";

import Link from "next/link";
import { usePathname, useRouter } from "next/navigation";
import { useEffect, useState, type ReactNode } from "react";
import type { SiteFile, TreeEntry } from "@/lib/files";
import CommandPalette from "./CommandPalette";
import { useOpenTabs, writeOpenTabs } from "./useOpenTabs";

interface Props {
  tree: TreeEntry[];
  files: SiteFile[];
  building?: SiteFile;
  terminal: ReactNode;
  children: ReactNode;
}

function normalize(path: string): string {
  return path.length > 1 ? path.replace(/\/$/, "") : path;
}

export default function IdeChrome({ tree, files, building, terminal, children }: Props) {
  const pathname = normalize(usePathname() ?? "/");
  const router = useRouter();
  const [navOpen, setNavOpen] = useState(false);
  const [paletteOpen, setPaletteOpen] = useState(false);

  const current = files.find((f) => f.href === pathname);
  const stored = useOpenTabs();
  const known = stored.filter((href) => files.some((f) => f.href === href));
  const tabs = current && !known.includes(current.href) ? [...known, current.href] : known;

  // Remember every file the visitor opens, like an editor's open tabs.
  useEffect(() => {
    if (current && !stored.includes(current.href)) writeOpenTabs([...stored, current.href]);
  }, [current, stored]);

  // Ctrl/Cmd+K opens the file switcher.
  useEffect(() => {
    function onKey(e: KeyboardEvent) {
      if ((e.ctrlKey || e.metaKey) && e.key.toLowerCase() === "k") {
        e.preventDefault();
        setPaletteOpen((open) => !open);
      }
    }
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, []);

  function closeTab(href: string) {
    const remaining = tabs.filter((t) => t !== href);
    writeOpenTabs(remaining);
    if (href === pathname) router.push(remaining.at(-1) ?? "/");
  }

  return (
    <div className="flex min-h-screen flex-col">
      {/* Title bar */}
      <header className="flex min-h-11 flex-wrap items-center gap-x-4 gap-y-1 border-b border-line bg-panel px-4 py-2">
        <button
          type="button"
          className="text-muted md:hidden"
          aria-label={navOpen ? "Close file explorer" : "Open file explorer"}
          aria-expanded={navOpen}
          onClick={() => setNavOpen((o) => !o)}
        >
          {navOpen ? "✕" : "☰"}
        </button>
        <Link href="/" className="font-display text-base font-bold text-lime">
          eb/
        </Link>
        <span className="hidden text-muted sm:inline">elieez.dev — portfolio</span>
        <div className="flex-1" />
        <button
          type="button"
          onClick={() => setPaletteOpen(true)}
          className="rounded-md border border-line px-2.5 py-1 text-xs text-muted hover:text-fg"
        >
          <span className="hidden sm:inline">Ctrl K&nbsp;&nbsp;</span>Go to file
        </button>
        <a href="https://github.com/Elieez" target="_blank" rel="noopener noreferrer" className="hidden text-[13px] text-fg hover:text-lime sm:inline">
          GitHub ↗
        </a>
        <a
          href="https://www.linkedin.com/in/elie-bou-absi-5b722123a/"
          target="_blank"
          rel="noopener noreferrer"
          className="hidden text-[13px] text-fg hover:text-lime sm:inline"
        >
          LinkedIn ↗
        </a>
      </header>

      <div className="relative flex flex-1">
        {/* Explorer */}
        <nav
          aria-label="Files"
          className={`${navOpen ? "flex" : "hidden"} absolute inset-y-0 left-0 z-40 w-72 flex-col gap-px border-r border-line bg-panel px-2 py-4 shadow-2xl md:static md:flex md:w-64 md:shadow-none lg:w-72`}
        >
          <div className="px-2 pb-2.5 text-[11px] tracking-[0.12em] text-muted">EXPLORER</div>
          {tree.map((entry, i) =>
            entry.kind === "folder" ? (
              <div key={i} className="py-1 text-muted" style={{ paddingLeft: 8 + entry.depth * 14 }}>
                ▾ {entry.label}
              </div>
            ) : (
              <Link
                key={entry.file.href}
                href={entry.file.href}
                onClick={() => setNavOpen(false)}
                aria-current={entry.file.href === pathname ? "page" : undefined}
                className={`flex items-center truncate rounded-md py-1.5 pr-2 ${
                  entry.file.href === pathname ? "bg-hover text-fg" : "text-soft hover:bg-hover/60 hover:text-fg"
                }`}
                style={{ paddingLeft: entry.depth * 18 }}
              >
                <span className={`inline-block w-7 shrink-0 text-[11px] font-bold ${entry.file.iconClass}`}>{entry.file.icon}</span>
                <span className="truncate">{entry.file.label}</span>
                {entry.file.draft && <span className="ml-auto pl-2 text-[10px] text-peach">draft</span>}
              </Link>
            ),
          )}
          <div className="flex-1" />
          <div className="mt-4 flex flex-col gap-1.5 border-t border-line px-2 pt-3 text-xs">
            <span className="text-muted">ROLE</span>
            <span className="text-lime">● full-stack developer</span>
            <span className="text-muted">.NET first · web · mobile</span>
            {building && (
              <Link href={building.href} onClick={() => setNavOpen(false)} className="text-peach hover:text-fg">
                ▸ now building: {building.label.replace(/\.cs$/, "")}
              </Link>
            )}
          </div>
        </nav>

        {/* Editor */}
        <main className="flex min-w-0 flex-1 flex-col">
          <div className="flex overflow-x-auto border-b border-line bg-panel" aria-label="Open files">
            {tabs.map((href) => {
              const file = files.find((f) => f.href === href);
              if (!file) return null;
              const active = href === pathname;
              return (
                <div
                  key={href}
                  className={`group flex shrink-0 items-center border-r border-line ${
                    active ? "bg-ink text-fg shadow-[inset_0_2px_0_var(--color-lime)]" : "text-muted"
                  }`}
                >
                  <Link href={href} aria-current={active ? "page" : undefined} className="py-3 pl-5 pr-2 text-inherit hover:text-fg">
                    {file.label}
                  </Link>
                  <button
                    type="button"
                    aria-label={`Close ${file.label}`}
                    onClick={() => closeTab(href)}
                    className={`mr-2 rounded px-1 text-muted hover:bg-hover hover:text-fg ${active ? "" : "opacity-0 group-hover:opacity-100 focus:opacity-100"}`}
                  >
                    ×
                  </button>
                </div>
              );
            })}
            {!current && <div className="bg-ink px-5 py-3 text-fg shadow-[inset_0_2px_0_var(--color-peach)]">404</div>}
          </div>
          <div className="border-b border-[#1a1c22] px-6 py-2 text-xs text-comment md:px-12">
            portfolio › {current?.path ?? pathname.slice(1)}
          </div>
          <div className="flex-1 px-6 py-9 md:px-12">{children}</div>
          {terminal}
        </main>
      </div>

      {/* Status bar */}
      <footer className="flex min-h-7 flex-wrap items-center gap-x-5 bg-lime px-4 text-xs font-medium text-ink">
        <span>⎇ main</span>
        <span>.NET · web · mobile</span>
        <span className="hidden sm:inline">Gothenburg, SE</span>
        <div className="flex-1" />
        <span>{current?.path ?? "404"}</span>
        <span className="hidden sm:inline">UTF-8</span>
      </footer>

      {paletteOpen && <CommandPalette files={files} onClose={() => setPaletteOpen(false)} />}
    </div>
  );
}
