import { posts, postUrl } from "../../blog-data";
import { siteOrigin } from "../../site-data";

export const dynamic = "force-static";

const xml = (text: string) => text.replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;");

export function GET() {
  const items = posts.map((post) => `<item><title>${xml(post.title)}</title><link>${postUrl(post)}</link><guid>${postUrl(post)}</guid><category>${post.type}</category><pubDate>${new Date(post.date).toUTCString()}</pubDate><description>${xml(post.description)}</description></item>`).join("");
  return new Response(
    `<?xml version="1.0" encoding="UTF-8"?><rss version="2.0" xmlns:atom="http://www.w3.org/2005/Atom"><channel><title>Blog de BEE SMART</title><link>${siteOrigin}/blog/</link><atom:link href="${siteOrigin}/blog/rss.xml" rel="self" type="application/rss+xml"/><description>Noticias de IA, tutoriales y perspectivas para empresas.</description><language>es</language>${items}</channel></rss>`,
    { headers: { "Content-Type": "application/rss+xml; charset=utf-8" } },
  );
}
