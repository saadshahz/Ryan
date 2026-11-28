import { useEffect } from "react";
import { fitWidth } from "./responsiveImage";
import { Arrow, PageFooter, PageHeader, RevealPage } from "./PageChrome";

const images = {
  hero: fitWidth("https://images.unsplash.com/photo-1569169513673-2cecbfc943a9?auto=format&fit=crop&w=2200&q=90"),
  introduction:
    "https://images.unsplash.com/photo-1770756248866-00b8b7c1dd75?auto=format&fit=crop&w=1300&q=88",
  closing:
    fitWidth("https://images.unsplash.com/photo-1757359056339-22968344cce6?auto=format&fit=crop&w=2200&q=90"),
};

const metrics = [
  ["15", "Years", "Company experience"],
  ["10", "Projects Delivered", "Completed projects"],
  ["200+", "Happy Customers", "Customer satisfaction"],
];

const leaders = [
  { name: "AZGHAR AHMED", role: "Managing Director" },
  { name: "AZIZ AHMED", role: "Director" },
  { name: "RIYAN AHMED", role: "Director" },
];

const values = [
  ["Integrity", "Honest communication and transparent decisions at every stage of every project."],
  ["Precision", "Careful planning and disciplined execution, measured against the highest standards."],
  ["Partnership", "Long-term relationships with clients, partners, and the communities we build in."],
  ["Endurance", "Spaces designed and built to retain their quality and value for generations."],
];

const journey = [
  ["Foundation", "Ryan Group begins with a focus on dependable, quality-led construction."],
  ["Growth", "A growing portfolio of residential and plotted development projects."],
  ["Recognition", "A reputation built on delivery, craftsmanship, and client trust."],
  ["Expansion", "A real estate vertical in preparation, built on the same foundation."],
];

function AboutPage() {
  useEffect(() => {
    document.title = "About Ryan Group | Building Enduring Spaces";
  }, []);

  return (
    <RevealPage>
      <div className="site">
        <PageHeader active="About Us" />
        <main>
          <section
            id="about-top"
            className="about-hero"
            style={{ backgroundImage: `url(${images.hero})` }}
          >
            <div className="about-hero-overlay" />
            <div className="container about-hero-content">
              <div className="breadcrumb">
                <a href="/">Home</a>
                <span>/</span>
                <strong>About Us</strong>
              </div>
              <div className="hero-eyebrow">
                RYAN GROUP <span /> OUR STORY
              </div>
              <h1>
                Built on Integrity.
                <br />
                <em>Driven by Purpose.</em>
              </h1>
              <p>
                A diversified group founded on construction excellence, shaping enduring spaces
                and building a thoughtful vision for the future of property.
              </p>
            </div>
            <div className="about-hero-marker">
              <span>EST. RYAN GROUP</span>
              <i />
            </div>
          </section>

          <section className="section intro-section">
            <div className="container intro-grid">
              <div className="intro-visual reveal">
                <div className="intro-image">
                  <img loading="lazy" decoding="async" src={images.introduction} alt="Ryan Group construction site" />
                </div>
                <div className="about-experience-badge">
                  <strong>15</strong>
                  <span>
                    Years of
                    <br />
                    Experience
                  </span>
                </div>
              </div>
              <div className="intro-copy">
                <div className="section-title reveal">
                  <div className="eyebrow">
                    <span />
                    WHO WE ARE
                  </div>
                  <h2>
                    A Foundation of Quality.
                    <br />
                    <em>A Vision for Tomorrow.</em>
                  </h2>
                </div>
                <p className="intro-lead reveal">
                  Ryan Group was built on a simple belief: that every space deserves care,
                  precision, and an uncompromising standard of quality.
                </p>
                <p className="body-copy reveal">
                  With more than 15 years of experience and 10 projects delivered, Ryan Group has
                  earned the trust of over 200 happy customers. We plan carefully, build with
                  discipline, and stay close to the people we build for.
                </p>
                <p className="body-copy reveal">
                  The company is led by Managing Director Azghar Ahmed, together with his sons,
                  Directors Aziz Ahmed and Riyan Ahmed. Their shared commitment to quality
                  construction, and a vision of growing into real estate, shapes everything we
                  take on.
                </p>
                <div className="about-compact-values reveal">
                  <span>Integrity</span>
                  <span>Precision</span>
                  <span>Endurance</span>
                </div>
                <blockquote className="intro-quote reveal">
                  “We do not simply build structures. We build trust, one project at a time.”
                </blockquote>
              </div>
            </div>
          </section>

          <section className="section group-overview">
            <div className="container">
              <div className="glance-heading reveal">
                <div>
                  <h2>
                    Ryan Group <em>at a Glance</em>
                  </h2>
                </div>
              </div>
              <div className="metrics-grid is-three reveal">
                {metrics.map(([value, label, note]) => (
                  <div className="metric" key={label}>
                    <strong>{value}</strong>
                    <p>{label}</p>
                    <small>{note}</small>
                  </div>
                ))}
              </div>
            </div>
          </section>

          <section id="vision" className="mission-vision">
            <div className="mission-block reveal">
              <div className="mv-symbol">
                <i />
                <i />
              </div>
              <div>
                <span className="mv-label">OUR MISSION</span>
                <h2>
                  To Build With
                  <br />
                  <em>Uncompromising Care.</em>
                </h2>
                <p>
                  To deliver spaces of lasting quality through integrity, thoughtful design, and
                  disciplined execution, creating value for every client and community we serve.
                </p>
              </div>
            </div>
            <div className="vision-block reveal">
              <div className="mv-symbol">
                <i />
                <i />
              </div>
              <div>
                <span className="mv-label">OUR VISION</span>
                <h2>
                  To Shape the Future
                  <br />
                  <em>of Property.</em>
                </h2>
                <p>
                  To grow into a trusted, diversified property group, recognised for enduring
                  spaces across construction and real estate.
                </p>
              </div>
            </div>
          </section>

          <section className="section about-values">
            <div className="container">
              <div className="section-title centered reveal">
                <div className="eyebrow">
                  <span />
                  OUR VALUES
                </div>
                <h2>
                  The Principles <em>Behind Our Work.</em>
                </h2>
              </div>
              <div className="about-values-grid">
                {values.map(([title, text], index) => (
                  <article className="about-value-card reveal" key={title}>
                    <div className={`value-glyph glyph-${index + 1}`}>
                      <i />
                      <b />
                    </div>
                    <h3>{title}</h3>
                    <p>{text}</p>
                  </article>
                ))}
              </div>
            </div>
          </section>

          <section className="section journey-section">
            <div className="container">
              <div className="section-title light reveal">
                <div className="eyebrow">
                  <span />
                  OUR JOURNEY
                </div>
                <h2>
                  A Story of <em>Steady Growth.</em>
                </h2>
              </div>
              <div className="journey-timeline">
                {journey.map(([title, text]) => (
                  <div className="journey-step reveal" key={title}>
                    <div className="timeline-marker">
                      <i />
                    </div>
                    <h3>{title}</h3>
                    <p>{text}</p>
                  </div>
                ))}
              </div>
            </div>
          </section>

          <section id="leadership" className="section leadership-section">
            <div className="container">
              <div className="section-title centered reveal">
                <div className="eyebrow">
                  <span />
                  LEADERSHIP TEAM
                </div>
                <h2>
                  The People <em>Behind Ryan Group.</em>
                </h2>
              </div>
              <div className="leadership-grid">
                {leaders.map((leader) => (
                  <article className="leader-card reveal" key={leader.name}>
                    <div
                      className="leader-photo"
                      role="img"
                      aria-label={`Photograph of ${leader.name} to be added`}
                    >
                      <svg viewBox="0 0 120 150" aria-hidden="true">
                        <circle cx="60" cy="52" r="24" />
                        <path d="M14 150c0-34 20-54 46-54s46 20 46 54z" />
                      </svg>
                      <span>Photo to be added</span>
                    </div>
                    <h3>{leader.name}</h3>
                    <p>{leader.role}</p>
                  </article>
                ))}
              </div>
            </div>
          </section>

          <section
            className="about-closing"
            style={{ backgroundImage: `url(${images.closing})` }}
          >
            <div className="about-closing-overlay" />
            <div className="container about-closing-content reveal">
              <div className="hero-eyebrow">
                LET&apos;S BUILD <span /> TOGETHER
              </div>
              <h2>
                Have a Vision in Mind?
                <br />
                <em>Let&apos;s Make It Real.</em>
              </h2>
              <p>Speak with our team about your next project.</p>
              <div className="contact-actions">
                <a href="/contacts" className="button golden-button">
                  Start a Conversation <Arrow />
                </a>
                <a href="/projects" className="button button-ghost">
                  View Our Projects <Arrow />
                </a>
              </div>
            </div>
          </section>
        </main>
        <PageFooter topId="about-top" />
      </div>
    </RevealPage>
  );
}

export default AboutPage;
