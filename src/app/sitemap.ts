import type { MetadataRoute } from "next"
import { posts } from "@/content/posts"
import { site } from "@/content/site"

export default function sitemap (): MetadataRoute.Sitemap {
  const lastModified = posts[0]?.date
  return [
    { url: site.url, lastModified },
    { url: `${site.url}/blog`, lastModified },
  ]
}
