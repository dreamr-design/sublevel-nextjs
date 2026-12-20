export default function PostList({ posts, paginator }) {
  return (
<main id="main">
    <section className="page-head">
      <div className="glow" aria-hidden="true"></div>
      <div className="wrap">
        <p className="kicker"><span className="dot" aria-hidden="true"></span>The blog</p>
        <h1>Notes from the booth. <span className="muted">Written after the set.</span></h1>
        <p className="lead">How our producers build packs, prep sets and clear samples for release, written by the people whose names are on the sounds.</p>
      </div>
    </section>

    <section className="section section--flush" aria-labelledby="posts-title">
      <div className="wrap">
        <h2 className="sr-only" id="posts-title">Latest posts</h2>
        <div className="posts">
          {posts.map((post) => (
            <article key={post.slug} className="post-card reveal">
              <div className="cover"><img src={post.cover} alt={post.alt} width="800" height="600" loading="lazy" /></div>
              <div className="post-card__body">
                <p className="post-card__tag">Booth notes</p>
                <h2 className="post-card__title"><a href={post.url}>{post.title}</a></h2>
                <p className="post-card__excerpt">{post.description}</p>
                <p className="post-card__meta"><span>Sublevel Audio</span><span className="post-card__date">{post.date}</span></p>
              </div>
            </article>
          ))}
        </div>

        <nav className="pagination" aria-label="Blog pages">
          {paginator.prev && (<><a className="pagination__step" href={paginator.prev}>← Newer</a></>)}{' '}
          {paginator.next && (<><a className="pagination__step pagination__step--older" href={paginator.next}>Older →</a></>)}
        </nav>
      </div>
    </section>
  </main>
  );
}
