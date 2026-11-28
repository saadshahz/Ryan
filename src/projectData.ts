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
 * renders and draft masterplan from public/emerald/.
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
  | "walking";

export type ProjectFeature = { icon: FeatureIcon; title: string; description: string };
export type ProjectFaq = { question: string; answer: string };

/** Extra, brief-driven sections for the farm-villa project page (see SignatureSections.tsx). */
export type FarmContent = {
  tagline: string;
  slogan: string;
  /** Short chips under the numeric highlights. */
  highlightNotes: string[];
  highlightsNote: string;
  plotCategories: { name: string; description: string }[];
  plotCategoriesNote: string;
  villa: { image: ProjectImage; badge: string; points: string[]; note: string };
  layout: {
    image: ProjectImage & { fullSrc: string; pdfSrc: string };
    note: string;
    facts: [label: string, value: string][];
    footnote: string;
  };
  clubhouse: {
    intro: string;
    images: ProjectImage[];
    drawings: ProjectImage[];
    outdoor: string[];
    levels: { title: string; items: string[] }[];
    additional: string[];
    caveats: string[];
  };
  plantation: { intro: string; items: string[]; note: string };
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

/** Page content for an upcoming, preliminary-stage project (see UpcomingSections.tsx). */
export type UpcomingContent = {
  chips: string[];
  statusNote: string;
  location: {
    heading: string;
    address: string;
    advantage: string;
    embedUrl: string;
    directionsUrl: string;
    note: string;
  };
  layout: {
    image: ProjectImage & { fullSrc: string; note: string };
    title: string;
    extent: string;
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
    /** Only set once a verified address exists; enables "Get Directions". */
    mapsUrl?: string;
  };
  faqs: ProjectFaq[];
  /** Present only for Ryan Signature Farms; switches the detail page to the farm-villa layout. */
  farm?: FarmContent;
  /** Present only for upcoming projects such as Ryan Dollars Layout. */
  upcoming?: UpcomingContent;
  /** "contain" for cards whose image is a drawing, so annotations are not cropped. */
  cardFit?: "contain";
};

/** Ryan Emerald Valley assets live in public/emerald/ (web-sized copies in public/emerald/web/). */
const emeraldAsset = (file: string) => `${import.meta.env.BASE_URL}emerald/${encodeURI(file)}`;

export const projects: Project[] = [
  {
    slug: "ryan-emerald-valley",
    number: "03",
    name: "Ryan Emerald Valley",
    category: "Villa Plot Development",
    projectType: "Residential Villa Plot Development",
    location: "Near Sathanuru Bus Stop, Kanakapura",
    status: "EOI Collection Open",
    summary:
      "A thoughtfully planned 9.25-acre villa plot development offering 151 premium residential plots in Kanakapura.",
    description:
      "Ryan Emerald Valley is an exclusive residential villa plot development presented by Ryan Group and developed by Ryan Buildtech. Spread across 9.25 acres, the development features 151 premium residential villa plots, offering an opportunity to build a dream home in a thoughtfully planned residential environment.",
    secondaryDescription:
      "Located near Sathanuru Bus Stop, Kanakapura, the project combines comfortable living, planned infrastructure, and investment potential. Every detail is conceived to support a balanced residential community.",
    heroImage: emeraldAsset("web/entrance-arch-cover-2400.jpg"),
    cardImage: {
      src: emeraldAsset("web/entrance-arch-cover-1200.jpg"),
      alt: "Artist’s impression of the Ryan Emerald Valley entrance arch",
    },
    galleryImages: [
      {
        src: emeraldAsset("web/entrance-arch-2400.jpg"),
        alt: "Artist’s impression of the grand entrance arch at Ryan Emerald Valley, with the gated entry road and security cabin",
      },
      {
        src: emeraldAsset("web/aerial-view-2400.jpg"),
        alt: "Artist’s impression of an aerial view of Ryan Emerald Valley, showing the numbered villa plots, internal roads and landscaped parks",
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
        src: emeraldAsset("web/masterplan-draft-1800.jpg"),
        alt: "Draft masterplan of Ryan Emerald Valley, showing the plot layout, roads, parks and amenity zones",
      },
    ],
    specifications: [
      ["Presented By", "Ryan Group"],
      ["Developed By", "Ryan Buildtech"],
      ["Project Type", "Premium Residential Villa Plot Development"],
      ["Location", "Near Sathanuru Bus Stop, Kanakapura"],
      ["Total Area", "9.25 Acres"],
      ["Total Plots", "151 Premium Residential Plots"],
      ["Plot Dimensions", "30 × 40, 30 × 50, 60 × 40"],
      ["Launch Price", "From ₹2,850 per sq. ft."],
      ["Approvals", "BMRDA & RERA Approved"],
      ["Current Status", "EOI Collection Open"],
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
      src: emeraldAsset("web/entrance-arch-cover-1200.jpg"),
      alt: "Artist’s impression of the grand entrance arch at Ryan Emerald Valley",
    },
    isVerified: true,
    badge: "EOI Open",
    enquiryLabel: "Register Your Interest",
    imageNote: "Images are artist’s impressions and the masterplan is a draft, for representation only.",
    subtitle: "A New Address for a Better Tomorrow.",
    presentedBy: "Ryan Group",
    developedBy: "Ryan Buildtech",
    highlights: [
      ["9.25 Acres", "Total Development Area"],
      ["151", "Premium Residential Plots"],
      ["3", "Plot Dimension Options"],
      ["₹2,850", "Starting Price per Sq. Ft."],
    ],
    plotDimensions: ["30 × 40", "30 × 50", "60 × 40"],
    masterplan: {
      src: emeraldAsset("web/masterplan-draft-3600.jpg"),
      fullSrc: emeraldAsset("01.Masterplan_DRAFT_18.11.2025.png"),
      alt: "Draft masterplan of Ryan Emerald Valley, showing the plot layout, internal roads, parks, civic amenity area and amenity zones, with a legend and plot categories",
      note: "Draft masterplan dated 18.11.2025 · Subject to change",
    },
    pricing: {
      startingPrice: "₹2,850 per sq. ft. onwards",
      approvals: ["BMRDA Approved", "RERA Approved"],
    },
    address: {
      lines: ["Near Sathanuru Bus Stop", "Kanakapura"],
      mapsUrl: "https://www.google.com/maps/search/?api=1&query=Sathanuru+Bus+Stop%2C+Kanakapura%2C+Karnataka",
    },
    faqs: [
      { question: "Where is Ryan Emerald Valley located?", answer: "Ryan Emerald Valley is located near Sathanuru Bus Stop in Kanakapura." },
      { question: "Who is developing the project?", answer: "Ryan Emerald Valley is presented by Ryan Group and developed by Ryan Buildtech." },
      { question: "How large is the development?", answer: "The development spans 9.25 acres." },
      { question: "How many residential plots are available in the project?", answer: "The project comprises 151 premium residential plots." },
      { question: "What plot dimensions are offered?", answer: "The available plot dimension options are 30 × 40, 30 × 50, and 60 × 40." },
      { question: "What is the starting price?", answer: "The launch price starts from ₹2,850 per sq. ft. onwards. Please confirm current pricing and availability with the project sales team." },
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
export const projectEnquiryPath = (project: Project) =>
  `/contacts?project=${encodeURIComponent(project.slug)}#enquiry-form`;

export const findProject = (slug: string) => projects.find((project) => project.slug === slug);
