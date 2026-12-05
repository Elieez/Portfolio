const KEYWORDS = new Set([
  "public", "private", "internal", "protected", "sealed", "static", "readonly", "class", "record",
  "interface", "var", "new", "await", "async", "return", "if", "else", "using", "namespace", "null",
  "true", "false", "void", "string", "int", "bool",
]);

const TOKEN = /(\/\/.*$)|("(?:[^"\\]|\\.)*")|(\b\d+\b)|(\b[A-Za-z_]\w*\b)/gm;

function escapeHtml(text: string): string {
  return text.replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;");
}

/** Tiny build-time highlighter for the C#-flavoured snippets on project pages. */
export function highlightCSharp(code: string): string {
  let out = "";
  let last = 0;
  for (const m of code.matchAll(TOKEN)) {
    out += escapeHtml(code.slice(last, m.index));
    const [text, comment, str, num, word] = m;
    let cls: string | undefined;
    if (comment) cls = "tok-comment";
    else if (str) cls = "tok-string";
    else if (num) cls = "tok-number";
    else if (word && KEYWORDS.has(word)) cls = "tok-keyword";
    else if (word && /^[A-Z]/.test(word)) cls = "tok-type";
    out += cls ? `<span class="${cls}">${escapeHtml(text)}</span>` : escapeHtml(text);
    last = (m.index ?? 0) + text.length;
  }
  return out + escapeHtml(code.slice(last));
}
