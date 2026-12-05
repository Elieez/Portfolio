import type { Metadata } from "next";
import Link from "next/link";
import { getNotes } from "@/lib/notes";

export const metadata: Metadata = {
  title: "notes/",
  description: "Engineering write-ups by Elie Bou Absi: decisions, trade-offs and self-reviews, mostly from work.",
};

export default function NotesIndex() {
  const notes = getNotes();
  return (
    <div className="flex max-w-[900px] flex-col gap-5">
      <h1 className="font-display text-5xl font-bold tracking-tight">notes/</h1>
      <p className="max-w-[640px] font-sans leading-[1.7] text-soft">
        Engineering write-ups, mostly from work. Client names and internals are redacted{" "}
        <span className="redact" aria-label="redacted">██████</span>; the decisions, trade-offs and lessons aren&apos;t. Each
        note ends with a self-review where I argue with my past self.
      </p>
      <div className="flex flex-col border-t border-line">
        {notes.length === 0 && <p className="py-6 text-muted">No notes published yet. The first one is on its way.</p>}
        {notes.map((n) => (
          <Link
            key={n.slug}
            href={`/notes/${encodeURIComponent(n.slug)}`}
            className="flex flex-wrap items-baseline gap-x-4 gap-y-1 border-b border-line px-1 py-5 text-fg hover:bg-panel hover:text-fg"
          >
            <span className="w-[70px] text-comment">{n.date}</span>
            <span className="flex-[1_1_360px] font-sans text-lg font-semibold">{n.title}</span>
            <span className="text-xs text-muted">{n.tags.join(" · ")}</span>
            <span
              className={`rounded border px-2 py-0.5 text-[11px] ${n.disclosure === "public" ? "border-sky text-sky" : "border-peach text-peach"}`}
            >
              {n.disclosure}
            </span>
            {n.draft && <span className="text-[11px] text-peach">draft</span>}
          </Link>
        ))}
      </div>
    </div>
  );
}
