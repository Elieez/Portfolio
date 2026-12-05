import { showDrafts } from "@/lib/env";

export interface ProjectLink {
  label: string;
  href: string;
}

export interface ArchitectureBox {
  kind: string;
  label: string;
  tone: "sky" | "violet" | "peach" | "lime";
}

export interface Project {
  slug: string;
  /** Name shown in the explorer and tab bar. */
  file: string;
  title: string;
  summary: string;
  /** C#-flavoured snippet shown in the editor pane. */
  code: string;
  /** Longer write-up, in Markdown. `||text||` is redacted. */
  about?: string;
  image?: { src: string; width: number; height: number; alt: string; light?: boolean };
  /** Shown when there is no image yet, e.g. for an app still in progress. */
  architecture?: ArchitectureBox[];
  links: ProjectLink[];
  tech: string[];
  status?: "building" | "shipped";
  /** Hidden from production builds until it's ready. */
  draft?: boolean;
}

const allProjects: Project[] = [
  {
    slug: "aktiekoll",
    file: "AktieKoll.cs",
    title: "AktieKoll",
    summary:
      "Full-stack system for tracking Swedish insider trades — a .NET 10 API with automated data pipelines, email and Discord alerts, and a Next.js frontend.",
    code: `/// Full-stack system for tracking Swedish insider trades,
/// sourced from Finansinspektionen.
public sealed class AktieKoll : IProject
{
    public Stack Backend  => [".NET 10", "PostgreSQL", "Docker"];
    public Stack Frontend => ["Next.js", "TypeScript"];
    public Cron  Pipeline => Cron.Every(6.Hours());
    public Alert Notify   => Alert.Email | Alert.Discord;
    public Auth  Auth     => Auth.Jwt | Auth.Google;
    public Uri   Live     => new("https://www.aktiekoll.com");
}`,
    about: `AktieKoll tracks Swedish insider trades, sourced directly from Finansinspektionen.

Every 6 hours a GitHub Actions pipeline fetches the latest trade data, matches each transaction to a stock ticker via a PostgreSQL company table, and saves any new records. Users who follow those companies are then notified automatically.

Alerts go out as HTML email or Discord webhooks. Each user can follow up to 3 companies and toggle each channel independently.

## Backend

- Clean Architecture, split into the API, a trade-fetching cron job, a monthly company-sync job and a test suite (xUnit, Moq, FluentAssertions).
- Auth with JWT access tokens, HTTP-only refresh cookies, Google OAuth, email verification, password reset, account lockout and GDPR-compliant account deletion.

## Frontend

- Next.js with a paginated trade feed, company pages with 1-year price charts and buy/sell markers, donut charts and debounced search.
- Full auth flows and dark/light mode.`,
    image: { src: "/images/Ak_preview.PNG", width: 1674, height: 1007, alt: "AktieKoll trade feed" },
    links: [
      { label: "live site", href: "https://www.aktiekoll.com" },
      { label: "backend", href: "https://github.com/Elieez/AktieKoll" },
      { label: "frontend", href: "https://github.com/Elieez/aktiekollwebb" },
    ],
    tech: ["C#", ".NET 10", "PostgreSQL", "Next.js", "TypeScript", "Docker", "Azure", "Vercel", "GitHub Actions", "xUnit"],
    status: "shipped",
  },
  {
    slug: "azdoi",
    file: "AZDOI.cs",
    title: "AZDOI",
    summary:
      ".NET tool that documents Azure DevOps organizations: it inventories projects and repositories and generates Markdown for a static site.",
    code: `// Built at WCOM. Inventories an Azure DevOps org
// and generates Markdown for a static docs site.
var org   = await AzureDevOps.ConnectAsync(pat ?? entraId);
var repos = await org.Projects
    .SelectMany(p => p.Repositories)
    .Include("branches", "tags", "README");

await Markdown.WriteSiteAsync(repos, "./docs");`,
    about: `AZDOI is a .NET tool developed at WCOM that streamlines documenting Azure DevOps organizations.

It connects to the Azure DevOps REST API with a personal access token or Azure Entra ID, inventories projects and repositories (branches, tags and README content) and organizes everything into Markdown files that feed a static website.

Future updates may cover work items, pipelines and release definitions.`,
    image: { src: "/images/azdoi.webp", width: 1200, height: 800, alt: "AZDOI", light: true },
    links: [
      { label: "github", href: "https://github.com/WCOMAB/AZDOI" },
      { label: "nuget", href: "https://www.nuget.org/packages/AZDOI" },
    ],
    tech: ["C#", ".NET", "Azure DevOps", "NuGet"],
    status: "shipped",
  },
  {
    // TODO: give the app its real name, a one-line summary and a screenshot, then remove `draft`.
    slug: "app",
    file: "[App].cs",
    title: "[App]",
    summary: "[One line on what the app does]",
    code: `/// [One line on what the app does]
/// Status: in progress. Follow along in notes/
public sealed class App : IProject
{
    public Stack  Backend    => [".NET"];
    public Stack  BackOffice => ["Vite"];
    public Stack  Mobile     => ["Flutter"];
    public Status Status     => Status.Building;
}`,
    architecture: [
      { kind: "Mobile", label: "Flutter app", tone: "peach" },
      { kind: "Core", label: ".NET API", tone: "sky" },
      { kind: "Back office", label: "Vite web app", tone: "violet" },
    ],
    links: [],
    tech: [".NET", "Flutter", "Dart", "Vite"],
    status: "building",
    draft: true,
  },
];

export const projects = allProjects.filter((p) => showDrafts || !p.draft);

export function getProject(slug: string): Project | undefined {
  return projects.find((p) => p.slug === slug);
}
