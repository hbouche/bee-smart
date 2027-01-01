import { readdirSync, readFileSync } from "node:fs";
import { join } from "node:path";
import { siteOrigin } from "./site-data";

// Cada artículo es un archivo JSON en content/blog/. El nombre del archivo es su dirección.
export type Post = {
  slug: string;
  type: "Noticia" | "Tutorial" | "Perspectiva";
  title: string;
  seoTitle: string;
  description: string;
  date: string;
  updated?: string;
  image: { src: string; width: number; height: number; alt: string };
  body: string[];
  sources: { name: string; url: string; date?: string }[];
};

const folder = join(process.cwd(), "content/blog");

export const posts: Post[] = readdirSync(folder)
  .filter((file) => file.endsWith(".json"))
  .map((file) => ({ ...JSON.parse(readFileSync(join(folder, file), "utf8")), slug: file.replace(/\.json$/, "") }) as Post)
  .sort((a, b) => b.date.localeCompare(a.date) || a.slug.localeCompare(b.slug));

export const postPath = (post: Post) => `/blog/${post.slug}/`;
export const postUrl = (post: Post) => `${siteOrigin}${postPath(post)}`;

export function longDate(date: string) {
  return new Intl.DateTimeFormat("es-PA", { day: "numeric", month: "long", year: "numeric", timeZone: "America/Panama" }).format(new Date(date));
}
