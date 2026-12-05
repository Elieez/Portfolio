import Link from "next/link";

const areas = [
  { label: "BACKEND", tone: "text-sky", text: "C#, .NET, REST APIs, PostgreSQL" },
  { label: "WEB", tone: "text-violet", text: "Next.js, Vite, TypeScript" },
  { label: "MOBILE", tone: "text-peach", text: "Flutter" },
  { label: "SHIP", tone: "text-lime", text: "Docker, Azure, GitHub Actions" },
];

export default function Readme() {
  return (
    <div className="flex max-w-[900px] flex-col gap-6">
      <h1 className="font-display text-6xl leading-[0.95] font-bold tracking-tight md:text-[88px]">
        Elie Bou Absi<span className="text-lime">_</span>
      </h1>
      <p className="font-display text-2xl leading-tight md:text-3xl">
        Full-stack developer. I build systems end to end — <span className="text-sky">mostly in .NET</span>, plus the{" "}
        <span className="text-peach">web and mobile apps</span> on top.
      </p>
      <p className="max-w-[660px] font-sans text-[17px] leading-[1.7] text-soft">
        Based in Gothenburg. When I start a new system I reach for C# and .NET; when it needs a face, I build that too:
        Next.js on the web, Vite back offices, and Flutter on mobile. This site is my working notebook: projects I can show,
        and write-ups of work I can only partly talk about.
      </p>
      <div className="mt-1 flex flex-wrap gap-3">
        <Link href="/notes" className="rounded-lg bg-lime px-5 py-3.5 font-bold text-ink hover:bg-lime-hover hover:text-ink">
          open notes/ →
        </Link>
        <Link href="/projects/aktiekoll" className="rounded-lg border border-line-strong px-5 py-3.5 text-fg hover:border-lime hover:text-fg">
          projects/AktieKoll.cs
        </Link>
        <Link href="/stack" className="rounded-lg border border-line-strong px-5 py-3.5 text-fg hover:border-lime hover:text-fg">
          stack.yml
        </Link>
      </div>
      <div className="mt-4 grid grid-cols-1 gap-3 sm:grid-cols-2 xl:grid-cols-4">
        {areas.map((a) => (
          <div key={a.label} className="rounded-[10px] border border-line p-4">
            <div className={`text-xs ${a.tone}`}>{a.label}</div>
            <div className="mt-1.5 font-sans">{a.text}</div>
          </div>
        ))}
      </div>
    </div>
  );
}
