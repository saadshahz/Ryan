import { useState, type ReactNode } from "react";
import { Expand, FileText, Navigation } from "lucide-react";
import type { LucideIcon } from "lucide-react";
import { Arrow } from "./PageChrome";
import { Lightbox } from "./ProjectGallery";
import type { FeatureIcon, Project } from "./projectData";

type Props = {
  project: Project;
  enquiryHref: string;
  enquiryLabel: string;
  icons: Record<FeatureIcon, LucideIcon>;
  /** The share button, owned by the detail page. */
  share: ReactNode;
  /** The project gallery, owned by the detail page. */
  gallery: ReactNode;
};

function Title({
  eyebrow,
  children,
  centered = false,
}: {
  eyebrow: string;
  children: ReactNode;
  centered?: boolean;
}) {
  return (
    <div className={`section-title reveal ${centered ? "centered" : ""}`}>
      <div className="eyebrow">
        <span />
        {eyebrow}
      </div>
      <h2>{children}</h2>
    </div>
  );
}

/** A small "proposed" marker, so concepts are never read as completed work. */
function Tag({ children }: { children: ReactNode }) {
  return <span className="sf-tag">{children}</span>;
}

/**
 * Body of the Ryan Signature Farms project page: introduction through the registration call to
 * action, in the order set by the client's brief. The hero, FAQ, related-project carousel and closing
 * banner are shared with the other project pages and rendered by ProjectDetailPage.
 */
export default function SignatureSections({ project, enquiryHref, enquiryLabel, icons, share, gallery }: Props) {
  const farm = project.farm!;
  const [layoutOpen, setLayoutOpen] = useState(false);
  const [drawing, setDrawing] = useState<number | null>(null);
  const { clubhouse, location } = farm;

  return (
    <>
      <section id="overview" className="section pd-overview">
        <div className="container pd-overview-grid">
          <div className="pd-overview-copy">
            <Title eyebrow="ABOUT THE PROJECT">
              {farm.tagline.split(" ").slice(0, -1).join(" ")} <em>{farm.tagline.split(" ").slice(-1)}</em>
            </Title>
            <p className="pd-overview-lead reveal">{project.description}</p>
            <p className="body-copy reveal">{project.secondaryDescription}</p>
            <p className="sf-slogan reveal">{farm.slogan}</p>
            <div className="reveal">{share}</div>
          </div>
          <aside className="pd-specs reveal" aria-labelledby="pd-specs-title">
            <div className="pd-specs-head">
              <h3 id="pd-specs-title">Project Information</h3>
            </div>
            <dl>
              {project.specifications.map(([label, value]) => (
                <div key={label}>
                  <dt>{label}</dt>
                  <dd>{value}</dd>
                </div>
              ))}
            </dl>
          </aside>
        </div>
      </section>

      <section id="highlights" className="section re-highlights sf-highlights">
        <div className="container">
          <div className="re-highlights-grid reveal">
            {project.highlights?.map(([value, label]) => (
              <article className="re-highlight" key={label}>
                <strong>{value}</strong>
                <span>{label}</span>
              </article>
            ))}
          </div>
          <ul className="sf-chips reveal">
            {farm.highlightNotes.map((note) => (
              <li key={note}>{note}</li>
            ))}
          </ul>
          <p className="sf-note reveal">{farm.highlightsNote}</p>
        </div>
      </section>

      <section id="plot-categories" className="section sf-categories">
        <div className="container">
          <Title eyebrow="PLOT CATEGORIES" centered>
            Three Ways to <em>Farm Live.</em>
          </Title>
          <div className="sf-category-grid">
            {farm.plotCategories.map((category, index) => (
              <article className="sf-category reveal" key={category.name}>
                <span className="sf-category-mark" aria-hidden="true">
                  {"I".repeat(index + 1)}
                </span>
                <h3>{category.name}</h3>
                <p>{category.description}</p>
              </article>
            ))}
          </div>
          <p className="sf-note centered reveal">{farm.plotCategoriesNote}</p>
        </div>
      </section>

      <section id="villas" className="section sf-villas">
        <div className="container sf-villa-grid">
          <figure className="sf-villa-image reveal">
            <img src={farm.villa.image.src} alt={farm.villa.image.alt} loading="lazy" decoding="async" />
            <Tag>{farm.villa.badge}</Tag>
          </figure>
          <div className="sf-villa-copy">
            <Title eyebrow="PROPOSED VILLA CONCEPT">
              Villa Living, <em>Reimagined.</em>
            </Title>
            <ul className="sf-points reveal">
              {farm.villa.points.map((point) => (
                <li key={point}>{point}</li>
              ))}
            </ul>
            <p className="sf-note reveal">{farm.villa.note}</p>
          </div>
        </div>
      </section>

      <section id="masterplan" className="section re-masterplan sf-layout">
        <div className="container">
          <div className="re-masterplan-head">
            <Title eyebrow="PROPOSED LAYOUT PLAN">
              A Layout Planned
              <br />
              <em>Around Nature.</em>
            </Title>
            <p className="re-masterplan-note reveal">{farm.layout.note}</p>
          </div>
          <button
            type="button"
            className="re-masterplan-image reveal"
            onClick={() => setLayoutOpen(true)}
            aria-label={`View the ${project.name} proposed layout plan larger`}
          >
            <img src={farm.layout.image.src} alt={farm.layout.image.alt} loading="lazy" decoding="async" />
            <span>
              View Larger <Expand aria-hidden="true" />
            </span>
          </button>
          <p className="re-masterplan-full reveal">
            <a href={farm.layout.image.fullSrc} target="_blank" rel="noopener noreferrer">
              Open the full-resolution layout plan (PNG) <Arrow diagonal />
            </a>
            <a href={farm.layout.image.pdfSrc} target="_blank" rel="noopener noreferrer">
              <FileText aria-hidden="true" className="icon" /> View the original layout plan (PDF)
            </a>
          </p>
          <dl className="sf-facts reveal">
            {farm.layout.facts.map(([label, value]) => (
              <div key={label}>
                <dd>{value}</dd>
                <dt>{label}</dt>
              </div>
            ))}
          </dl>
          <p className="sf-note reveal">{farm.layout.footnote}</p>
          {layoutOpen && (
            <Lightbox
              images={[farm.layout.image]}
              index={0}
              title={`${project.name} · Proposed Layout Plan`}
              onIndex={() => {}}
              onClose={() => setLayoutOpen(false)}
            />
          )}
        </div>
      </section>

      <section id="clubhouse" className="section sf-clubhouse">
        <div className="container">
          <div className="sf-clubhouse-head">
            <Title eyebrow="PROPOSED CLUBHOUSE">
              A Clubhouse at the <em>Heart of It.</em>
            </Title>
            <p className="reveal">{clubhouse.intro}</p>
          </div>
          <div className="sf-clubhouse-images reveal">
            {clubhouse.images.map((item, index) => (
              <figure key={item.src} className={index === 0 ? "is-lead" : undefined}>
                <img src={item.src} alt={item.alt} loading="lazy" decoding="async" />
                {index === 0 && <Tag>Proposed concept</Tag>}
              </figure>
            ))}
          </div>

          <div className="sf-facility-grid">
            <article className="sf-facility reveal">
              <h3>Outdoor &amp; Recreation</h3>
              <ul>
                {clubhouse.outdoor.map((item) => (
                  <li key={item}>{item}</li>
                ))}
              </ul>
            </article>
            {clubhouse.levels.map((level) => (
              <article className="sf-facility reveal" key={level.title}>
                <h3>{level.title}</h3>
                <ul>
                  {level.items.map((item) => (
                    <li key={item}>{item}</li>
                  ))}
                </ul>
              </article>
            ))}
            <article className="sf-facility reveal">
              <h3>Further Facilities Stated by the Developer</h3>
              <ul>
                {clubhouse.additional.map((item) => (
                  <li key={item}>{item}</li>
                ))}
              </ul>
            </article>
          </div>

          <div className="sf-caveats reveal">
            {clubhouse.caveats.map((text) => (
              <p key={text}>{text}</p>
            ))}
          </div>

          <h3 className="sf-subhead reveal">Clubhouse Architectural Drawings</h3>
          <ul className="sf-drawings reveal">
            {clubhouse.drawings.map((item, index) => (
              <li key={item.src}>
                <button
                  type="button"
                  onClick={() => setDrawing(index)}
                  aria-label={`View drawing ${index + 1} larger: ${item.alt}`}
                >
                  <img src={item.src} alt="" loading="lazy" decoding="async" />
                  <span>
                    {["Ground-floor master plan", "Ground-floor plan", "First-floor plan", "Second-floor plan"][index]}
                  </span>
                </button>
              </li>
            ))}
          </ul>
          {drawing !== null && (
            <Lightbox
              images={clubhouse.drawings}
              index={drawing}
              title={`${project.name} · Clubhouse Drawings`}
              onIndex={setDrawing}
              onClose={() => setDrawing(null)}
            />
          )}
        </div>
      </section>

      <section id="plantation" className="section sf-plantation">
        <div className="container sf-plantation-grid">
          <div>
            <Title eyebrow="PLANTATION & ECO-FRIENDLY LIVING">
              Farm Living, <em>Rooted in Nature.</em>
            </Title>
            <p className="body-copy reveal">{farm.plantation.intro}</p>
          </div>
          <div>
            <ul className="sf-plant-list reveal">
              {farm.plantation.items.map((item) => (
                <li key={item}>{item}</li>
              ))}
            </ul>
            <p className="sf-note reveal">{farm.plantation.note}</p>
          </div>
        </div>
      </section>

      <section id="infrastructure" className="section pd-features">
        <div className="container">
          <div className="pd-features-head">
            <Title eyebrow="INFRASTRUCTURE & AMENITIES" centered>
              Planned for Comfort, <em>Built for Peace of Mind.</em>
            </Title>
            <p className="reveal">Project-wide infrastructure planned for the community.</p>
          </div>
          <ul className="pd-feature-grid cols-3">
            {farm.infrastructure.map((feature) => {
              const Icon = icons[feature.icon];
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
        </div>
      </section>

      <section id="entrance" className="section sf-entrance">
        <div className="container sf-entrance-grid">
          <div>
            <Title eyebrow="GRAND ENTRANCE ARCH">
              A Gateway with <em>Presence.</em>
            </Title>
            <p className="body-copy reveal">{farm.entrance.intro}</p>
            <ul className="sf-points reveal">
              {farm.entrance.elements.map((item) => (
                <li key={item}>{item}</li>
              ))}
            </ul>
          </div>
          <div className="sf-entrance-panel reveal" role="note">
            <strong>RYAN SIGNATURE FARMS</strong>
            <span>Final entrance artwork to follow</span>
            <p>{farm.entrance.note}</p>
          </div>
        </div>
      </section>

      <section id="gallery" className="section pd-gallery-section">
        <div className="container">
          {gallery}
          {project.imageNote && <p className="pd-gallery-note">{project.imageNote}</p>}
        </div>
      </section>

      <section id="location" className="section pd-location">
        <div className="container sf-location">
          <div className="sf-location-head">
            <Title eyebrow="LOCATION & CONNECTIVITY">
              Set Near <em>Kanakapura.</em>
            </Title>
            <p className="body-copy reveal">{location.village}</p>
          </div>
          <div className="sf-map reveal">
            <iframe
              title="Map showing the location of Ryan Signature Farms near Chakanahalli, Kanakapura"
              src={location.embedUrl}
              loading="lazy"
              referrerPolicy="no-referrer-when-downgrade"
              allowFullScreen
            />
          </div>
          <div className="sf-location-info">
            <div>
              <h3>Connectivity (approximate, developer-supplied)</h3>
              <ul className="sf-points reveal">
                {location.connectivity.map((item) => (
                  <li key={item}>{item}</li>
                ))}
              </ul>
              <p className="sf-note reveal">{location.note}</p>
            </div>
            <div className="pd-location-action reveal">
              <a href={location.directionsUrl} target="_blank" rel="noreferrer" className="button golden-button">
                Get Directions <Navigation aria-hidden="true" className="icon" />
              </a>
            </div>
          </div>
        </div>
      </section>

      <section id="register" className="re-eoi">
        <div className="container re-eoi-inner reveal">
          <div>
            <span className="contact-kicker">{farm.cta.kicker}</span>
            <h2>
              {farm.cta.heading[0]} <em>{farm.cta.heading[1]}</em>
            </h2>
            <p>{farm.cta.text}</p>
            <p className="sf-cta-note">{farm.cta.disclosure}</p>
          </div>
          <div className="sf-cta-actions">
            <a href={enquiryHref} className="button golden-button">
              {enquiryLabel} <Arrow />
            </a>
          </div>
        </div>
      </section>
    </>
  );
}
