import type { Metadata } from "next";
import { SiteHeader, SiteFooter } from "../site-chrome";
import { pageMetadata } from "../seo";
import { posts } from "../blog-data";
import { PostCard } from "./post-card";

const base = pageMetadata(
  "Blog de inteligencia artificial para empresas | BEE SMART",
  "Noticias de IA explicadas en simple, tutoriales paso a paso y perspectivas para empresas de Panamá y la región.",
  "/blog/",
);
export const metadata: Metadata = {
  ...base,
  alternates: { ...base.alternates, types: { "application/rss+xml": "https://bee-smart.ai/blog/rss.xml" } },
};

export default function BlogPage() {
  return (
    <main className="content-wrapper">
      <SiteHeader active="blog" />
      <section className="blog-index">
        <div className="eyebrow">NOTICIAS, TUTORIALES Y PERSPECTIVAS</div>
        <h1 className="blog-title">La IA que le sirve a tu empresa, explicada en simple.</h1>
        <p className="section-subtitle">Qué salió, para qué te sirve y cómo probarlo. Siempre con la fuente.</p>
        <div className="post-grid">{posts.map((post) => <PostCard key={post.slug} post={post} />)}</div>
      </section>
      <SiteFooter />
    </main>
  );
}
