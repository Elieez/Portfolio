import type { MetadataRoute } from "next";
import { getSiteTree } from "@/lib/files";

// Required for `output: "export"`: generate sitemap.xml once at build time.
export const dynamic = "force-static";

const siteUrl = "https://elieez.dev";

export default function sitemap(): MetadataRoute.Sitemap {
  const { files } = getSiteTree();
  return files.map((f) => ({
    url: f.href === "/" ? siteUrl : `${siteUrl}${f.href}`,
    lastModified: new Date(),
    changeFrequency: f.href.startsWith("/notes") ? "weekly" : "monthly",
    priority: f.href === "/" ? 1 : 0.7,
  }));
}
