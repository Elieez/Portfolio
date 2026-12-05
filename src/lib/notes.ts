import fs from "node:fs";
import path from "node:path";
import { showDrafts } from "./env";
import { renderInline, renderMarkdown } from "./markdown";

const NOTES_DIR = path.join(process.cwd(), "content", "notes");

/** Note file names double as URL slugs, so only allow URL-safe ones. */
const NOTE_FILE = /^[a-z0-9][a-z0-9-]*\.md$/;

export type Disclosure = "public" | "partial";

export interface Note {
  slug: string;
  file: string;
  title: string;
  date: string;
  tags: string[];
  disclosure: Disclosure;
  /** Rendered inline HTML; may contain redaction bars. */
  projectHtml?: string;
  summary?: string;
  draft: boolean;
  body: string;
}

function parseFrontmatter(raw: string): { data: Record<string, string>; body: string } {
  const match = /^---\r?\n([\s\S]*?)\r?\n---\r?\n?/.exec(raw);
  if (!match) return { data: {}, body: raw };
  const data: Record<string, string> = {};
  for (const line of match[1].split(/\r?\n/)) {
    const kv = /^([A-Za-z_]+):\s*(.*)$/.exec(line.trim());
    if (kv) data[kv[1]] = kv[2].replace(/^["']|["']$/g, "");
  }
  return { data, body: raw.slice(match[0].length) };
}

function readNote(file: string): Note {
  const raw = fs.readFileSync(path.join(NOTES_DIR, file), "utf8");
  const { data, body } = parseFrontmatter(raw);
  const slug = file.replace(/\.md$/, "");
  return {
    slug,
    file,
    title: data.title ?? slug,
    date: data.date ?? "",
    tags: (data.tags ?? "").split(",").map((t) => t.trim()).filter(Boolean),
    disclosure: data.disclosure === "public" ? "public" : "partial",
    projectHtml: data.project ? renderInline(data.project) : undefined,
    summary: data.summary,
    draft: data.draft === "true",
    // Raw HTML, including <!-- comments -->, is dropped by the Markdown renderer.
    body,
  };
}

/** All visible notes, newest first. Files starting with `_` are templates. */
export function getNotes(): Note[] {
  if (!fs.existsSync(NOTES_DIR)) return [];
  return fs
    .readdirSync(NOTES_DIR)
    .filter((f) => {
      if (f.startsWith("_") || !f.endsWith(".md")) return false;
      if (NOTE_FILE.test(f)) return true;
      console.warn(`notes: skipping "${f}": use lowercase letters, digits and dashes, e.g. 002-my-topic.md`);
      return false;
    })
    .map(readNote)
    .filter((n) => showDrafts || !n.draft)
    .sort((a, b) => b.slug.localeCompare(a.slug));
}

export function getNote(slug: string): Note | undefined {
  return getNotes().find((n) => n.slug === slug);
}

export interface RenderedNote {
  html: string;
  reviewHtml?: string;
  outline: string[];
}

/** Splits off the `## Self-review` section so it can be styled as a comment thread. */
export function renderNote(note: Note): RenderedNote {
  const [main, review] = note.body.split(/^##\s+Self-review\s*$/m);
  const outline = [...note.body.matchAll(/^##\s+(.+)$/gm)].map((m) => m[1].trim());
  return {
    html: renderMarkdown(main),
    reviewHtml: review !== undefined ? renderMarkdown(`## Self-review\n${review}`) : undefined,
    outline,
  };
}
