import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { getNote, getNotes, renderNote } from "@/lib/notes";

export const dynamicParams = false;

export function generateStaticParams() {
  const notes = getNotes().map((n) => ({ slug: n.slug }));
  // A static export needs at least one route; with no published notes yet this
  // placeholder simply renders the 404 page.
  return notes.length > 0 ? notes : [{ slug: "_empty" }];
}

type Params = { params: Promise<{ slug: string }> };

export async function generateMetadata({ params }: Params): Promise<Metadata> {
  const note = getNote((await params).slug);
  return note ? { title: note.title, description: note.summary ?? `Engineering note: ${note.title}` } : {};
}

export default async function NotePage({ params }: Params) {
  const note = getNote((await params).slug);
  if (!note) notFound();
  const { html, reviewHtml, outline } = renderNote(note);

  return (
    <div className="flex flex-wrap items-start gap-12">
      <article className="flex max-w-[760px] min-w-0 flex-[1_1_560px] flex-col gap-6">
        {note.draft && <span className="self-start rounded bg-peach px-2 py-0.5 text-[11px] text-ink">DRAFT: only visible in dev</span>}
        <pre className="rounded-lg border border-line bg-panel px-4 py-3.5 text-[13px] leading-[1.8] text-comment">
          {"---\n"}date: {note.date}
          {note.projectHtml && (
            <>
              {"\n"}project: <span dangerouslySetInnerHTML={{ __html: note.projectHtml }} />
            </>
          )}
          {"\n"}tags: {note.tags.join(" · ")}
          {"\n"}disclosure: {note.disclosure}
          {"\n---"}
        </pre>
        <h1 className="font-display text-4xl leading-tight font-bold tracking-tight text-fg">{note.title}</h1>
        <div className="prose-note" dangerouslySetInnerHTML={{ __html: html }} />
        {reviewHtml && <section className="prose-note self-review" dangerouslySetInnerHTML={{ __html: reviewHtml }} />}
      </article>

      {outline.length > 0 && (
        <aside className="sticky top-6 flex flex-[0_1_220px] flex-col gap-2.5 border-l border-line pl-5 text-xs text-muted">
          <span className="text-[11px] tracking-[0.12em]">OUTLINE</span>
          {outline.map((h) => (
            <span key={h} className={h.toLowerCase() === "self-review" ? "text-lime" : ""}>
              {h}
            </span>
          ))}
          <Link href="/notes" className="mt-4">
            ← all notes
          </Link>
        </aside>
      )}
    </div>
  );
}
