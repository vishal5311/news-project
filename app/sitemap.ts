import type { MetadataRoute } from "next";
import { getArticles } from "@/lib/news";
export default async function sitemap(): Promise<MetadataRoute.Sitemap> {
  const base = process.env.NEXT_PUBLIC_SITE_URL || "http://localhost:3000";
  const articles = await getArticles();
  return [
    { url: base, lastModified: new Date() },
    { url: `${base}/latest`, lastModified: new Date() },
    { url: `${base}/about`, lastModified: new Date() },
    ...articles.map(a => ({ url: `${base}/news/${a.slug}`, lastModified: new Date(a.published_at) }))
  ];
}