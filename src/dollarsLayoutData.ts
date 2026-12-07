import type { Project } from "./projectData";

/*
 * Ryan Dollars Layout: project information supplied by Ryan Group and the provided layout drawing.
 * The three plot dimensions are transcribed from the drawing, which states that all dimensions are in metres.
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
  "Residential layout plan for Ryan Dollars Layout, showing plot arrangement, roads, park area, civic amenity area, key plan and land-use schedule";

export const dollarsLayout: Project = {
  slug: "ryan-dollars-layout",
  number: "03",
  name: "Ryan Dollars Layout",
  category: "Residential Plot",
  projectType: "Premium Residential Plotted Development",
  location: "Kanakapura Main City, Karnataka",
  status: "Approved & Registered",
  summary:
    "A residential plotted development in Kanakapura city, adjacent to Kanakapura Bypass Highway.",
  description:
    "Introducing Ryan Dollars Layout, a residential plotted development located adjacent to Kanakapura Bypass Highway, offering a city location in Kanakapura.",
  secondaryDescription: "",
  // No project photography exists yet: the page uses a plain navy hero and the layout drawing as the card image.
  heroImage: "",
  cardImage: { src: asset("web/layout-plan-card-1200.jpg"), alt: layoutAlt },
  carouselImage: { src: asset("web/layout-plan-card-1200.jpg"), alt: layoutAlt },
  cardFit: "contain",
  galleryImages: [{ src: asset("web/layout-plan-2800.jpg"), alt: layoutAlt }],
  specifications: [
    ["Presented & Developed By", "Ryan Group"],
    ["Project Type", "Premium Residential Plotted Development"],
    ["Project Status", "Approved & Registered"],
    ["Total Area", "2.35 Acres"],
    ["Plot Dimensions", "9.14 × 12.19 m, 9.14 × 15.24 m, Odd"],
    ["Location", "Kanakapura Main City, Karnataka"],
    ["Starting Price", "Price Upon Inquiry"],
    ["Approvals", "Approved & Registered"],
  ],
  features: [],
  isVerified: true,
  badge: "Approved & Registered",
  enquiryLabel: "Register Your Interest",
  subtitle: "The Signature of Excellence.",
  presentedBy: "Ryan Group",
  developedBy: "Ryan Group",
  highlights: [
    ["2.35 Acres", "Total Area"],
    ["57 Plots", "Total Number of Plots"],
    ["3 Dimensions", "Plot Dimensions"],
    ["Price Upon Inquiry", "Starting Price"],
  ],
  plotDimensions: ["9.14 × 12.19 m", "9.14 × 15.24 m", "Odd"],
  address: {
    lines: ["Kanakapura Main City", "Karnataka, India"],
    mapsUrl: `https://www.google.com/maps/dir/?api=1&destination=${LATITUDE},${LONGITUDE}`,
  },
  faqs: [
    {
      question: "What is Ryan Dollars Layout?",
      answer:
        "Ryan Dollars Layout is a residential plotted development located in Kanakapura city, adjacent to Kanakapura Bypass Highway.",
    },
    {
      question: "Where is it located?",
      answer:
        "Ryan Dollars Layout is located in Kanakapura city, adjacent to Kanakapura Bypass Highway.",
    },
    {
      question: "Who is developing the project?",
      answer: "Ryan Dollars Layout is presented and developed by Ryan Group.",
    },
    {
      question: "How large is the site?",
      answer: "The total area is 2.35 Acres.",
    },
    {
      question: "Is the layout plan final?",
      answer:
        "The layout plan is shown as supplied.",
    },
    {
      question: "How many plots are there, and what sizes are they?",
      answer:
        "The layout includes 57 plots across three dimensions: 9.14 × 12.19 m, 9.14 × 15.24 m and Odd.",
    },
    {
      question: "What is the price?",
      answer: "Starting Price: Price Upon Inquiry.",
    },
    {
      question: "Is the project BMRDA approved or RERA registered?",
      answer: "The project status is Approved & Registered.",
    },
    {
      question: "Can I book a plot or register a sale now?",
      answer:
        "The project is Approved & Registered. Register your interest using the enquiry form for booking information.",
    },
    {
      question: "How far is the site from nearby landmarks?",
      answer:
        "See the Key Location Advantages section for approximate driving times. Drive times may vary with traffic.",
    },
  ],
  upcoming: {
    chips: [
      "Residential plotted development",
      "Immediately adjacent to Kanakapura Bypass Highway",
      "Approved & Registered",
    ],
    statusNote: "Approved & Registered",
    location: {
      heading: "Kanakapura city.",
      address: "Kanakapura Main City, Karnataka, India",
      advantage: "Immediately adjacent to the Kanakapura Bypass Highway",
      advantages: [
        { name: "KSRTC Bus Stand", time: "5 min" },
        { name: "Government General Hospital", time: "5 min" },
        { name: "Dayananda Sagar University", time: "15 min" },
        { name: "Harohalli Industrial Area, Phase III", time: "15 min" },
        { name: "Pyramid Valley International", time: "30 min" },
        { name: "Shivanahalli Tree Park", time: "3 min" },
        { name: "Podar International School", time: "8 min" },
        { name: "Toyota Kirloskar Motor, Bidadi", time: "25 min" },
        { name: "Eagleton Gold Resort", time: "48 min" },
      ],
      embedUrl: `https://www.google.com/maps?q=${LATITUDE},${LONGITUDE}&output=embed`,
      directionsUrl: `https://www.google.com/maps/dir/?api=1&destination=${LATITUDE},${LONGITUDE}`,
      note: "",
    },
    layout: {
      image: {
        src: asset("web/layout-plan-2800.jpg"),
        fullSrc: asset("layout-plan-full.png"),
        alt: layoutAlt,
      },
      disclaimer: "The layout plan is shown as supplied.",
    },
    vision: {
      intro:
        "The supplied layout plan indicates the elements below.",
      indicated: ["Residential plots", "Civic amenity area", "Park and open space", "Road network"],
      pending: [
        "Amenity details, park and civic-amenity plans",
        "Entrance arch, landscaping and infrastructure design",
      ],
    },
    cta: {
      kicker: "REGISTER YOUR INTEREST",
      heading: ["Interested in", "Ryan Dollars Layout?"],
      text: "Register your interest to receive future project updates.",
      disclosure: "",
    },
  },
};
