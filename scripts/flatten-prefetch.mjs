// Next 16's static export writes route-segment prefetch files in nested folders
// (e.g. out/stack/__next.stack/__PAGE__.txt) while the client router requests them
// at a flat path (out/stack/__next.stack.__PAGE__.txt). Without the flat copies every
// prefetch 404s on a static host and navigation falls back to a slower full fetch.
import fs from "node:fs";
import path from "node:path";

const outDir = path.resolve(process.argv[2] ?? "out");
let copied = 0;

function filesUnder(dir) {
  return fs.readdirSync(dir, { withFileTypes: true }).flatMap((entry) => {
    const full = path.join(dir, entry.name);
    return entry.isDirectory() ? filesUnder(full) : [full];
  });
}

function walk(dir) {
  for (const entry of fs.readdirSync(dir, { withFileTypes: true })) {
    if (!entry.isDirectory()) continue;
    const full = path.join(dir, entry.name);
    if (entry.name.startsWith("__next.")) {
      for (const file of filesUnder(full)) {
        const flatName = [entry.name, ...path.relative(full, file).split(path.sep)].join(".");
        const target = path.join(dir, flatName);
        if (!fs.existsSync(target)) {
          fs.copyFileSync(file, target);
          copied++;
        }
      }
    } else {
      walk(full);
    }
  }
}

if (fs.existsSync(outDir)) {
  walk(outDir);
  console.log(`flatten-prefetch: wrote ${copied} prefetch file(s)`);
}
