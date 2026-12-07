import { useEffect } from "react";
import { fitWidth } from "./responsiveImage";
import { PageFooter, PageHeader, RevealPage } from "./PageChrome";

const images = {
  hero: fitWidth("https://images.unsplash.com/photo-1569169513673-2cecbfc943a9?auto=format&fit=crop&w=2200&q=90"),
  closing: fitWidth("https://images.unsplash.com/photo-1757359056339-22968344cce6?auto=format&fit=crop&w=2200&q=90"),
};

const leaders = [
  {
    number: "01",
    name: "AZGHAR AHMED",
    designation: "Founder & Managing Director | RYAN GROUP",
    biography: [
      "Born and raised in Bengaluru, Azghar Ahmed’s entrepreneurial journey is deeply rooted in family values, perseverance and a strong business foundation. His journey traces back to 1986, when his father, Mr. Hajee Basha, established a hardware business in Jayanagar, laying the foundation for a legacy of entrepreneurship that continues to this day.",
      "After completing his Bachelor of Commerce from R.V. University, while actively supporting the family business, Azghar pursued his passion for real estate and embarked on his independent entrepreneurial journey in 2009.",
      "What began with land acquisition, property transactions and residential plot development gradually evolved into construction and real estate development. Driven by determination and a strong belief in his vision, he invested his own resources, including selling personal property to finance his early ventures.",
      "With over 15 years of industry experience and more than 20 successfully developed buildings, Azghar has steadily transformed his entrepreneurial vision into a growing real estate enterprise. From developing individual residential buildings to establishing larger residential layouts on his own lands, his approach has consistently focused on creating valuable opportunities for customers to build their dream homes.",
      "His leadership is guided by a simple yet powerful philosophy: Quality Over Quantity, with Customer Satisfaction at the Forefront.",
      "As the driving force behind RYAN GROUP, his vision is to expand the organisation’s horizons, pursue larger development opportunities and establish a respected name in the real estate industry — building a legacy defined by integrity, quality and enduring trust.",
    ],
  },
  {
    number: "02",
    name: "AZIZ AHMED",
    designation: "Director | Business Leadership | RYAN GROUP",
    biography: [
      "With a strong academic foundation in business administration and a keen interest in entrepreneurship, Aziz Ahmed completed his Bachelor of Business Administration (BBA – General) from Jain University, Lalbagh Road, Bengaluru.",
      "His association with the family business began during his college years, where he developed an early understanding of business operations, real estate development and organisational management. What started as an academic interest gradually evolved into an active leadership role within RYAN GROUP.",
      "Over the years, Aziz has taken on key responsibilities across the organisation, contributing to critical business functions including finance, development, operations and strategic management. His involvement reflects a practical understanding of business growth, operational efficiency and the importance of building a sustainable organisation.",
      "With a forward-looking approach and a strong commitment to business excellence, Aziz aims to strengthen the group’s operational foundation, drive responsible growth and create opportunities for long-term expansion.",
      "His vision is to position RYAN GROUP as a distinguished and recognised brand in the industry — one that consistently stands for reliability, quality, professionalism and trust.",
    ],
  },
  {
    number: "03",
    name: "RIYAN AHMED",
    designation: "Director | Business Leadership | RYAN GROUP",
    biography: [
      "A commerce graduate with a specialisation in Finance and Analytics, Riyan Ahmed completed his B.Com (Honours) from Jain University, Jayanagar, Bengaluru. His journey with RYAN GROUP began during his undergraduate years, initially developing an interest in ongoing construction activities before gradually becoming an integral part of the organisation.",
      "With a strong inclination towards business strategy, brand development and innovation, Riyan has taken responsibility for several key functions within the group. He currently oversees marketing, sales, documentation, development coordination and staff management, contributing to the organisation’s overall growth and business direction.",
      "Combining his academic understanding of finance and analytics with a keen interest in market positioning and brand building, he brings a contemporary perspective to the group’s evolving business landscape.",
      "His approach centres on strengthening the brand’s identity, enhancing customer engagement, streamlining business processes and identifying new opportunities for growth.",
      "Riyan envisions transforming RYAN GROUP into a distinguished name in the real estate and development industry — a brand that becomes synonymous with excellence, transparency, innovation and unwavering customer trust.",
    ],
  },
];

const journeyParagraphs = [
  "The journey of RYAN began in 2010, evolving from an entrepreneurial identity into a broader business vision. In 2024, this vision took a significant step forward with the establishment of RYAN SHELTERS LLP, marking the beginning of a formal corporate structure under the group.",
  "Envisioned as a parent organisation, RYAN GROUP brings together diverse business interests, ventures and strategic partnerships under one unified identity. Its business philosophy extends beyond individual developments, embracing opportunities for collaboration with landowners, investors and strategic partners to undertake independent ventures and joint developments under distinct business identities while remaining aligned with the group’s broader vision.",
  "With its operations centred in Bengaluru and surrounding regions, RYAN GROUP continues to explore emerging markets, new development opportunities and strategic business avenues.",
  "At its foundation, the group is built on five core principles: Trust, Quality, Transparency, Accountability and Customer Satisfaction.",
  "From clear documentation and transparent transactions to a commitment to delivering lasting value, every endeavour reflects the group’s belief that successful businesses are built not merely through projects, but through relationships, credibility and consistency.",
  "As RYAN GROUP continues to grow, its ambition remains firmly rooted in creating meaningful developments, building enduring partnerships and establishing a legacy that future generations can take pride in.",
];

const principles = ["Trust", "Quality", "Transparency", "Accountability", "Customer Satisfaction"];

function AboutPage() {
  useEffect(() => {
    document.title = "About Ryan Group | The Signature of Excellence";
  }, []);

  return (
    <RevealPage>
      <div className="site about-page">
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
              <div className="hero-eyebrow">RYAN GROUP</div>
              <h1>
                A FOUNDATION OF QUALITY
                <br />
                <em>A VISION FOR TOMORROW</em>
              </h1>
            </div>
          </section>

          <section id="leadership" className="section about-leadership-section">
            <div className="container">
              <div className="section-title centered reveal">
                <div className="eyebrow">
                  <span />
                  RYAN GROUP
                </div>
                <h2>
                  THE PEOPLE <em>BEHIND THE LEGACY</em>
                </h2>
              </div>
              <div className="about-leadership-list">
                {leaders.map((leader) => (
                  <article className="about-leader reveal" key={leader.number}>
                    <div className="about-leader-identity">
                      <div className="about-leader-index">
                        <span>{leader.number}</span>
                        <i />
                        <span>LEADERSHIP</span>
                      </div>
                      <h3>{leader.name}</h3>
                      <p className="about-leader-designation">{leader.designation}</p>
                    </div>
                    <div className="about-leader-biography">
                      {leader.biography.map((paragraph, index) => (
                        <p key={`${leader.number}-${index}`}>{paragraph}</p>
                      ))}
                    </div>
                  </article>
                ))}
              </div>
            </div>
          </section>

          <section className="section about-journey-section">
            <div className="container">
              <div className="section-title light about-journey-heading reveal">
                <div className="eyebrow">
                  <span />
                  RYAN GROUP
                </div>
                <h2>THE RYAN GROUP JOURNEY</h2>
                <p className="about-journey-subtitle">A Vision That Continues to Grow</p>
              </div>
              <div className="about-journey-layout">
                <div className="about-journey-copy">
                  {journeyParagraphs.map((paragraph, index) => (
                    <p className="reveal" key={index}>
                      {paragraph}
                    </p>
                  ))}
                </div>
                <aside className="about-principles">
                  <div className="eyebrow light">
                    <span />
                    CORE PRINCIPLES
                  </div>
                  <ol className="about-principles-list">
                    {principles.map((principle, index) => (
                      <li className="about-principle" key={principle}>
                        <span>{String(index + 1).padStart(2, "0")}</span>
                        <h3>{principle}</h3>
                      </li>
                    ))}
                  </ol>
                </aside>
              </div>
            </div>
          </section>

          <section
            className="about-closing"
            style={{ backgroundImage: `url(${images.closing})` }}
          >
            <div className="about-closing-overlay" />
            <div className="container about-closing-content reveal">
              <div className="hero-eyebrow">RYAN GROUP</div>
              <h2>
                THE SIGNATURE OF
                <br />
                <em>EXCELLENCE.</em>
              </h2>
            </div>
          </section>
        </main>
        <PageFooter topId="about-top" />
      </div>
    </RevealPage>
  );
}

export default AboutPage;
