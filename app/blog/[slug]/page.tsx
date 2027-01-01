/* eslint-disable @next/next/no-img-element */
import type { Metadata } from "next";
import { SiteHeader, SiteFooter } from "../../site-chrome";
import { pageMetadata } from "../../seo";
import { siteOrigin } from "../../site-data";
import { longDate, postPath, posts, postUrl } from "../../blog-data";
import { PostBody } from "../post-body";
import { PostCard } from "../post-card";

type Props = { params: Promise<{ slug: string }> };

export const dynamicParams = false;
export const generateStaticParams = () => posts.map(({ slug }) => ({ slug }));
const find = async (params: Props["params"]) => {
  const { slug } = await params;
  return posts.find((post) => post.slug === slug)!;
};

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const post = await find(params);
  const base = pageMetadata(post.seoTitle, post.description, postPath(post), post.image.src);
  return {
    ...base,
    openGraph: { ...base.openGraph, type: "article", publishedTime: post.date, modifiedTime: post.updated ?? post.date },
    robots: { index: true, follow: true, "max-image-preview": "large" },
  };
}

export default async function PostPage({ params }: Props) {
  const post = await find(params);
  const more = posts.filter((other) => other.slug !== post.slug).slice(0, 2);
  const publisher = { "@type": "Organization", "@id": `${siteOrigin}/#organization`, name: "BEE SMART", url: `${siteOrigin}/` };
  const structuredData = [
    {
      "@context": "https://schema.org",
      "@type": post.type === "Noticia" ? "NewsArticle" : "BlogPosting",
      headline: post.title,
      description: post.description,
      image: [`${siteOrigin}${post.image.src}`],
      datePublished: post.date,
      dateModified: post.updated ?? post.date,
      inLanguage: "es",
      mainEntityOfPage: postUrl(post),
      author: publisher,
      publisher,
      citation: post.sources.map(({ url }) => url),
    },
    {
      "@context": "https://schema.org",
      "@type": "BreadcrumbList",
      itemListElement: [
        { "@type": "ListItem", position: 1, name: "Blog", item: `${siteOrigin}/blog/` },
        { "@type": "ListItem", position: 2, name: post.title, item: postUrl(post) },
      ],
    },
  ];
  return (
    <main className="content-wrapper">
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(structuredData).replace(/</g, "\\u003c") }} />
      <SiteHeader active="blog" />
      <article className="post">
        <p className="post-back"><a href="/blog/">← Blog</a></p>
        <p className="post-meta"><span>{post.type}</span> <time dateTime={post.date}>{longDate(post.date)}</time> · Equipo BEE SMART</p>
        <h1 className="blog-title">{post.title}</h1>
        <p className="post-lead">{post.description}</p>
        <img className="post-image" src={post.image.src} alt={post.image.alt} width={post.image.width} height={post.image.height} loading="eager" fetchPriority="high" />
        <div className="post-body">
          <PostBody lines={post.body} />
          <h2>Fuentes</h2>
          <ul>
            {post.sources.map(({ name, url, date }) => <li key={url}><a href={url} target="_blank" rel="noreferrer">{name}</a>{date ? `, ${longDate(date)}` : ""}</li>)}
          </ul>
          <p className="post-note">Preparamos este artículo con ayuda de IA y lo revisamos antes de publicarlo. ¿Viste un error? <a href="/contacto/">Escríbenos</a>.</p>
        </div>
        <aside className="post-cta">
          <h2>¿Lo ponemos a trabajar en tu empresa?</h2>
          <p>Cuéntanos qué tarea les quita más tiempo y vemos juntos si la IA puede ayudar.</p>
          <a href="/agenda/" className="btn btn-gold">Hablemos de tu empresa →</a>
        </aside>
      </article>
      {more.length > 0 && (
        <section className="blog-more" aria-label="Más artículos">
          <h2 className="section-title">Sigue leyendo</h2>
          <div className="post-grid">{more.map((other) => <PostCard key={other.slug} post={other} heading="h3" />)}</div>
        </section>
      )}
      <SiteFooter />
    </main>
  );
}
