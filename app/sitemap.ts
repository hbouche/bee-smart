import type { MetadataRoute } from "next";
import { posts, postUrl } from "./blog-data";
import { siteOrigin } from "./site-data";

export const dynamic = "force-static";

export default function sitemap(): MetadataRoute.Sitemap {
  const modified = posts.map((post) => post.updated ?? post.date).sort();
  return [
    ...["/", "/ai-para-todos/", "/empresas/", "/agenda/", "/contacto/", "/privacidad/"].map((path) => ({ url: `${siteOrigin}${path}` })),
    { url: `${siteOrigin}/blog/`, lastModified: modified.at(-1) },
    ...posts.map((post) => ({ url: postUrl(post), lastModified: post.updated ?? post.date })),
  ];
}
