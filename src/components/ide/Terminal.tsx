import Link from "next/link";
import { getNotes } from "@/lib/notes";

/** The terminal panel lists the latest notes, newest first. */
export default function Terminal() {
  const latest = getNotes().slice(0, 3);
  return (
    <section aria-label="Terminal" className="border-t border-line bg-deep px-6 py-3.5 text-[13px] leading-[1.8]">
      <div className="mb-1.5 flex gap-5 text-[11px] tracking-widest text-muted">
        <span className="border-b border-lime text-fg">TERMINAL</span>
        <span>PROBLEMS 0</span>
      </div>
      <div>
        <span className="text-lime">elie@gbg</span>
        <span className="text-muted">:~/portfolio$</span> ls -t notes/ | head -3
      </div>
      {latest.length === 0 && <div className="text-soft">(empty: first note coming soon)</div>}
      {latest.map((n) => (
        <div key={n.slug} className="truncate text-soft">
          <span className="text-peach">{n.date || "    "}</span>{" "}
          <Link href={`/notes/${encodeURIComponent(n.slug)}`} className="text-soft hover:text-lime">
            {n.file}
          </Link>
        </div>
      ))}
      <div>
        <span className="text-lime">elie@gbg</span>
        <span className="text-muted">:~/portfolio$</span>
        <span className="animate-pulse text-lime"> ▌</span>
      </div>
    </section>
  );
}
