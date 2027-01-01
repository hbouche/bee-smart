/* eslint-disable @next/next/no-img-element */
import { longDate, postPath, type Post } from "../blog-data";

export function PostCard({ post, heading: Heading = "h2" }: { post: Post; heading?: "h2" | "h3" }) {
  return (
    <article className="post-card">
      <img src={post.image.src} alt="" width={post.image.width} height={post.image.height} loading="lazy" decoding="async" />
      <div className="post-card-body">
        <p className="post-meta"><span>{post.type}</span> <time dateTime={post.date}>{longDate(post.date)}</time></p>
        <Heading className="post-card-title"><a href={postPath(post)}>{post.title}</a></Heading>
        <p>{post.description}</p>
      </div>
    </article>
  );
}
