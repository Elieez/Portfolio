import { projects } from "@/data/projects";
import { getNotes } from "./notes";

/** One "file" in the IDE: a route on the site. Shared with client components. */
export interface SiteFile {
  href: string;
  label: string;
  /** Path shown in the breadcrumb and status bar. */
  path: string;
  icon: string;
  iconClass: string;
  draft?: boolean;
}

export type TreeEntry =
  | { kind: "folder"; label: string; depth: number }
  | { kind: "file"; file: SiteFile; depth: number };

const md = { icon: "M↓", iconClass: "text-sky" };
const noteIcon = { icon: "M↓", iconClass: "text-lime" };
const cs = { icon: "C#", iconClass: "text-violet" };

export function getSiteTree(): { tree: TreeEntry[]; files: SiteFile[] } {
  const readme: SiteFile = { href: "/", label: "README.md", path: "README.md", ...md };
  const stack: SiteFile = { href: "/stack", label: "stack.yml", path: "stack.yml", icon: "Y", iconClass: "text-peach" };
  const contact: SiteFile = { href: "/contact", label: "contact.json", path: "contact.json", icon: "{}", iconClass: "text-peach" };
  const notesIndex: SiteFile = { href: "/notes", label: "index.md", path: "notes/index.md", ...noteIcon };

  const projectFiles: SiteFile[] = projects.map((p) => ({
    href: `/projects/${p.slug}`,
    label: p.file,
    path: `projects/${p.file}`,
    draft: p.draft,
    ...cs,
  }));

  const noteFiles: SiteFile[] = getNotes().map((n) => ({
    href: `/notes/${encodeURIComponent(n.slug)}`,
    label: n.file,
    path: `notes/${n.file}`,
    draft: n.draft,
    ...noteIcon,
  }));

  const tree: TreeEntry[] = [
    { kind: "folder", label: "portfolio", depth: 0 },
    { kind: "file", file: readme, depth: 1 },
    { kind: "file", file: stack, depth: 1 },
    { kind: "folder", label: "projects/", depth: 1 },
    ...projectFiles.map((file) => ({ kind: "file" as const, file, depth: 2 })),
    { kind: "folder", label: "notes/", depth: 1 },
    { kind: "file", file: notesIndex, depth: 2 },
    ...noteFiles.map((file) => ({ kind: "file" as const, file, depth: 2 })),
    { kind: "file", file: contact, depth: 1 },
  ];

  return { tree, files: [readme, stack, ...projectFiles, notesIndex, ...noteFiles, contact] };
}
