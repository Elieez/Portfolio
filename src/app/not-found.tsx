import Link from "next/link";

export default function NotFound() {
  return (
    <div className="flex max-w-[720px] flex-col gap-5">
      <h1 className="font-display text-5xl font-bold tracking-tight">
        404<span className="text-peach">_</span>
      </h1>
      <pre className="rounded-lg border border-line bg-panel px-4 py-3.5 text-[13px] leading-[1.8] text-soft">
        <span className="text-peach">error</span> ENOENT: no such file or directory{"\n"}
        <span className="text-comment">  at portfolio/ (the page you asked for doesn&apos;t exist)</span>
      </pre>
      <p className="font-sans text-soft">
        Try <Link href="/">README.md</Link>, browse <Link href="/notes">notes/</Link>, or press Ctrl K to jump to a file.
      </p>
    </div>
  );
}
