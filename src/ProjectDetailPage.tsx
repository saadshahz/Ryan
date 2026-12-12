import { useEffect, useRef, useState } from "react";
import { fitWidth } from "./responsiveImage";
import {
  Building2,
  Cctv,
  Check,
  Dices,
  DoorOpen,
  Dumbbell,
  Expand,
  BedDouble,
  Flame,
  Flower2,
  Footprints,
  Gamepad2,
  Gem,
  Info,
  Landmark,
  Lightbulb,
  LayoutPanelLeft,
  Leaf,
  MapPin,
  Navigation,
  PenTool,
  ShieldCheck,
  Route,
  Ruler,
  Share2,
  Sofa,
  Trees,
  Trophy,
  Waves,
  type LucideIcon,
} from "lucide-react";
import { Arrow, PageFooter, PageHeader, RevealPage } from "./PageChrome";
import ProjectGallery, { Lightbox } from "./ProjectGallery";
import SignatureSections from "./SignatureSections";
import UpcomingSections from "./UpcomingSections";
import FeaturedProjectsCarousel from "./FeaturedProjectsCarousel";
import {
  findProject,
  projectEnquiryPath,
  projects as allProjects,
  retiredProjectSlugs,
  type FeatureIcon,
  type Project,
} from "./projectData";

const featureIcons: Record<FeatureIcon, LucideIcon> = {
  architecture: Building2,
  planning: Ruler,
  quality: ShieldCheck,
  layout: LayoutPanelLeft,
  design: PenTool,
  detail: Gem,
  living: Sofa,
  sustainable: Leaf,
  landscape: Trees,
  temple: Landmark,
  fitness: Dumbbell,
  cctv: Cctv,
  senior: Flower2,
  games: Dices,
  entrance: DoorOpen,
  roads: Route,
  security: ShieldCheck,
  lighting: Lightbulb,
  walking: Footprints,
  pool: Waves,
  guestroom: BedDouble,
  entertainment: Gamepad2,
  firecamp: Flame,
  badminton: Trophy,
  farmhouse: Landmark,
};

const closingImage =
  fitWidth("https://images.unsplash.com/photo-1608619769165-25647672335f?auto=format&fit=crop&w=2200&q=88");

/** "Ryan Grand Residency" -> ["Ryan Grand", "Residency"], so the last word gets the gold accent. */
function splitName(name: string) {
  const words = name.split(" ");
  return words.length > 1 ? [words.slice(0, -1).join(" "), words[words.length - 1]] : ["", name];
}

function ShareButton({ project }: { project: Project }) {
  const [message, setMessage] = useState("");
  const timer = useRef<number | undefined>(undefined);

  useEffect(() => () => window.clearTimeout(timer.current), []);

  const flash = (text: string) => {
    setMessage(text);
    window.clearTimeout(timer.current);
    timer.current = window.setTimeout(() => setMessage(""), 4000);
  };

  const share = async () => {
    const url = window.location.href;
    if (navigator.share) {
      try {
        await navigator.share({ title: `${project.name} | Ryan Group`, text: project.summary, url });
        return;
      } catch (error) {
        // The visitor closed the share sheet: nothing to report.
        if (error instanceof DOMException && error.name === "AbortError") return;
      }
    }
    try {
      await navigator.clipboard.writeText(url);
      flash("Project link copied to clipboard.");
    } catch {
      flash(`Copy this link: ${url}`);
    }
  };

  return (
    <div className="pd-share">
      <button type="button" className="pd-line-button" onClick={share}>
        <Share2 aria-hidden="true" /> Share Project
      </button>
      <span className={`pd-share-note ${message ? "is-visible" : ""}`} role="status">
        {message && (
          <>
            <Check aria-hidden="true" /> {message}
          </>
        )}
      </span>
    </div>
  );
}

function FaqAccordion({ project }: { project: Project }) {
  const [open, setOpen] = useState<Set<number>>(() => new Set([0]));
  const toggle = (index: number) =>
    setOpen((current) => {
      const next = new Set(current);
      if (next.has(index)) next.delete(index);
      else next.add(index);
      return next;
    });

  return (
    <div className="pd-faq-list reveal">
      {project.faqs.map((faq, index) => {
        const isOpen = open.has(index);
        const id = `pd-faq-${index}`;
        return (
          <div className={`pd-faq-item ${isOpen ? "is-open" : ""}`} key={faq.question}>
            <h3>
              <button
                type="button"
                id={`${id}-button`}
                aria-expanded={isOpen}
                aria-controls={`${id}-panel`}
                onClick={() => toggle(index)}
              >
                <span className="pd-faq-question">{faq.question}</span>
                <span className="pd-faq-icon" aria-hidden="true" />
              </button>
            </h3>
            <div
              id={`${id}-panel`}
              className="pd-faq-panel"
              role="region"
              aria-labelledby={`${id}-button`}
              inert={!isOpen}
            >
              <div>
                <p>{faq.answer}</p>
              </div>
            </div>
          </div>
        );
      })}
    </div>
  );
}

/** Selectable plot sizes. The choice is carried into the enquiry form through the Register link. */
function PlotDimensionSelector({ project, enquiryHref }: { project: Project; enquiryHref: string }) {
  const [selected, setSelected] = useState<string | null>(null);
  const dimensions = project.plotDimensions ?? [];
  return (
    <>
      <div className="re-dimension-grid reveal" role="radiogroup" aria-label="Plot dimensions">
        {dimensions.map((dimension) => {
          const numeric = /\d/.test(dimension);
          const active = selected === dimension;
          return (
            <button
              type="button"
              role="radio"
              aria-checked={active}
              className={`re-dimension-card ${active ? "is-selected" : ""}`}
              key={dimension}
              onClick={() => setSelected(dimension)}
            >
              <span>{active ? "SELECTED" : "RESIDENTIAL PLOT"}</span>
              <strong>{dimension}</strong>
              <small>{numeric ? "Dimensions in feet" : "Custom size on request"}</small>
            </button>
          );
        })}
      </div>
      <p className="re-dimension-status" role="status" aria-live="polite">
        {selected ? (
          <>
            Selected plot size: <strong>{selected}</strong>.{" "}
            <a href={projectEnquiryPath(project, selected)}>Register your interest in this size</a>
          </>
        ) : (
          <>
            Select a plot size to include it in your enquiry.{" "}
            <a href={enquiryHref}>Register your interest</a>
          </>
        )}
      </p>
    </>
  );
}

function MapPreview({ project }: { project: Project }) {
  if (project.address.embedUrl) {
    return (
      <div className="pd-map pd-map-live reveal">
        <iframe
          title={`Map showing the location of ${project.name}, ${project.location}`}
          src={project.address.embedUrl}
          loading="lazy"
          referrerPolicy="no-referrer-when-downgrade"
          allowFullScreen
        />
      </div>
    );
  }
  return (
    <div className="pd-map reveal" role="img" aria-label="Illustrative location preview. Not an actual map.">
      <svg className="pd-map-art" viewBox="0 0 600 440" preserveAspectRatio="xMidYMid slice" aria-hidden="true">
        <g className="pd-map-blocks">
          <rect x="30" y="30" width="150" height="95" rx="6" />
          <rect x="205" y="30" width="120" height="95" rx="6" />
          <rect x="350" y="30" width="220" height="60" rx="6" />
          <rect x="30" y="150" width="95" height="120" rx="6" />
          <rect x="150" y="150" width="175" height="120" rx="6" />
          <rect x="430" y="115" width="140" height="155" rx="6" />
          <rect x="30" y="295" width="200" height="115" rx="6" />
          <rect x="255" y="295" width="150" height="115" rx="6" />
          <rect x="430" y="295" width="140" height="115" rx="6" />
        </g>
        <rect className="pd-map-park" x="350" y="115" width="58" height="155" rx="6" />
        <path className="pd-map-water" d="M-20 380 C 120 330, 220 430, 360 372 S 560 300, 640 340" />
        <g className="pd-map-roads">
          <path d="M0 138 H600" />
          <path d="M0 283 H600" />
          <path d="M192 0 V440" />
          <path d="M418 0 V440" />
          <path d="M0 40 L600 420" className="minor" />
        </g>
      </svg>
      <span className="pd-map-label">
        <Info aria-hidden="true" /> Location Preview
      </span>
      <span className="pd-map-pin">
        <span className="pd-map-pulse" />
        <MapPin aria-hidden="true" />
      </span>
      <span className="pd-map-tag">
        <strong>{project.name}</strong>
        <small>{project.location}</small>
      </span>
      <span className="pd-map-note">Illustrative only · Not to scale</span>
    </div>
  );
}

function NotFound({ slug }: { slug: string }) {
  useEffect(() => {
    document.title = "Project Not Found | Ryan Group";
  }, []);
  return (
    <RevealPage>
      <div className="site">
        <PageHeader active="Projects" solid />
        <main>
          <section id="project-top" className="section pd-missing">
            <div className="container">
              <div className="eyebrow">
                <span />
                PROJECT NOT FOUND
              </div>
              <h1>
                We couldn&apos;t find <em>that project.</em>
              </h1>
              <p>
                No project matches “{slug}”. It may have moved, or the link may be incomplete.
              </p>
              <a href="/projects" className="button golden-button">
                View All Projects <Arrow />
              </a>
            </div>
          </section>
        </main>
        <PageFooter topId="project-top" />
      </div>
    </RevealPage>
  );
}

export default function ProjectDetailPage({ slug }: { slug: string }) {
  const project = findProject(slug);
  const [planOpen, setPlanOpen] = useState(false);
  const retired = retiredProjectSlugs.includes(slug);

  useEffect(() => {
    // Obsolete project routes go to the project list instead of a "not found" page.
    if (retired) window.location.replace("/projects");
  }, [retired]);

  useEffect(() => {
    if (project) document.title = `${project.name} | Ryan Group Projects`;
  }, [project]);

  if (retired) return null;
  if (!project) return <NotFound slug={slug} />;

  const [namePrefix, nameAccent] = splitName(project.name);
  const suggestedProjects = allProjects.filter((item) => item.slug !== project.slug);
  const enquiryHref = projectEnquiryPath(project);
  const enquiryLabel = project.enquiryLabel ?? "Enquire About This Project";

  const heroSection = (
          <section
            id="project-top"
            className={`portfolio-hero pd-hero ${project.heroImage ? "" : "pd-hero-plain"}`}
            style={project.heroImage ? { backgroundImage: `url(${project.heroImage})` } : undefined}
          >
            <div className="portfolio-hero-overlay" />
            <div className="container portfolio-hero-content">
              <div className="breadcrumb">
                <a href="/">Home</a>
                <span>/</span>
                <a href="/projects">Projects</a>
                <span>/</span>
                <strong>{project.name}</strong>
              </div>
              <div className="hero-eyebrow">
                {project.category.toUpperCase()}
              </div>
              <h1>
                {namePrefix && <>{namePrefix} </>}
                <em>{nameAccent}</em>
              </h1>
              {project.subtitle ? (
                <p className="pd-hero-subtitle">{project.subtitle}</p>
              ) : (
                <p>{project.summary}</p>
              )}
              <dl className="pd-hero-meta">
                <div>
                  <dt>Project Type</dt>
                  <dd>{project.projectType}</dd>
                </div>
                <div>
                  <dt>Location</dt>
                  <dd>{project.location}</dd>
                </div>
                <div>
                  <dt>Status</dt>
                  <dd>
                    <i aria-hidden="true" /> {project.status}
                  </dd>
                </div>
              </dl>
              <div className="hero-actions">
                <a
                  href={project.isVerified ? enquiryHref : "#gallery"}
                  className="button golden-button"
                >
                  {project.isVerified ? enquiryLabel : "Explore Project"} <Arrow />
                </a>
                <a
                  href={project.isVerified ? "#overview" : enquiryHref}
                  className="button button-ghost"
                >
                  {project.isVerified ? "Explore Project" : "Enquire About This Project"} <Arrow />
                </a>
              </div>
            </div>
          </section>
  );

  const faqSection = (
          <section className="section pd-faq">
            <div className="container pd-faq-grid">
              <div className="pd-faq-intro">
                <div className="section-title reveal">
                  <div className="eyebrow">
                    <span />
                    FAQ
                  </div>
                  <h2>
                    Frequently Asked <em>Questions</em>
                  </h2>
                </div>
                <p className="body-copy reveal">Learn more about the project.</p>
                <a
                  href={enquiryHref}
                  className="text-link reveal"
                >
                  Ask Our Team <Arrow />
                </a>
              </div>
              <FaqAccordion project={project} />
            </div>
          </section>
  );

  const relatedSection = (
          <section id="projects" className="section projects-section">
            <div className="container">
              <FeaturedProjectsCarousel
                eyebrow="OUR WORK"
                initialSlug={suggestedProjects[0]?.slug}
                projects={suggestedProjects}
              />
            </div>
          </section>
  );

  const closingSection = (
          <section
            className={`portfolio-closing pd-closing ${project.isVerified && !project.heroImage ? "pd-closing-plain" : ""}`}
            style={
              project.isVerified
                ? project.heroImage
                  ? { backgroundImage: `url(${project.heroImage})` }
                  : undefined
                : { backgroundImage: `url(${closingImage})` }
            }
          >
            <div className="portfolio-closing-overlay" />
            <div className="container portfolio-closing-content reveal">
              <span className="contact-kicker">START A CONVERSATION</span>
              <h2>
                Have a Vision of
                <br />
                Your <em>Own?</em>
              </h2>
              <p>Let&apos;s discuss how Ryan Group can bring your next project to life.</p>
              <div className="contact-actions">
                <a
                  href={project.isVerified ? enquiryHref : "/contacts#enquiry-form"}
                  className="button golden-button"
                >
                  {project.isVerified ? enquiryLabel : "Discuss Your Project"} <Arrow />
                </a>
                <a href="/contacts" className="button button-outline">
                  Contact Ryan Group <Arrow diagonal />
                </a>
              </div>
            </div>
          </section>
  );

  if (project.upcoming) {
    return (
      <RevealPage>
        <div className="site project-detail-page">
          <PageHeader active="Projects" />
          <main>
            {heroSection}
            <UpcomingSections
              project={project}
              enquiryHref={enquiryHref}
              enquiryLabel={enquiryLabel}
              share={<ShareButton project={project} />}
            />
            {faqSection}
            {relatedSection}
            {closingSection}
          </main>
          <PageFooter topId="project-top" />
        </div>
      </RevealPage>
    );
  }

  if (project.farm) {
    return (
      <RevealPage>
        <div className="site project-detail-page">
          <PageHeader active="Projects" />
          <main>
            {heroSection}
            <SignatureSections
              project={project}
              enquiryHref={enquiryHref}
              enquiryLabel={enquiryLabel}
              icons={featureIcons}
              share={<ShareButton project={project} />}
              gallery={<ProjectGallery images={project.galleryImages} title={project.name} />}
            />
            {faqSection}
            {relatedSection}
            {closingSection}
          </main>
          <PageFooter topId="project-top" />
        </div>
      </RevealPage>
    );
  }

  return (
    <RevealPage>
      <div className="site project-detail-page">
        <PageHeader active="Projects" />
        <main>
          {heroSection}

          <section id="gallery" className="section pd-gallery-section">
            <div className="container">
              <ProjectGallery images={project.galleryImages} title={project.name} />
              {project.imageNote && <p className="pd-gallery-note">{project.imageNote}</p>}
            </div>
          </section>

          <section id="overview" className="section pd-overview">
            <div className="container pd-overview-grid">
              <div className="pd-overview-copy">
                <div className="section-title reveal">
                  <div className="eyebrow">
                    <span />
                    ABOUT THE PROJECT
                  </div>
                  <h2>
                    {project.isVerified ? (
                      <>A New Standard of <em>Residential Living.</em></>
                    ) : (
                      <>Designed with <em>Purpose.</em></>
                    )}
                  </h2>
                </div>
                <p className="pd-overview-lead reveal">{project.description}</p>
                <p className="body-copy reveal">{project.secondaryDescription}</p>
                <div className="reveal">
                  <ShareButton project={project} />
                </div>
              </div>

              <aside className="pd-specs reveal" aria-labelledby="pd-specs-title">
                <div className="pd-specs-head">
                  <h3 id="pd-specs-title">Project Specifications</h3>
                  {!project.isVerified && <span className="pd-placeholder-badge">Placeholder data</span>}
                </div>
                <dl>
                  {project.specifications.map(([label, value]) => (
                    <div key={label}>
                      <dt>{label}</dt>
                      <dd>{value}</dd>
                    </div>
                  ))}
                </dl>
                {!project.isVerified && (
                  <p className="pd-specs-note">
                    Illustrative details for presentation. To be confirmed by Ryan Group.
                  </p>
                )}
              </aside>
            </div>
          </section>

          {project.isVerified && project.highlights && (
            <>
              <section className="section re-highlights">
                <div className="container">
                  <div className="re-highlights-grid reveal">
                    {project.highlights.map(([value, label]) => (
                      <article className="re-highlight" key={label}>
                        <strong>{value}</strong>
                        <span>{label}</span>
                      </article>
                    ))}
                  </div>
                </div>
              </section>

              <section className="section re-dimensions">
                <div className="container">
                  <div className="section-title centered reveal">
                    <div className="eyebrow">
                      <span />
                      PLOT DIMENSIONS
                    </div>
                    <h2>
                      Find the Space for <em>Your Vision.</em>
                    </h2>
                  </div>
                  <PlotDimensionSelector project={project} enquiryHref={enquiryHref} />
                </div>
              </section>

              {project.masterplan && (
                <section id="masterplan" className="section re-masterplan">
                  <div className="container">
                    <div className="re-masterplan-head">
                      <div className="section-title reveal">
                        <div className="eyebrow">
                          <span />
                          MASTERPLAN
                        </div>
                        <h2>
                          Thoughtfully Planned.
                          <br />
                          <em>Beautifully Organized.</em>
                        </h2>
                      </div>
                      <p className="re-masterplan-note reveal">{project.masterplan.note}</p>
                    </div>
                    <button
                      type="button"
                      className="re-masterplan-image reveal"
                      onClick={() => setPlanOpen(true)}
                      aria-label={`View the ${project.name} masterplan larger`}
                    >
                      <img
                        src={project.masterplan.src}
                        alt={project.masterplan.alt}
                        loading="lazy"
                        decoding="async"
                      />
                      <span>
                        View Larger <Expand aria-hidden="true" />
                      </span>
                    </button>
                    <p className="re-masterplan-full reveal">
                      <a href={project.masterplan.fullSrc} target="_blank" rel="noopener noreferrer">
                        Open the masterplan image in a new tab <Arrow diagonal />
                      </a>
                    </p>
                    {planOpen && (
                      <Lightbox
                        images={[project.masterplan]}
                        index={0}
                        title={`${project.name} · Masterplan`}
                        onIndex={() => {}}
                        onClose={() => setPlanOpen(false)}
                      />
                    )}
                  </div>
                </section>
              )}
            </>
          )}

          <section className="section pd-features">
            <div className="container">
              <div className="pd-features-head">
                <div className="section-title centered reveal">
                  <div className="eyebrow">
                    <span />
                    {project.isVerified ? "PROJECT AMENITIES" : "FEATURES & AMENITIES"}
                  </div>
                  <h2>
                    {project.isVerified ? (
                      <>Designed Around <em>Better Living.</em></>
                    ) : (
                      <>Thoughtful Details.<br /><em>Lasting Value.</em></>
                    )}
                  </h2>
                </div>
                <p className="reveal">
                  {project.isVerified
                    ? "Amenities planned for everyday comfort, recreation and peace of mind."
                    : "Explore the features and design considerations that shape the project."}
                </p>
              </div>
              <ul
                className={`pd-feature-grid ${project.features.length % 4 && project.features.length % 3 === 0 ? "cols-3" : ""} ${project.features.length % 2 ? "is-odd" : ""}`}
              >
                {project.features.map((feature) => {
                  const Icon = featureIcons[feature.icon];
                  return (
                    <li className="pd-feature reveal" key={feature.title}>
                      <span className="pd-feature-icon">
                        <Icon aria-hidden="true" strokeWidth={1.25} />
                      </span>
                      <h3>{feature.title}</h3>
                      <p>{feature.description}</p>
                    </li>
                  );
                })}
              </ul>
              {!project.isVerified && (
                <p className="pd-features-note reveal">Illustrative features for presentation.</p>
              )}
            </div>
          </section>

          <section id="location" className="section pd-location">
            <div className="container pd-location-grid">
              <div className="pd-location-copy">
                <div className="section-title reveal">
                  <div className="eyebrow">
                    <span />
                    {project.isVerified ? "LOCATION" : "LOCATION & CONNECTIVITY"}
                  </div>
                  <h2>
                    {project.isVerified ? (
                      <>A Location Worth <em>Discovering.</em></>
                    ) : (
                      <>Discover the <em>Neighborhood.</em></>
                    )}
                  </h2>
                </div>
                <p className="body-copy reveal">
                  Explore the location and surroundings of this development.
                </p>
                <dl className="pd-location-list reveal">
                  <div>
                    <dt>Address</dt>
                    <dd>
                      {project.address.lines.map((line) => (
                        <span key={line}>{line}</span>
                      ))}
                    </dd>
                  </div>
                  <div>
                    <dt>Connectivity</dt>
                    <dd>
                      {project.address.connectivity ? (
                        project.address.connectivity.map((location) => <span key={location}>{location}</span>)
                      ) : (
                        "Details to be shared by Ryan Group."
                      )}
                    </dd>
                  </div>
                </dl>
                <div className="pd-location-action reveal">
                  {project.address.mapsUrl ? (
                    <a
                      href={project.address.mapsUrl}
                      target="_blank"
                      rel="noreferrer"
                      className="button golden-button"
                    >
                      {project.isVerified ? "View on Google Maps" : "Get Directions"}{" "}
                      <Navigation aria-hidden="true" className="icon" />
                    </a>
                  ) : (
                    <>
                      <button
                        type="button"
                        className="pd-line-button"
                        disabled
                        aria-describedby="pd-directions-note"
                      >
                        <Navigation aria-hidden="true" /> Get Directions
                      </button>
                      <p id="pd-directions-note">
                        Directions will be available once the project address is confirmed.
                      </p>
                    </>
                  )}
                </div>
              </div>
              <MapPreview project={project} />
            </div>
          </section>

          {project.isVerified && project.pricing && (
            <section className="section re-pricing">
              <div className="container re-pricing-grid">
                <div className="re-pricing-copy reveal">
                  <div className="section-title">
                    <div className="eyebrow">
                      <span />
                      PRICING &amp; APPROVALS
                    </div>
                    <h2>
                      Investment with <em>Confidence.</em>
                    </h2>
                  </div>
                </div>
                <div className="re-pricing-card reveal">
                  <span>Starting Price</span>
                  <strong>{project.pricing.startingPrice}</strong>
                  <div className="re-approvals">
                    {project.pricing.approvals.map((approval) => (
                      <p key={approval}><Check aria-hidden="true" /> {approval}</p>
                    ))}
                  </div>
                </div>
              </div>
            </section>
          )}

          {project.isVerified && (
            <section className="re-eoi">
              <div className="container re-eoi-inner reveal">
                <div>
                  <span className="contact-kicker">EXPRESSION OF INTEREST</span>
                  <h2>
                    Your Next Chapter <em>Starts Here.</em>
                  </h2>
                  <p>
                    Register your interest in {project.name} and receive priority updates on plot
                    availability, pricing, and project details.
                  </p>
                </div>
                <a href={enquiryHref} className="button golden-button">
                  {enquiryLabel} <Arrow />
                </a>
              </div>
            </section>
          )}

          {faqSection}

          {relatedSection}

          {closingSection}
        </main>
        <PageFooter topId="project-top" />
      </div>
    </RevealPage>
  );
}
