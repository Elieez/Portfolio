import { Marked, type TokenizerAndRendererExtension } from "marked";

/**
 * `||secret text||` renders as a redaction bar. The words inside are dropped at
 * build time, so they never reach the published HTML; only their length (capped)
 * is kept so the bar looks natural.
 */
const redaction: TokenizerAndRendererExtension = {
  name: "redact",
  level: "inline",
  start(src) {
    const i = src.indexOf("||");
    return i < 0 ? undefined : i;
  },
  tokenizer(src) {
    const match = /^\|\|([^|\n]+?)\|\|/.exec(src);
    if (!match) return undefined;
    return { type: "redact", raw: match[0], size: match[1].length };
  },
  renderer(token) {
    const bars = "█".repeat(Math.min(Math.max(token.size as number, 4), 18));
    return `<span class="redact" title="redacted" aria-label="redacted">${bars}</span>`;
  },
};

const SAFE_SCHEMES = new Set(["http", "https", "mailto"]);

/** Relative links and http(s)/mailto only: no `javascript:`, `data:` and friends. */
export function isSafeUrl(href: string): boolean {
  const scheme = /^\s*([a-z][a-z0-9+.-]*):/i.exec(href);
  return !scheme || SAFE_SCHEMES.has(scheme[1].toLowerCase());
}

function escapeHtml(text: string): string {
  return text.replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;").replace(/"/g, "&quot;");
}

const marked = new Marked({ gfm: true, async: false });
marked.use({
  extensions: [redaction],
  renderer: {
    // Raw HTML in Markdown (including <!-- comments -->) is never published.
    html() {
      return "";
    },
    // Returning false falls back to marked's default rendering for safe URLs.
    link(token) {
      return isSafeUrl(token.href) ? false : this.parser.parseInline(token.tokens);
    },
    image(token) {
      return isSafeUrl(token.href) ? false : escapeHtml(token.text);
    },
  },
});

export function renderMarkdown(source: string): string {
  return marked.parse(source) as string;
}

export function renderInline(source: string): string {
  return marked.parseInline(source) as string;
}
