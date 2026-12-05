import type { Metadata } from "next";

export const metadata: Metadata = { title: "stack.yml", description: "The tools Elie reaches for: .NET first, then web and Flutter." };

const groups: { key: string; items: string[] }[] = [
  { key: "backend", items: ["C#, .NET, REST APIs", "PostgreSQL"] },
  { key: "web", items: ["Next.js, Vite, TypeScript"] },
  { key: "mobile", items: ["Flutter (Dart)"] },
  { key: "ship", items: ["Docker, Azure, Vercel, GitHub Actions"] },
  { key: "test", items: ["xUnit, Moq, FluentAssertions"] },
];

export default function Stack() {
  return (
    <pre className="text-base leading-[1.9]">
      <span className="text-comment"># What I reach for, in order</span>
      {"\n"}
      <span className="text-sky">default</span>: <span className="text-lime">.NET</span>
      {"          "}
      <span className="text-comment"># new systems start here</span>
      {groups.map((g) => (
        <span key={g.key}>
          {"\n"}
          <span className="text-sky">{g.key}</span>:
          {g.items.map((item) => `\n  - ${item}`).join("")}
        </span>
      ))}
    </pre>
  );
}
