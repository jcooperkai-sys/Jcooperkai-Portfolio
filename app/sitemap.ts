import type { MetadataRoute } from "next";
import { papers } from "./blog/papers";
import { ORIGIN } from "./seo";

export default function sitemap(): MetadataRoute.Sitemap {
  return [
    { url: `${ORIGIN}/`, lastModified: "2026-12-26" },
    { url: `${ORIGIN}/resume`, lastModified: "2026-12-26" },
    { url: `${ORIGIN}/blog`, lastModified: "2026-12-26" },
    ...papers.map(({ slug, updated }) => ({ url: `${ORIGIN}/blog/${slug}`, lastModified: updated })),
    { url: `${ORIGIN}/privacy`, lastModified: "2026-12-26" },
    { url: `${ORIGIN}/security-policy`, lastModified: "2026-11-17" },
  ];
}
