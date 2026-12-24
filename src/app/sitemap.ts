import type { MetadataRoute } from "next";
import { createClient } from "@supabase/supabase-js";

// Refresh automatically every hour (use 0 or force-dynamic for instant updates)
export const revalidate = 3600;

const BASE_URL = "https://techinsight.site";

export default async function sitemap(): Promise<MetadataRoute.Sitemap> {
  const supabase = createClient(
    process.env.NEXT_PUBLIC_SUPABASE_URL!,
    process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY!
  );

  // Adjust "posts" and column names if your Supabase table is named differently
  const { data: posts, error } = await supabase
    .from("posts")
    .select("slug, updated_at, created_at")
    .order("created_at", { ascending: false });

  const postEntries: MetadataRoute.Sitemap =
    !error && posts
      ? posts.map((post) => ({
          url: `${BASE_URL}/blog/${post.slug}`,
          lastModified: new Date(post.updated_at || post.created_at),
          changeFrequency: "weekly",
          priority: 0.8,
        }))
      : [];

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
