import { signatureFarms } from "./signatureFarmsData";
import { dollarsLayout } from "./dollarsLayoutData";
/*
 * Central project data for the project detail pages (/projects/:slug).
 *
 * Only two projects are public: Ryan Emerald Valley and Ryan Signature Farms. Ryan Heights and Ryan Grand
 * Residency (placeholder data) were retired from the active list at the client's request; their old
 * routes redirect to /projects (see retiredProjectSlugs) and the data is still in git history.
 *
 * Ryan Emerald Valley (isVerified) uses project information supplied by Ryan Group and its own
 * renders and replacement masterplan from public/emerald/.
 *
 * Ryan Signature Farms (isVerified, farm) is built from the developer's marketing brief; its content lives in
 * signatureFarmsData.ts and its assets in public/signature/.
 */

export type ProjectImage = {
  src: string;
  alt: string;
  /** Gallery videos: `src` is the poster image and `video` the file played in the viewer. */
  video?: {
    src: string;
    type: string;
    title: string;
    /** Frame shape, e.g. "9 / 16" for portrait films; reserves the player size before loading. */
    aspectRatio?: string;
  };
};

export type FeatureIcon =
  | "architecture"
  | "planning"
  | "quality"
  | "layout"
  | "design"
  | "detail"
  | "living"
  | "sustainable"
  | "landscape"
  | "temple"
  | "fitness"
  | "cctv"
  | "senior"
  | "games"
  | "entrance"
  | "roads"
  | "security"
  | "lighting"
  | "walking"
  | "pool"
  | "guestroom"
  | "entertainment"
  | "firecamp"
  | "badminton"
  | "farmhouse";

export type ProjectFeature = { icon: FeatureIcon; title: string; description: string };
export type ProjectFaq = { question: string; answer: string };

/** Extra, brief-driven sections for the farm-villa project page (see SignatureSections.tsx). */
export type FarmContent = {
  tagline: string;
  slogan: string;
  /** Short chips under the numeric highlights. */
  highlightNotes: string[];
  plotCategories: { name: string; description: string }[];
  plotCategoriesNote: string;
  villa: { image: ProjectImage; badge: string; points: string[]; note: string };
  layout: {
    image: ProjectImage & { fullSrc: string; pdfSrc: string };
    note: string;
    facts: [label: string, value: string][];
  };
  clubhouse: {
    intro: string;
    images: ProjectImage[];
    drawings: ProjectImage[];
    outdoor: string[];
    levels: { title: string; items: string[] }[];
  };
  plantation: { items: string[] };
  infrastructure: ProjectFeature[];
  entrance: { intro: string; elements: string[]; note: string };
  location: {
    village: string;
    latitude: number;
    longitude: number;
    embedUrl: string;
    directionsUrl: string;
    connectivity: string[];
    note: string;
  };
  cta: { kicker: string; heading: [string, string]; text: string; disclosure: string };
};

/** Additional page content for Ryan Dollars Layout (see UpcomingSections.tsx). */
export type UpcomingContent = {
  chips: string[];
  statusNote: string;
  location: {
    heading: string;
    address: string;
    advantage: string;
    advantages: { name: string; time: string }[];
    embedUrl: string;
    directionsUrl: string;
    note: string;
  };
  layout: {
    image: ProjectImage & { fullSrc: string };
    disclaimer: string;
  };
  vision: { intro: string; indicated: string[]; pending: string[] };
  cta: { kicker: string; heading: [string, string]; text: string; disclosure: string };
};

export type Project = {
  slug: string;
  number: string;
  name: string;
  /** Short label used for the hero eyebrow, e.g. "Residential Project". */
  category: string;
  projectType: string;
  location: string;
  status: string;
  summary: string;
  description: string;
  secondaryDescription: string;
  heroImage: string;
  cardImage: ProjectImage;
  /** Main image in the projects carousel. Defaults to the first gallery image. */
  carouselImage?: ProjectImage;
  /** Carousel image selection and fit for artwork that differs from the project card image. */
  carouselFit?: "contain" | "cover";
  galleryImages: ProjectImage[];
  specifications: [label: string, value: string][];
  features: ProjectFeature[];
  /** True for projects whose details are confirmed by Ryan Group (no placeholder labels). */
  isVerified?: boolean;
  /** Label on the project image in the carousel, e.g. "EOI Open". Defaults to "Featured Project". */
  badge?: string;
  /** Label for the enquiry call to action, e.g. "Register Your Interest". */
  enquiryLabel?: string;
  /** Note shown under the gallery, e.g. that images are artist’s impressions. */
  imageNote?: string;
  subtitle?: string;
  presentedBy?: string;
  developedBy?: string;
  highlights?: [label: string, value: string][];
  plotDimensions?: string[];
  masterplan?: ProjectImage & {
    /** Higher-resolution file for close inspection. */
    fullSrc: string;
    /** Caption such as "Draft masterplan dated 18.11.2025". */
    note: string;
  };
  amenities?: ProjectFeature[];
  pricing?: {
    startingPrice: string;
    approvals: string[];
  };
  address: {
    lines: string[];
    connectivity?: string[];
    /** Only set once a verified address exists; enables "Get Directions". */
    mapsUrl?: string;
    /** Google Maps embed for the live map on the detail page; the illustrative preview shows without it. */
    embedUrl?: string;
  };
  faqs: ProjectFaq[];
  /** Present only for Ryan Signature Farms; switches the detail page to the farm-villa layout. */
  farm?: FarmContent;
  /** Present only for upcoming projects such as Ryan Dollars Layout. */
  upcoming?: UpcomingContent;
  /** "contain" for cards whose image is a drawing, so annotations are not cropped. */
  cardFit?: "contain";
};

const EMERALD_RERA_NUMBER = "PRM/KA/RERA/1270/305/PR/100426/008580";

/** Ryan Emerald Valley assets live in public/emerald/ (web-sized copies in public/emerald/web/). */
const emeraldAsset = (file: string) => `${import.meta.env.BASE_URL}emerald/${encodeURI(file)}`;

export const projects: Project[] = [
  {
    slug: "ryan-emerald-valley",
    number: "03",
    name: "Ryan Emerald Valley",
    category: "Residential Plot",
    projectType: "Residential Plot",
    location: "Sathanur, Kanakapura",
    status: "Open for EOI",
    summary:
      "A thoughtfully planned 9.25-acre residential plot development offering 151 premium residential plots in Sathanur, Kanakapura.",
    description:
      "Ryan Emerald Valley is an exclusive residential plot development presented by Ryan Group and developed by Ryan Buildtech. Spread across 9.25 acres, the development features 151 premium residential plots, offering an opportunity to build a dream home in a thoughtfully planned residential environment.",
    secondaryDescription:
      "Located at Sathanur, Kanakapura, the project combines comfortable living, planned infrastructure, and investment potential. Every detail is conceived to support a balanced residential community.",
    heroImage: emeraldAsset("WhatsApp Image 2026-12-03 at 7.12.49 AM (1).jpeg"),
    cardImage: {
      src: emeraldAsset("WhatsApp Image 2026-12-03 at 7.12.49 AM (1).jpeg"),
      alt: "Artist’s impression of the Ryan Emerald Valley entrance arch",
    },
    galleryImages: [
      {
        src: emeraldAsset("WhatsApp Image 2026-12-03 at 7.12.49 AM (1).jpeg"),
        alt: "Artist’s impression of the grand entrance arch at Ryan Emerald Valley, with the gated entry road and security cabin",
      },
      {
        src: emeraldAsset("WhatsApp Image 2026-12-03 at 7.12.49 AM (2).jpeg"),
        alt: "Artist’s impression of an aerial view of Ryan Emerald Valley, showing the numbered plots, internal roads and landscaped parks",
      },
      {
        src: emeraldAsset("web/aerial-view-cover-1200.jpg"),
        alt: "Ryan Emerald Valley project film: amenities and lifestyle",
        video: {
          // Cropped and trimmed copy of "Video 1.mp4" (third-party phone number and website removed).
          src: emeraldAsset("web/film-1-clean.mp4"),
          type: "video/mp4",
          aspectRatio: "720 / 1216",
          title: "Project Film · Amenities & Lifestyle",
        },
      },
      {
        src: emeraldAsset("web/entrance-arch-cover-1200.jpg"),
        alt: "Ryan Emerald Valley project film: entrance, plots and surroundings",
        video: {
          // Cropped, trimmed and web-optimised copy of "video 2.mp4" (third-party phone number and
          // website removed). The 20 MB original stays untouched in public/emerald/.
          src: emeraldAsset("web/film-2-clean.mp4"),
          type: "video/mp4",
          aspectRatio: "720 / 1216",
          title: "Project Film · Entrance, Plots & Surroundings",
        },
      },
      {
        src: emeraldAsset("WhatsApp Image 2026-12-03 at 7.12.51 AM.jpeg"),
        alt: "Ryan Emerald Valley project masterplan showing plot layout, roads, parks and amenity zones",
      },
      {
        src: emeraldAsset("WhatsApp Image 2026-12-03 at 7.12.45 AM.jpeg"),
        alt: "Artist’s impression of a landscaped play area and garden pathways",
      },
      {
        src: emeraldAsset("WhatsApp Image 2026-12-03 at 7.12.46 AM (1).jpeg"),
        alt: "Artist’s impression of a landscaped water feature and pedestrian bridge in a garden setting",
      },
      {
        src: emeraldAsset("WhatsApp Image 2026-12-03 at 7.12.46 AM.jpeg"),
        alt: "Artist’s impression of a clubhouse and landscaped grounds beside a water feature",
      },
      {
        src: emeraldAsset("WhatsApp Image 2026-12-03 at 7.12.47 AM (1).jpeg"),
        alt: "Artist’s impression of landscaped villa plots and a garden pathway",
      },
      {
        src: emeraldAsset("WhatsApp Image 2026-12-03 at 7.12.47 AM.jpeg"),
        alt: "Artist’s impression of landscaped community gardens and outdoor recreation areas",
      },
      {
        src: emeraldAsset("WhatsApp Image 2026-12-03 at 7.12.48 AM (1).jpeg"),
        alt: "Artist’s impression of an outdoor dining pavilion surrounded by gardens",
      },
      {
        src: emeraldAsset("WhatsApp Image 2026-12-03 at 7.12.48 AM.jpeg"),
        alt: "Artist’s impression of a clubhouse set among landscaped grounds",
      },
      {
        src: emeraldAsset("WhatsApp Image 2026-12-03 at 7.12.50 AM (1).jpeg"),
        alt: "Artist’s impression of a landscaped outdoor dining area",
      },
      {
        src: emeraldAsset("WhatsApp Image 2026-12-03 at 7.12.50 AM.jpeg"),
        alt: "Artist’s impression of a contemporary villa entrance framed by gardens",
      },
      {
        src: emeraldAsset("WhatsApp Image 2026-12-03 at 7.12.51 AM (1).jpeg"),
        alt: "Artist’s impression of a landscaped recreation lawn and pavilion",
      },
      {
        src: emeraldAsset("WhatsApp Image 2026-12-03 at 7.12.52 AM (1).jpeg"),
        alt: "Artist’s impression of a contemporary villa and swimming pool",
      },
      {
        src: emeraldAsset("WhatsApp Image 2026-12-03 at 7.12.52 AM.jpeg"),
        alt: "Artist’s impression of a landscaped children’s play area",
      },
      {
        src: emeraldAsset("WhatsApp Image 2026-12-03 at 7.12.53 AM (1).jpeg"),
        alt: "Artist’s impression of the Ryan Emerald Valley entrance arch amid trees",
      },
      {
        src: emeraldAsset("WhatsApp Image 2026-12-03 at 7.12.53 AM.jpeg"),
        alt: "Artist’s impression of a contemporary villa exterior with garden landscaping",
      },
      {
        src: emeraldAsset("WhatsApp Image 2026-12-03 at 7.12.54 AM (1).jpeg"),
        alt: "Artist’s impression of a modern villa beside a landscaped swimming pool",
      },
      {
        src: emeraldAsset("WhatsApp Image 2026-12-03 at 7.12.54 AM (2).jpeg"),
        alt: "Artist’s impression of a wide, tree-lined internal road",
      },
      {
        src: emeraldAsset("WhatsApp Image 2026-12-03 at 7.12.54 AM.jpeg"),
        alt: "Artist’s impression of a landscaped courtyard with a water feature",
      },
      {
        src: emeraldAsset("WhatsApp Image 2026-12-03 at 7.12.55 AM (1).jpeg"),
        alt: "Artist’s impression of a garden pavilion and landscaped lawn",
      },
      {
        src: emeraldAsset("WhatsApp Image 2026-12-03 at 7.12.55 AM.jpeg"),
        alt: "Artist’s impression of a gazebo within landscaped gardens",
      },
      {
        src: emeraldAsset("WhatsApp Image 2026-12-03 at 7.12.56 AM (1).jpeg"),
        alt: "Artist’s impression of an indoor lounge with contemporary seating",
      },
      {
        src: emeraldAsset("WhatsApp Image 2026-12-03 at 7.12.56 AM (2).jpeg"),
        alt: "Artist’s impression of a landscaped garden pavilion and seating area",
      },
      {
        src: emeraldAsset("WhatsApp Image 2026-12-03 at 7.12.56 AM.jpeg"),
        alt: "Artist’s impression of an indoor games and entertainment room",
      },
    ],
    specifications: [
      ["Presented By", "Ryan Group"],
      ["Developed By", "Ryan Buildtech"],
      ["Project Type", "Residential Plot"],
      ["Location", "Sathanur, Kanakapura"],
      ["Total Area", "9.25 Acres"],
      ["Total Plots", "151 Premium Residential Plots"],
      ["Plot Dimensions", "30 × 40, 30 × 45, 30 × 50, 40 × 60, Odd Size"],
      ["Launch Price", "From ₹2,850 per sq. ft."],
      ["Approvals", "BMRDA & RERA Approved"],
      ["RERA Registration No.", EMERALD_RERA_NUMBER],
      ["Current Status", "Open for EOI"],
    ],
    features: [
      { icon: "landscape", title: "Beautifully Landscaped Parks & Gardens", description: "Landscaped green spaces for everyday recreation and relaxation." },
      { icon: "temple", title: "Dedicated Sai Baba Temple", description: "A dedicated temple within the planned community." },
      { icon: "fitness", title: "Outdoor Fitness Centre", description: "An outdoor fitness area for an active lifestyle." },
      { icon: "cctv", title: "24/7 CCTV Surveillance", description: "Continuous CCTV surveillance across the development." },
      { icon: "senior", title: "Dedicated Senior Citizens' Park", description: "A dedicated park for senior residents." },
      { icon: "games", title: "Indoor Games Area", description: "A sheltered indoor space for games and recreation." },
      { icon: "entrance", title: "Grand Entrance Arch", description: "A distinguished entrance arch welcoming residents and visitors." },
      { icon: "roads", title: "Wide, Tree-Lined Roads", description: "Wide internal roads planned with tree-lined edges." },
      { icon: "security", title: "24/7 Security", description: "Round-the-clock security for residents." },
    ],
    carouselImage: {
      src: emeraldAsset("WhatsApp Image 2026-12-03 at 7.12.49 AM (2).jpeg"),
      alt: "Aerial photograph of Ryan Emerald Valley showing the plotted development",
    },
    isVerified: true,
    badge: "EOI Open",
    enquiryLabel: "Register Your Interest",
    imageNote: "Project images are artist’s impressions. The masterplan is shown as supplied; its approval status has not been confirmed.",
    subtitle: "A New Address for a Better Tomorrow.",
    presentedBy: "Ryan Group",
    developedBy: "Ryan Buildtech",
    highlights: [
      ["9.25 Acres", "Total Development Area"],
      ["151", "Premium Residential Plots"],
      ["5", "Plot Dimension Options"],
      ["₹2,850", "Starting Price per Sq. Ft."],
    ],
    plotDimensions: ["30 × 40", "30 × 45", "30 × 50", "40 × 60", "Odd Size"],
    masterplan: {
      src: emeraldAsset("WhatsApp Image 2026-12-03 at 7.12.51 AM.jpeg"),
      fullSrc: emeraldAsset("WhatsApp Image 2026-12-03 at 7.12.51 AM.jpeg"),
      alt: "Ryan Emerald Valley project masterplan showing plot layout, internal roads, parks, civic amenity area and amenity zones",
      note: "Project masterplan · Approval status not specified",
    },
    pricing: {
      startingPrice: "₹2,850 per sq. ft. onwards",
      approvals: ["BMRDA Approved", "RERA Approved"],
    },
    address: {
      lines: ["Ryan Emerald Valley", "Sathanur, Kanakapura"],
      connectivity: [
        "Saketh Mother Teresa School – 2.3 Km",
        "Govt ITI Doddalahalli – 11.8 Km",
        "National Highway 948 – 200 meters",
        "Channapatna Railway Station – 29.6 Km",
        "Mysore Airport – 85.8 Km",
      ],
      // Client-provided Google Maps location (authoritative reference for this project only).
      mapsUrl: "https://www.google.com/maps?q=F825+PG+Ryan+emerald+valley,+Sathanur,+Karnataka+562126&ftid=0x3baef900724d272f:0xb3b5498097827c82",
      embedUrl: "https://www.google.com/maps?q=F825+PG+Ryan+emerald+valley,+Sathanur,+Karnataka+562126&output=embed",
    },
    faqs: [
      { question: "Where is Ryan Emerald Valley located?", answer: "Ryan Emerald Valley is located at Sathanur, Kanakapura." },
      { question: "Who is developing the project?", answer: "Ryan Emerald Valley is presented by Ryan Group and developed by Ryan Buildtech." },
      { question: "How large is the development?", answer: "The development spans 9.25 acres." },
      { question: "How many residential plots are available in the project?", answer: "The project comprises 151 premium residential plots." },
      { question: "What plot dimensions are offered?", answer: "The plot dimension options are 30 × 40, 30 × 45, 30 × 50, 40 × 60 and Odd Size." },
      { question: "What is the starting price?", answer: "The launch price starts from ₹2,850 per sq. ft. onwards." },
      { question: "What approvals does the project have?", answer: "The project is BMRDA and RERA approved." },
      { question: "Is EOI collection currently open?", answer: "Yes. Expression of Interest (EOI) collection is currently open. Use the Register Your Interest form to receive priority updates on plot availability, pricing and project details." },
    ],
  },
  signatureFarms,
  dollarsLayout,
];

/** Old project routes that now redirect to /projects. */
export const retiredProjectSlugs = ["ryan-heights", "ryan-grand-residency"];

export const projectPath = (slug: string) => `/projects/${slug}`;

/** Contact page enquiry form with this project preselected. */
export const projectEnquiryPath = (project: Project, plotSize?: string) =>
  `/contacts?project=${encodeURIComponent(project.slug)}${
    plotSize ? `&plot=${encodeURIComponent(plotSize)}` : ""
  }#enquiry-form`;

export const findProject = (slug: string) => projects.find((project) => project.slug === slug);
