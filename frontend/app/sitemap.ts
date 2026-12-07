import type { MetadataRoute } from "next";
import { SITE_URL } from "@/lib/seo";
import { barbers } from "@/data/site";

export default function sitemap(): MetadataRoute.Sitemap {
  const lastModified = new Date();
  const routes: [string, number][] = [
    ["/", 1], ["/booking", 0.9], ["/services", 0.8], ["/barbers", 0.8], ["/membership", 0.6],
    ["/lookbook", 0.6], ["/house", 0.5], ["/journal", 0.5], ["/visit", 0.5],
  ];
  return [
    ...routes.map(([path, priority]) => ({ url: `${SITE_URL}${path}`, lastModified, priority })),
    ...barbers.map((b: { slug: string }) => ({ url: `${SITE_URL}/barbers/${b.slug}`, lastModified, priority: 0.5 })),
  ];
}
