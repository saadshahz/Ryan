import { useState, type ReactNode } from "react";
import { Expand, Navigation } from "lucide-react";
import { Arrow } from "./PageChrome";
import { Lightbox } from "./ProjectGallery";
import type { Project } from "./projectData";

type Props = {
  project: Project;
  enquiryHref: string;
  enquiryLabel: string;
  /** The share button, owned by the detail page. */
  share: ReactNode;
};

function Title({ eyebrow, children, centered = false }: { eyebrow: string; children: ReactNode; centered?: boolean }) {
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

/**
 * Body of the Ryan Dollars Layout page: introduction, highlights, location, layout plan,
 * project vision and the registration call to action.
 * The hero, FAQ, related projects and closing banner are shared and rendered by ProjectDetailPage.
 * It reuses the Signature Farms styles (sf-*) and the Emerald masterplan / EOI styles.
 */
export default function UpcomingSections({ project, enquiryHref, enquiryLabel, share }: Props) {
  const content = project.upcoming!;
  const [layoutOpen, setLayoutOpen] = useState(false);
  const { location, layout, vision, cta } = content;

  return (
    <>
      <section id="overview" className="section pd-overview">
        <div className="container pd-overview-grid">
          <div className="pd-overview-copy">
            <Title eyebrow="ABOUT THE PROJECT">
              An Upcoming Address in <em>Kanakapura.</em>
            </Title>
            <p className="pd-overview-lead reveal">{project.description}</p>
            {project.secondaryDescription && (
              <p className="body-copy reveal">{project.secondaryDescription}</p>
            )}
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
            {content.chips.map((chip) => (
              <li key={chip}>{chip}</li>
            ))}
          </ul>
          <div className="sf-caveats up-status reveal" role="note">
            <p>{content.statusNote}</p>
          </div>
        </div>
      </section>

      <section id="location" className="section pd-location">
        <div className="container sf-location">
          <div className="sf-location-head">
            <Title eyebrow="LOCATION & CONNECTIVITY">
              A City Location, <em>{location.heading}</em>
            </Title>
            <p className="body-copy reveal">{location.address}</p>
          </div>
          <div className="sf-map reveal">
            <iframe
              title="Map showing the location of Ryan Dollars Layout in Kanakapura"
              src={location.embedUrl}
              loading="lazy"
              referrerPolicy="no-referrer-when-downgrade"
              allowFullScreen
            />
          </div>
          <div className="sf-location-info">
            <div>
              <h3>Key location advantage</h3>
              <ul className="sf-points reveal">
                <li>{location.advantage}</li>
              </ul>
              {location.note && <p className="sf-note reveal">{location.note}</p>}
            </div>
            <div className="pd-location-action reveal">
              <a href={location.directionsUrl} target="_blank" rel="noreferrer" className="button golden-button">
                Get Directions <Navigation aria-hidden="true" className="icon" />
              </a>
            </div>
          </div>
        </div>
      </section>

      <section className="section up-location-advantages">
        <div className="container">
          <Title eyebrow="LOCATION ADVANTAGES">KEY LOCATION ADVANTAGES</Title>
          <ul className="up-location-advantages-grid">
            {location.advantages.map(({ name, time }) => (
              <li className="up-location-advantage" key={name}>
                <span>{name}</span>
                <strong>{time}</strong>
              </li>
            ))}
          </ul>
          <p className="up-location-advantages-note">
            Drive times are approximate and may vary with traffic.
          </p>
        </div>
      </section>

      <section id="masterplan" className="section re-masterplan sf-layout up-layout-plan">
        <div className="container">
          <button
            type="button"
            className="re-masterplan-image reveal"
            onClick={() => setLayoutOpen(true)}
            aria-label={`View the ${project.name} layout plan larger`}
          >
            <img src={layout.image.src} alt={layout.image.alt} loading="lazy" decoding="async" />
            <span>
              View Larger <Expand aria-hidden="true" />
            </span>
          </button>
          <p className="re-masterplan-full reveal">
            <a href={layout.image.fullSrc} target="_blank" rel="noopener noreferrer">
              Open the full-resolution layout plan (PNG) <Arrow diagonal />
            </a>
          </p>
          <div className="sf-caveats up-disclaimer reveal" role="note">
            <p>
              <strong>{layout.disclaimer}</strong>
            </p>
          </div>
          {layoutOpen && (
            <Lightbox
              images={[layout.image]}
              index={0}
              title={`${project.name} · Layout Plan`}
              onIndex={() => {}}
              onClose={() => setLayoutOpen(false)}
            />
          )}
        </div>
      </section>

      <section id="vision" className="section sf-plantation up-vision">
        <div className="container sf-plantation-grid">
          <div>
            <Title eyebrow="PROJECT VISION">
              Planned with <em>Care.</em>
            </Title>
            <p className="body-copy reveal">{vision.intro}</p>
            <h3 className="up-subhead reveal">The draft plan indicates</h3>
            <ul className="sf-plant-list reveal">
              {vision.indicated.map((item) => (
                <li key={item}>{item}</li>
              ))}
            </ul>
          </div>
          <div>
            <h3 className="up-subhead reveal">Information to follow</h3>
            <ul className="up-pending reveal">
              {vision.pending.map((item) => (
                <li key={item}>{item}</li>
              ))}
            </ul>
          </div>
        </div>
      </section>

      <section id="register" className="re-eoi">
        <div className="container re-eoi-inner reveal">
          <div>
            <span className="contact-kicker">{cta.kicker}</span>
            <h2>
              {cta.heading[0]} <em>{cta.heading[1]}</em>
            </h2>
            <p>{cta.text}</p>
            {cta.disclosure && <p className="sf-cta-note">{cta.disclosure}</p>}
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
