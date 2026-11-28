import type { Project } from "./projectData";

/*
 * Ryan Dollars Layout: an UPCOMING residential plotted development at the preliminary planning stage.
 * Source: "RYAN DOLLARS LAYOUT.pdf" (preliminary project brief) and the architect's draft layout drawing
 * embedded in it. Nothing here is invented: no plot counts, dimensions, prices, availability, amenities,
 * landmarks or travel times are stated, and BMRDA / RERA are described only as intended, never as granted.
 *
 * MAP PIN: the coordinates below are the ones supplied by the client (from the Google Maps short link) and
 * are IDENTICAL to the Ryan Signature Farms pin. They have not been verified for this site, so change
 * LATITUDE / LONGITUDE here once the real pin is confirmed. Everything else (embed URL, directions link)
 * follows from these two values.
 */
const asset = (file: string) => `${import.meta.env.BASE_URL}dollars/${encodeURI(file)}`;

const LATITUDE = 12.5483665;
const LONGITUDE = 77.4091922;

const layoutAlt =
  "Architect's proposed draft residential layout plan for Ryan Dollars Layout, showing the plot arrangement, 9 m wide roads, park area, civic amenity area, key plan and land-use schedule";

export const dollarsLayout: Project = {
  slug: "ryan-dollars-layout",
  number: "03",
  name: "Ryan Dollars Layout",
  category: "Upcoming Project",
  projectType: "Premium Residential Plotted Development",
  location: "Kanakapura Main City, Karnataka",
  status: "Upcoming Project – Preliminary Planning Stage",
  summary:
    "An upcoming residential plotted development by Ryan Group in Kanakapura Main City, immediately adjacent to the Kanakapura Bypass Highway.",
  description:
    "Introducing Ryan Dollars Layout, an upcoming residential plotted development by Ryan Group in the heart of Kanakapura Main City. Located immediately adjacent to the Kanakapura Bypass Highway, the proposed development is planned to offer residential plots within an accessible city location.",
  secondaryDescription:
    "With its planning currently underway, further project details will be announced as the architect and developer release the next stage of information.",
  // No project photography exists yet: the page uses a plain navy hero and the layout drawing as the card image.
  heroImage: "",
  cardImage: { src: asset("web/layout-plan-card-1200.jpg"), alt: layoutAlt },
  carouselImage: { src: asset("web/layout-plan-card-1200.jpg"), alt: layoutAlt },
  cardFit: "contain",
  galleryImages: [{ src: asset("web/layout-plan-2800.jpg"), alt: layoutAlt }],
  specifications: [
    ["Presented & Developed By", "Ryan Group"],
    ["Project Type", "Premium Residential Plotted Development"],
    ["Project Status", "Upcoming Project – Preliminary Planning Stage"],
    ["Land Extent", "1.1634 hectares (2 acres 35.0 guntas)"],
    ["Survey Numbers", "648/1 and 647/1"],
    ["Village", "Kanakapura Village"],
    ["Hobli", "Kasaba Hobli"],
    ["Taluk", "Kanakapura Taluk"],
    ["District", "Bengaluru South District"],
    ["Location", "Kanakapura Main City, Karnataka"],
    ["Connectivity", "Immediately adjacent to Kanakapura Bypass Highway"],
    ["Pricing", "Not yet shared"],
    ["Approvals", "BMRDA approval and RERA registration are intended; project-specific documents are not yet issued"],
  ],
  features: [],
  isVerified: true,
  badge: "Upcoming Project",
  enquiryLabel: "Register Your Interest",
  subtitle: "The Signature of Excellence.",
  presentedBy: "Ryan Group",
  developedBy: "Ryan Group",
  highlights: [
    ["1.1634 ha", "Land Extent"],
    ["2 Acres 35.0 Guntas", "Equivalent Extent"],
    ["648/1 & 647/1", "Survey Numbers"],
    ["Kanakapura", "Main City Location"],
  ],
  address: {
    lines: ["Kanakapura Main City", "Karnataka, India"],
    mapsUrl: `https://www.google.com/maps/dir/?api=1&destination=${LATITUDE},${LONGITUDE}`,
  },
  faqs: [
    {
      question: "What is Ryan Dollars Layout?",
      answer:
        "Ryan Dollars Layout is an upcoming residential plotted development by Ryan Group in Kanakapura Main City. It is at a preliminary planning stage.",
    },
    {
      question: "Where is it located?",
      answer:
        "The proposed site is in Kanakapura Main City, Karnataka, immediately adjacent to the Kanakapura Bypass Highway. The land is at Survey Nos. 648/1 and 647/1, Kanakapura Village, Kasaba Hobli, Kanakapura Taluk, Bengaluru South District.",
    },
    {
      question: "Who is developing the project?",
      answer: "Ryan Dollars Layout is presented and developed by Ryan Group.",
    },
    {
      question: "How large is the site?",
      answer: "The architect's draft plan states an extent of 1.1634 hectares, which is 2 acres 35.0 guntas.",
    },
    {
      question: "Is the layout plan final?",
      answer:
        "No. The layout plan on this page is the architect's preliminary draft, issued for demarcation and development purposes only. It is subject to architectural revisions and applicable approvals.",
    },
    {
      question: "How many plots are there, and what sizes are they?",
      answer:
        "Plot numbers, dimensions and inventory will be confirmed once the architect releases the final layout, so none are announced here.",
    },
    {
      question: "What is the price?",
      answer: "Pricing has not been shared yet. Register your interest to hear when it is announced.",
    },
    {
      question: "Is the project BMRDA approved or RERA registered?",
      answer:
        "Not yet. The developer intends the project to obtain BMRDA approval and RERA registration, but the project-specific approval and registration documents have not been issued. This page will be updated once they are.",
    },
    {
      question: "Can I book a plot or register a sale now?",
      answer:
        "Booking and registration details have not been announced. Please register your interest and the Ryan Group team will share updates as the project progresses.",
    },
    {
      question: "How far is the site from nearby landmarks?",
      answer:
        "Verified distances and travel times have not been supplied yet, so none are stated. The confirmed location advantage is that the site is immediately adjacent to the Kanakapura Bypass Highway.",
    },
  ],
  upcoming: {
    chips: [
      "Residential plotted development",
      "Immediately adjacent to Kanakapura Bypass Highway",
      "Planning currently underway",
    ],
    statusNote:
      "Upcoming Project – Preliminary Planning Stage. BMRDA approval and RERA registration are intended for this project. Project-specific approval and registration documents have not been issued, so the project is not presented as approved or registered.",
    location: {
      heading: "Kanakapura Main City.",
      address: "Kanakapura Main City, Karnataka, India",
      advantage: "Immediately adjacent to the Kanakapura Bypass Highway",
      embedUrl: `https://www.google.com/maps?q=${LATITUDE},${LONGITUDE}&output=embed`,
      directionsUrl: `https://www.google.com/maps/dir/?api=1&destination=${LATITUDE},${LONGITUDE}`,
      note: "Verified distances, travel times and nearby landmarks will be added once the developer supplies them.",
    },
    layout: {
      image: {
        src: asset("web/layout-plan-2800.jpg"),
        fullSrc: asset("layout-plan-full.png"),
        alt: layoutAlt,
        note: "Architect's draft · Preliminary",
      },
      title: "Proposed Draft Residential Layout Plan – For Demarcation and Development Purpose Only",
      extent: "1.1634 hectares (2 acres 35.0 guntas) · Sy. Nos. 648/1 and 647/1 · Kanakapura Village, Kasaba Hobli, Kanakapura Taluk, Bengaluru South District",
      disclaimer:
        "Preliminary layout plan for demarcation and development purposes only. Subject to architectural revisions and applicable approvals.",
    },
    vision: {
      intro:
        "Planning is under way. The architect's draft plan indicates the elements below; the final plan and the details that follow it will be shared as they are released.",
      indicated: ["Residential plots", "Civic amenity area", "Park and open space", "Road network"],
      pending: [
        "Final layout plan, plot boundaries and plot inventory",
        "Plot dimensions and any category-wise classification",
        "Amenity details, park and civic-amenity plans",
        "Entrance arch, landscaping and infrastructure design",
        "Approval and RERA registration particulars, once issued",
        "Pricing, booking process and registration timelines",
        "Verified landmarks and travel times",
      ],
    },
    cta: {
      kicker: "REGISTER YOUR INTEREST",
      heading: ["Interested in", "Ryan Dollars Layout?"],
      text: "Register your interest to receive future project updates.",
      disclosure:
        "Pricing, plot details, approvals and the booking process have not been announced. No offers or bookings are being taken on this page.",
    },
  },
};
