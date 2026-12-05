# Portfolio

Source for [elieez.dev](https://elieez.dev): a portfolio styled as a code editor, with project pages and engineering notes.

Built with Next.js (static export), Tailwind CSS and TypeScript, and deployed to Cloudflare Pages.

## Run it

```bash
npm install
npm run dev     # http://localhost:3000, drafts visible
npm run build   # static site in ./out, drafts left out
```

Cloudflare Pages settings: build command `npm run build`, output directory `out`.

## Writing a note

Notes live in `content/notes/*.md`. Copy `content/notes/_template.md` to a new file, e.g. `002-my-topic.md`.

- `||Client name||` renders as a redaction bar. The words inside are removed at build time and never reach the website.
- `draft: true` in the front matter keeps a note in `npm run dev` only. Remove it to publish.
- `## Self-review` starts the comment-thread section at the end of a note: blockquotes become comment cards, nested blockquotes become replies.
- `<!-- HTML comments -->` are stripped and never published.

## Adding a project

Projects are defined in `src/data/projects.ts`. Each one gets a code-style summary, an optional screenshot (in `public/images/`) and a Markdown write-up. Set `draft: true` to keep it out of production.
