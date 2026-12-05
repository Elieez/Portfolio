import { highlightCSharp } from "@/lib/highlight";

/** Read-only editor pane: line numbers plus build-time syntax highlighting. */
export default function CodeBlock({ code, className = "" }: { code: string; className?: string }) {
  const lines = code.split("\n").length;
  return (
    <div className={`flex min-w-0 gap-5 ${className}`}>
      <pre aria-hidden="true" className="select-none text-right leading-[1.75] text-gutter">
        {Array.from({ length: lines }, (_, i) => i + 1).join("\n")}
      </pre>
      <pre className="min-w-0 overflow-x-auto leading-[1.75]">
        <code dangerouslySetInnerHTML={{ __html: highlightCSharp(code) }} />
      </pre>
    </div>
  );
}
