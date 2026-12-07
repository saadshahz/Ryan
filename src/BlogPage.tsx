import { useEffect } from "react";
import { Arrow, PageFooter, PageHeader, RevealPage } from "./PageChrome";
import {
  blogPath,
  featuredArticle,
  formatDate,
  readingTime,
  type Article,
} from "./blogData";

/** Sets the document title and meta description for the current page. */
export function usePageMeta(title: string, description: string) {
  useEffect(() => {
    document.title = title;
    let meta = document.querySelector<HTMLMetaElement>('meta[name="description"]');
    if (!meta) {
      meta = document.createElement("meta");
      meta.name = "description";
      document.head.appendChild(meta);
    }
    meta.content = description;
  }, [title, description]);
}

export function ArticleCard({ article, index = 0 }: { article: Article; index?: number }) {
  return (
    <article className="bl-card" style={{ animationDelay: `${Math.min(index, 7) * 60}ms` }}>
      <div className="bl-card-media">
        <img src={article.coverImage.src} alt={article.coverImage.alt} loading="lazy" />
        <span className="bl-badge">{article.category}</span>
      </div>
      <div className="bl-card-body">
        <h3>
          {/* Stretched link: the whole card is clickable, with one link per card for keyboard users. */}
          <a href={blogPath(article.slug)} className="bl-card-link">
            {article.title}
          </a>
        </h3>
        <p>{article.excerpt}</p>
        <div className="bl-card-foot">
          <time dateTime={article.publicationDate}>{formatDate(article.publicationDate)}</time>
          <span className="bl-card-cta" aria-hidden="true">
            Read Article <Arrow />
          </span>
        </div>
      </div>
    </article>
  );
}

function BlogPage() {
  usePageMeta(
    "Ryan Group Blog | Architecture, Construction & Insights",
    "Insights and perspectives from Ryan Group on architecture, construction, real estate and design: ideas behind spaces built for enduring value.",
  );

  return (
    <RevealPage>
      <div className="site blog-page">
        <PageHeader active="Blog" solid />
        <main>
          <section id="blog-top" className="bl-top">
            <div className="container">
              <div className="bl-panel">
                <div className="bl-heading reveal">
                  <nav className="bl-breadcrumb" aria-label="Breadcrumb">
                    <a href="/">Home</a>
                    <span aria-hidden="true">/</span>
                    <strong aria-current="page">Blog</strong>
                  </nav>
                  <h1>
                    Insights &amp; <em>Perspectives</em>
                  </h1>
                </div>

                <article className="bl-featured reveal" aria-labelledby="bl-featured-title">
                  <a
                    href={blogPath(featuredArticle.slug)}
                    className="bl-featured-media"
                    tabIndex={-1}
                    aria-hidden="true"
                  >
                    <img src={featuredArticle.coverImage.src} alt="" fetchPriority="high" decoding="async" />
                  </a>
                  <div className="bl-featured-copy">
                    <div className="bl-featured-kicker">
                      <span className="bl-kicker-label">Featured</span>
                      <i aria-hidden="true" />
                      <span>{featuredArticle.category}</span>
                    </div>
                    <h2 id="bl-featured-title">
                      <a href={blogPath(featuredArticle.slug)}>{featuredArticle.title}</a>
                    </h2>
                    <p>{featuredArticle.excerpt}</p>
                    <p className="bl-meta">
                      <time dateTime={featuredArticle.publicationDate}>
                        {formatDate(featuredArticle.publicationDate)}
                      </time>
                      <span aria-hidden="true">·</span>
                      {readingTime(featuredArticle)} min read
                    </p>
                    <a
                      href={blogPath(featuredArticle.slug)}
                      className="button golden-button bl-featured-button"
                      aria-label={`Read article: ${featuredArticle.title}`}
                    >
                      Read Article <Arrow />
                    </a>
                  </div>
                </article>
              </div>
            </div>
          </section>

          <BlogClosingCta />
        </main>
        <PageFooter topId="blog-top" />
      </div>
    </RevealPage>
  );
}

export function BlogClosingCta() {
  return (
    <section className="bl-cta" aria-labelledby="bl-cta-title">
      <div className="container bl-cta-inner reveal">
        <span className="bl-cta-eyebrow">
          <i aria-hidden="true" />
          LET&apos;S BUILD SOMETHING MEANINGFUL
          <i aria-hidden="true" />
        </span>
        <h2 id="bl-cta-title">
          Have a Project <em>in Mind?</em>
        </h2>
        <p>Explore how Ryan Group can bring your next development vision to life.</p>
        <div className="bl-cta-actions">
          <a href="/contacts#enquiry-form" className="button golden-button">
            Contact Ryan Group <Arrow />
          </a>
          <a href="/projects" className="button button-outline">
            Explore Our Projects
          </a>
        </div>
      </div>
    </section>
  );
}

export default BlogPage;
