import type { Metadata } from "next";
import Image from "next/image";
import { notFound } from "next/navigation";
import CodeBlock from "@/components/ide/CodeBlock";
import { getProject, projects, type ArchitectureBox } from "@/data/projects";
import { renderMarkdown } from "@/lib/markdown";

export const dynamicParams = false;

export function generateStaticParams() {
  return projects.map((p) => ({ slug: p.slug }));
}

type Params = { params: Promise<{ slug: string }> };

export async function generateMetadata({ params }: Params): Promise<Metadata> {
  const project = getProject((await params).slug);
  return project ? { title: project.title, description: project.summary } : {};
}

const toneClass: Record<ArchitectureBox["tone"], string> = {
  sky: "border-sky text-sky",
  violet: "border-violet text-violet",
  peach: "border-peach text-peach",
  lime: "border-lime text-lime",
};

export default async function ProjectPage({ params }: Params) {
  const project = getProject((await params).slug);
  if (!project) notFound();

  return (
    <div className="flex flex-col gap-10">
      {project.draft && (
        <span className="self-start rounded bg-peach px-2 py-0.5 text-[11px] text-ink">DRAFT: only visible in dev</span>
      )}

      <div className="flex flex-wrap items-start gap-10">
        <CodeBlock code={project.code} className="flex-[1_1_520px]" />

        {project.image ? (
          <figure className="flex flex-[1_1_380px] flex-col gap-3">
            <Image
              src={project.image.src}
              alt={project.image.alt}
              width={project.image.width}
              height={project.image.height}
              priority
              className={`h-auto w-full rounded-[10px] border border-line ${project.image.light ? "bg-white" : ""}`}
            />
            {project.links.length > 0 && (
              <figcaption className="flex flex-wrap gap-4 text-[13px]">
                {project.links.map((l) => (
                  <a key={l.href} href={l.href} target="_blank" rel="noopener noreferrer">
                    {l.label} ↗
                  </a>
                ))}
              </figcaption>
            )}
          </figure>
        ) : (
          <div className="flex h-[440px] w-[220px] items-center justify-center rounded-[36px] border-2 border-line-strong p-5 text-center text-xs text-comment">
            [screenshot]
          </div>
        )}
      </div>

      {project.architecture && (
        <div className="flex flex-wrap items-center gap-3 text-[13px]" aria-label="Architecture">
          {project.architecture.map((box, i) => (
            <div key={box.label} className="contents">
              {i > 0 && <span aria-hidden="true" className="text-muted">⇄</span>}
              <div className={`flex-[1_1_180px] rounded-[10px] border px-4 py-3.5 ${toneClass[box.tone]}`}>
                <div className="text-[11px] uppercase text-muted">{box.kind}</div>
                {box.label}
              </div>
            </div>
          ))}
        </div>
      )}

      <div className="flex flex-wrap items-start gap-12 border-t border-line pt-8">
        <div className="flex max-w-[760px] flex-[1_1_520px] flex-col gap-4">
          <h1 className="font-display text-4xl font-bold tracking-tight">{project.title}</h1>
          <p className="font-sans text-lg leading-relaxed text-soft">{project.summary}</p>
          {project.about && <div className="prose-note" dangerouslySetInnerHTML={{ __html: renderMarkdown(project.about) }} />}
        </div>
        <aside className="flex flex-[0_1_240px] flex-wrap gap-2 self-start">
          {project.tech.map((t) => (
            <span key={t} className="rounded-md border border-line-strong px-2.5 py-1 text-xs text-soft">
              {t}
            </span>
          ))}
        </aside>
      </div>
    </div>
  );
}
