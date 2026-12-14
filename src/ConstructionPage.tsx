import { useEffect, useRef } from "react";
import { site } from "./siteConfig";
import { fitWidth } from "./responsiveImage";
import { PageFooter, PageHeader } from "./PageChrome";
import { businessCategories, categoryAnchor, type BusinessCategory } from "./categoryData";
import { projectPath, projects } from "./projectData";

const constructionImages = {
  hero: fitWidth("https://images.unsplash.com/photo-1569169513673-2cecbfc943a9?auto=format&fit=crop&w=2200&q=90"),
  introduction:
    "https://images.unsplash.com/photo-1770756248866-00b8b7c1dd75?auto=format&fit=crop&w=1300&q=88",
  residential:
    "https://images.unsplash.com/photo-1757359056339-22968344cce6?auto=format&fit=crop&w=1100&q=86",
  // Ryan Emerald Valley aerial render, used for the Plotted Development card.
  plotted: `${import.meta.env.BASE_URL}emerald/${encodeURI("WhatsApp Image 2026-12-03 at 7.12.49 AM (2).jpeg")}`,
  quality:
    "https://images.unsplash.com/photo-1496236436299-cde70e3587cf?auto=format&fit=crop&w=1300&q=88",
  closing:
    fitWidth("https://images.unsplash.com/photo-1757359056339-22968344cce6?auto=format&fit=crop&w=2200&q=90"),
};

function CommitmentVideo() {
  const ref = useRef<HTMLVideoElement>(null);

  useEffect(() => {
    const video = ref.current;
    if (!video) return;

    const observer = new IntersectionObserver(
      ([entry]) => {
        if (!entry.isIntersecting) {
          video.pause();
          return;
        }

        video.preload = "metadata";
        video.play().catch(() => {});
      },
      { threshold: 0.25 },
    );

    observer.observe(video);
    return () => observer.disconnect();
  }, []);

  return (
    <video
      ref={ref}
      src={`${import.meta.env.BASE_URL}standard.mp4`}
      poster={constructionImages.quality}
      muted
      loop
      playsInline
      preload="none"
      disablePictureInPicture
      aria-hidden="true"
      tabIndex={-1}
      onCanPlay={() => ref.current?.play().catch(() => {})}
    />
  );
}

function Arrow({ diagonal = false }: { diagonal?: boolean }) {
  return (
    <svg aria-hidden="true" viewBox="0 0 24 24" fill="none" className="icon">
      <path
        d={diagonal ? "M6 18 18 6M9 6h9v9" : "M5 12h14m-5-5 5 5-5 5"}
        stroke="currentColor"
        strokeWidth="1.5"
      />
    </svg>
  );
}

function Heading({
  eyebrow,
  children,
  centered = false,
  light = false,
}: {
  eyebrow: string;
  children: React.ReactNode;
  centered?: boolean;
  light?: boolean;
}) {
  return (
    <div className={`section-title reveal ${centered ? "centered" : ""} ${light ? "light" : ""}`}>
      <div className="eyebrow">
        <span />
        {eyebrow}
      </div>
      <h2>{children}</h2>
    </div>
  );
}

function CategoryCard({ category }: { category: BusinessCategory }) {
  const image =
    category.slug === "residential"
      ? constructionImages.residential
      : category.slug === "plotted"
        ? constructionImages.plotted
        : null;
  const alt =
    category.slug === "plotted"
      ? "Artist's impression of the Ryan Emerald Valley plotted development"
      : `${category.title} architectural example`;
  return (
    <article className="capability-card reveal" id={categoryAnchor(category.slug)}>
      <div className={`capability-image ${image ? "" : "is-pending"}`}>
        {image ? (
          <img loading="lazy" decoding="async" src={image} alt={alt} />
        ) : (
          <span className="capability-pending-label">Details to be announced</span>
        )}
      </div>
      <div className="capability-copy">
        <div className="capability-rule" />
        <h3>{category.title}</h3>
        <p>{category.detail}</p>
        {category.slug === "plotted" ? (
          <a href="#plotted-development" aria-label="View plotted development projects">
            View Projects <Arrow diagonal />
          </a>
        ) : category.hasContent ? (
          <a href="#construction-contact" aria-label={`Discuss ${category.title}`}>
            Discuss Capability <Arrow diagonal />
          </a>
        ) : (
          <a href="#construction-contact" aria-label={`Ask about ${category.title}`}>
            Ask About This <Arrow diagonal />
          </a>
        )}
      </div>
    </article>
  );
}

function ConstructionPage() {

  useEffect(() => {
    window.scrollTo(0, 0);
    document.title = "Ryan Group Construction | Building with Purpose";

    const observer = new IntersectionObserver(
      (entries) =>
        entries.forEach((entry) => entry.isIntersecting && entry.target.classList.add("in-view")),
      { threshold: 0.1 },
    );
    document.querySelectorAll(".reveal").forEach((element) => observer.observe(element));
    return () => {
      observer.disconnect();
    };
  }, []);

  return (
    <div className="site construction-page">
      <PageHeader active="" />

      <main>
        <section
          id="construction-top"
          className="construction-hero"
          style={{ backgroundImage: `url(${constructionImages.hero})` }}
        >
          <div className="construction-hero-overlay" />
          <div className="container construction-hero-content">
            <div className="breadcrumb">
              <a href="/">Home</a>
              <span>/</span>
              <strong>Construction</strong>
            </div>
            <div className="hero-eyebrow">
              RYAN GROUP <span /> CONSTRUCTION
            </div>
            <h1>
              Building with Purpose.
              <br />
              <em>Delivering with Precision.</em>
            </h1>
            <p>
              We bring ideas to life through thoughtful planning, quality craftsmanship, and a
              commitment to enduring structures.
            </p>
            <div className="hero-actions">
              <a href="#construction-projects" className="button golden-button">
                Explore Our Projects <Arrow />
              </a>
              <a href="#construction-contact" className="button button-ghost">
                Discuss a Project <Arrow diagonal />
              </a>
            </div>
          </div>
          <div className="construction-hero-side">
            <span>BUILT WITH INTENT</span>
            <i />
          </div>
        </section>

        <section className="section construction-intro">
          <div className="container construction-intro-grid">
            <div className="construction-intro-visual reveal">
              <div className="construction-intro-image">
                <img loading="lazy" decoding="async"
                  src={constructionImages.introduction}
                  alt="Building under construction with a tower crane"
                />
              </div>
              <span className="construction-image-index">FOUNDATION</span>
            </div>
            <div className="construction-intro-copy">
              <Heading eyebrow="OUR EXPERTISE">
                A Strong Foundation
                <br />
                for Every <em>Vision</em>
              </Heading>
              <p className="construction-intro-lead reveal">
                At Ryan Group, construction is more than creating structures. It is about bringing
                ideas to life through thoughtful planning, quality craftsmanship, and a commitment
                to lasting value.
              </p>
              <p className="body-copy reveal">
                Our approach focuses on understanding each project&apos;s purpose, maintaining
                attention to detail, and delivering built environments that reflect our vision of
                excellence.
              </p>
              <blockquote className="construction-quote reveal">
                “Quality is not an added feature. It is the foundation of everything we build.”
              </blockquote>
              <a href="/about" className="text-link reveal">
                About Ryan Group <Arrow />
              </a>
            </div>
          </div>
        </section>

        {/* <section className="section capabilities-section">
          <div className="container">
            <div className="capabilities-heading">
              <Heading eyebrow="WHAT WE DO">
                Our Construction <em>Capabilities</em>
              </Heading>
              <p className="reveal">
                Explore the areas of construction that shape our approach to building and
                development.
              </p>
            </div>
            <div className="capabilities-grid">
              {businessCategories.map((category) => (
                <CategoryCard category={category} key={category.slug} />
              ))}
            </div>
          </div>
        </section> */}

        <section className="section construction-process">
          <div className="process-blueprint" />
          <div className="container">
            <div className="process-heading">
              <Heading eyebrow="OUR APPROACH" light>
                From Vision to <em>Reality</em>
              </Heading>
              <p className="reveal">
                Every successful project begins with a clear vision and a thoughtful process.
              </p>
            </div>
            <div className="process-timeline">
              {[
                [
                  "Consultation & Planning",
                  "Understanding project objectives, requirements, and possibilities.",
                ],
                [
                  "Design & Preparation",
                  "Developing a clear project direction and preparing for execution.",
                ],
                [
                  "Construction & Execution",
                  "Bringing the project to life through coordinated construction activities.",
                ],
                [
                  "Completion & Handover",
                  "Finalizing the project and preparing the completed space for its next chapter.",
                ],
              ].map(([title, copy]) => (
                <article className="process-step reveal" key={title}>
                  <div className="process-marker">
                    <i />
                  </div>
                  <h3>{title}</h3>
                  <p>{copy}</p>
                </article>
              ))}
            </div>
          </div>
        </section>

        <section id="plotted-development" className="section construction-projects">
          <div className="container">
            <div className="construction-projects-heading">
              <Heading eyebrow="PLOTTED DEVELOPMENT">
                Our Plotted
                <br />
                <em>Developments</em>
              </Heading>
              <div className="reveal">
                <p>
                  Explore Ryan Group&apos;s projects. Each one has its own page with further
                  details.
                </p>
                <a href="/projects" className="text-link">
                  View All Projects <Arrow />
                </a>
              </div>
            </div>
            <div className="plotted-grid">
              {projects.map((project) => (
                <article className="construction-project reveal" key={project.slug}>
                  <a
                    href={projectPath(project.slug)}
                    className="construction-project-image"
                    aria-label={`View ${project.name}`}
                  >
                    <img
                      loading="lazy"
                      decoding="async"
                      src={project.cardImage.src}
                      alt={project.cardImage.alt}
                      className={project.cardFit ? "is-drawing" : undefined}
                    />
                    <span className="project-status">{project.status}</span>
                    <span className="construction-project-arrow">
                      <Arrow diagonal />
                    </span>
                  </a>
                  <div className="construction-project-info">
                    <div>
                      <p>{project.isVerified ? project.location : "Location to be announced"}</p>
                      <h3>{project.name}</h3>
                    </div>
                    <a href={projectPath(project.slug)}>
                      View Project <Arrow />
                    </a>
                  </div>
                </article>
              ))}
            </div>
          </div>
        </section>

        <section id="residential-development" className="section residential-pending">
          <div className="container">
            <div className="pending-panel reveal">
              <div className="pending-panel-lines" aria-hidden="true" />
              <div className="pending-panel-copy">
                <Heading eyebrow="RESIDENTIAL DEVELOPMENT">
                  Residential projects
                  <br />
                  <em>to follow.</em>
                </Heading>
                <p>
                  Residential Development projects will be presented in this section once their
                  details are available.
                </p>
              </div>
              <span className="pending-panel-tag">Content to follow</span>
            </div>
          </div>
        </section>

        <section className="section quality-section">
          <div className="container quality-grid">
            <div className="quality-visual reveal">
              <CommitmentVideo />
              <div className="quality-stamp">
                <span>BUILT</span>
                <strong>with</strong>
                <span>INTENT</span>
              </div>
            </div>
            <div className="quality-copy">
              <Heading eyebrow="OUR COMMITMENT">
                Built on Standards.
                <br />
                Driven by <em>Commitment.</em>
              </Heading>
              <p className="quality-lead reveal">
                We believe enduring structures are created through thoughtful decisions, attention
                to detail, and a commitment to quality throughout the construction journey.
              </p>
              <div className="quality-principles">
                {[
                  "Quality Materials",
                  "Thoughtful Planning",
                  "Attention to Detail",
                  "Lasting Value",
                ].map((principle) => (
                  <div className="quality-principle reveal" key={principle}>
                    <i />
                    <strong>{principle}</strong>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </section>

        <section
          id="construction-contact"
          className="construction-closing"
          style={{ backgroundImage: `url(${constructionImages.closing})` }}
        >
          <div className="construction-closing-overlay" />
          <div className="container construction-closing-content reveal">
            <span className="contact-kicker">START A CONVERSATION</span>
            <h2>
              Have a Vision
              <br />
              <em>Worth Building?</em>
            </h2>
            <p>Let&apos;s explore how Ryan Group can bring your next project to life.</p>
            <div className="contact-actions">
              <a href={`mailto:${site.email}`} className="button golden-button">
                Discuss Your Project <Arrow />
              </a>
              <a href="/contacts" className="button button-outline">
                Contact Us <Arrow diagonal />
              </a>
            </div>
          </div>
        </section>
      </main>

      <PageFooter topId="construction-top" />
    </div>
  );
}

export default ConstructionPage;
