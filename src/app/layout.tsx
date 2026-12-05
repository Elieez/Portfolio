import "./globals.css";
import type { Metadata } from "next";
import { Inter, JetBrains_Mono, Space_Grotesk } from "next/font/google";
import type { ReactNode } from "react";
import IdeChrome from "@/components/ide/IdeChrome";
import Terminal from "@/components/ide/Terminal";
import { getSiteTree } from "@/lib/files";
import { projects } from "@/data/projects";

const jetbrains = JetBrains_Mono({ subsets: ["latin"], variable: "--font-jetbrains", display: "swap" });
const spaceGrotesk = Space_Grotesk({ subsets: ["latin"], weight: ["500", "700"], variable: "--font-space-grotesk", display: "swap" });
const inter = Inter({ subsets: ["latin"], variable: "--font-inter", display: "swap" });

const siteUrl = "https://elieez.dev";
const siteTitle = "Elie Bou Absi — Full-stack Developer";
const siteDescription =
  "Elie Bou Absi is a full-stack developer in Gothenburg building systems end to end: mostly C# and .NET, plus web and Flutter mobile apps. Projects and engineering notes.";

export const metadata: Metadata = {
  metadataBase: new URL(siteUrl),
  title: { default: siteTitle, template: "%s · Elie Bou Absi" },
  description: siteDescription,
  alternates: { canonical: "/" },
  openGraph: {
    type: "website",
    url: siteUrl,
    title: siteTitle,
    description: siteDescription,
    siteName: "Elie Bou Absi",
    images: [{ url: "/images/Ak_preview.PNG", width: 1674, height: 1007, alt: "Elie Bou Absi — Full-stack Developer" }],
  },
  twitter: {
    card: "summary_large_image",
    title: siteTitle,
    description: siteDescription,
    images: ["/images/Ak_preview.PNG"],
  },
  icons: {
    icon: [
      { url: "/favicon.ico", type: "image/x-icon" },
      { url: "/my-favicon/web-app-manifest-192x192.png", sizes: "192x192", type: "image/png" },
      { url: "/my-favicon/web-app-manifest-512x512.png", sizes: "512x512", type: "image/png" },
      { url: "/my-favicon/icon0.svg", type: "image/svg+xml" },
      { url: "/my-favicon/icon1.png", sizes: "96x96", type: "image/png" },
    ],
    apple: "/my-favicon/apple-icon.png",
  },
  manifest: "/my-favicon/manifest.json",
  appleWebApp: { title: "Elie's Portfolio" },
};

const jsonLd = {
  "@context": "https://schema.org",
  "@type": "Person",
  name: "Elie Bou Absi",
  url: siteUrl,
  jobTitle: "Full-stack Developer",
  description: siteDescription,
  sameAs: ["https://github.com/Elieez", "https://www.linkedin.com/in/elie-bou-absi-5b722123a/"],
};

export default function RootLayout({ children }: { children: ReactNode }) {
  const { tree, files } = getSiteTree();
  const buildingProject = projects.find((p) => p.status === "building");
  const building = buildingProject && files.find((f) => f.href === `/projects/${buildingProject.slug}`);

  return (
    <html lang="en" className={`${jetbrains.variable} ${spaceGrotesk.variable} ${inter.variable}`}>
      <body>
        <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }} />
        <IdeChrome tree={tree} files={files} building={building} terminal={<Terminal />}>
          {children}
        </IdeChrome>
      </body>
    </html>
  );
}
