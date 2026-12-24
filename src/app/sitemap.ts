import type { MetadataRoute } from "next";
import { getAllPostIds } from "@/lib/posts";

export const revalidate = 3600; // refresh every hour

const BASE_URL = "https://techinsight.site";

export default async function sitemap(): Promise<MetadataRoute.Sitemap> {
  const rawPosts = await getAllPostIds();

  const postEntries: MetadataRoute.Sitemap = rawPosts.map((item: any) => {
    const slug =
      typeof item === "string"
        ? item
        : item.slug ?? item.id ?? item.params?.slug ?? item.params?.id;

    return {
      url: `${BASE_URL}/blog/${slug}`,
      lastModified: new Date(item?.updated_at || item?.date || item?.created_at || Date.now()),
      changeFrequency: "weekly",
      priority: 0.8,
    };
  });

  const staticEntries: MetadataRoute.Sitemap = [
    {
      url: BASE_URL,
      lastModified: new Date(),
      changeFrequency: "daily",
      priority: 1.0,
    },
    {
      url: `${BASE_URL}/blog`,
      lastModified: new Date(),
      changeFrequency: "daily",
      priority: 0.9,
    },
    {
      url: `${BASE_URL}/about`,
      lastModified: new Date(),
      changeFrequency: "monthly",
      priority: 0.5,
    },
    {
      url: `${BASE_URL}/contact`,
      lastModified: new Date(),
      changeFrequency: "monthly",
      priority: 0.5,
    },
  ];

  return [...staticEntries, ...postEntries];
}
