import { allPosts, getPost } from '@/lib/posts';

export const dynamicParams = false;

export function generateStaticParams() {
  return allPosts().map((post) => ({ slug: post.slug }));
}

export async function generateMetadata({ params }) {
  const { title, description } = getPost((await params).slug);
  return { title, description };
}

export default async function Post({ params }) {
  const post = getPost((await params).slug);
  return (
<main id="main">
    <article className="post">
      <header className="page-head post-head">
        <div className="glow" aria-hidden="true"></div>
        <div className="wrap">
          <p className="kicker"><span className="dot" aria-hidden="true"></span>Booth notes</p>
          <h1>{post.title}</h1>
          <p className="lead">{post.description}</p>
          <p className="post-meta"><span>Sublevel Audio</span><span>{post.date}</span></p>
        </div>
      </header>

      <div className="wrap post-lead">
        <img src={post.cover} alt={post.alt} width="800" height="600" />
      </div>

      <div className="wrap">
        <div className="post-body" dangerouslySetInnerHTML={{ __html: post.content }} />
        <a className="link-arrow post-back" href="/blog/">← Back to the blog</a>
      </div>
    </article>
  </main>
  );
}
