import type { MetadataRoute } from "next";
import { getPosts } from "../lib/wp";

export const revalidate = 300;

export default async function sitemap(): Promise<MetadataRoute.Sitemap> {
  const base = "https://ehviewer.io";
  const posts = await getPosts();
  return [
    { url: base, lastModified: "2026-06-07" },
    { url: `${base}/download`, lastModified: "2025-12-17" },
    { url: `${base}/about`, lastModified: "2026-06-07" },
    { url: `${base}/faq`, lastModified: "2026-06-06" },
    { url: `${base}/contact`, lastModified: "2026-06-06" },
    { url: `${base}/privacy-policy`, lastModified: "2026-06-06" },
    { url: `${base}/terms`, lastModified: "2026-06-09" },
    { url: `${base}/dmca`, lastModified: "2026-06-09" },
    { url: `${base}/blog` },
    ...posts.map((p) => ({
      url: `${base}/blog/${p.slug}`,
      lastModified: `${p.modifiedGmt}Z`,
    })),
  ];
}
