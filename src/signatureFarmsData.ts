import type { Project } from "./projectData";

/*
 * Ryan Signature Farms. Every statement comes from the developer's "Project Information & Marketing
 * Brief" and the layout plan / renders supplied with it. Nothing here is invented:
 *  - facilities, villas and the clubhouse are PROPOSED, never presented as built;
 *  - no prices, plot sizes per category, approvals, RERA/BMRDA claims or bank partnerships are stated;
 *  - the 500-person function hall and "5-star-rated" guest rooms are developer statements still awaiting
 *    drawing / technical confirmation, and are worded that way.
 * Assets live in public/signature/ (web-sized copies in public/signature/web/); the untouched originals
 * are in public/signatur/.
 */
const asset = (file: string) => `${import.meta.env.BASE_URL}signature/${encodeURI(file)}`;

const LATITUDE = 12.5483665;
const LONGITUDE = 77.4091922;

export const signatureFarms: Project = {
  slug: "ryan-signature-farms",
  number: "02",
  name: "Ryan Signature Farms",
  category: "Farm-Villa Plot Development",
  projectType: "Eco-Friendly Farm-Villa Plotted Development",
  location: "Chakanahalli Village, Kanakapura Taluk",
  status: "Enquiries Open",
  summary:
    "An eco-friendly farm-villa plotted development near Chakanahalli, Kanakapura, planned around farm plots, proposed villa homes, plantation and a central clubhouse.",
  description:
    "Ryan Signature Farms is envisioned as an eco-friendly farm-villa plotted development near Chakanahalli, Kanakapura. Presented by Ryan Group and developed by Ryan SVSGM Buildtech, it combines individual farm plots, proposed villa homes, plantation, landscaped open areas and a central clubhouse, intended to create a leisure-oriented community.",
  secondaryDescription:
    "The idea is farm living rather than plot ownership alone: a place to own a plot, enjoy a thoughtfully planned villa lifestyle, spend time at the clubhouse and benefit from planned plantation within the development. The layout, villas and facilities shown here are proposed and planned, not completed.",
  heroImage: asset("web/clubhouse-03-day-2400.jpg"),
  cardImage: {
    src: asset("web/clubhouse-03-day-1200.jpg"),
    alt: "Proposed clubhouse concept for Ryan Signature Farms, with a pergola, lawn and pool in daylight",
  },
  carouselImage: {
    src: asset("web/clubhouse-03-day-1200.jpg"),
    alt: "Proposed clubhouse concept for Ryan Signature Farms, with a pergola, lawn and pool in daylight",
  },
  galleryImages: [
    {
      src: asset("web/clubhouse-03-day-2400.jpg"),
      alt: "Proposed clubhouse concept in daylight: a contemporary multi-level building with a pergola, landscaped lawn, court and pool",
    },
    {
      src: asset("web/clubhouse-03-evening-2400.jpg"),
      alt: "Concept render at dusk: a contemporary two-level building with warm interior lighting, a pergola and landscaped frontage",
    },
    {
      src: asset("web/clubhouse-02-day-2400.jpg"),
      alt: "Proposed clubhouse front elevation concept in daylight, with palms along the frontage",
    },
    {
      src: asset("web/clubhouse-02-evening-2400.jpg"),
      alt: "Proposed clubhouse front elevation concept in the evening",
    },
    {
      src: asset("web/clubhouse-01-evening-2400.jpg"),
      alt: "Proposed clubhouse side and parking view concept in the evening",
    },
    {
      src: asset("web/clubhouse-03-rain-1774.jpg"),
      alt: "Proposed clubhouse and outdoor-living concept in monsoon light, with a lush tropical setting",
    },
    {
      src: asset("web/entrance-aerial-concept.jpg"),
      alt: "Reference concept for the grand entrance arch, aerial view: a sculptural gateway of vertical slats with climbing greenery, a security cabin and curved boundary fencing. The signage in this reference artwork shows a different project name and will be replaced with RYAN SIGNATURE FARMS",
    },
    {
      src: asset("web/entrance-front-concept.jpg"),
      alt: "Reference concept for the grand entrance arch, front view: the gateway with eco-themed circular signboards and landscaped planters. The signage in this reference artwork shows a different project name and will be replaced with RYAN SIGNATURE FARMS",
    },
    {
      src: asset("web/layout-plan-2400.jpg"),
      alt: "Proposed farm land layout plan of Ryan Signature Farms, showing plot numbers 1 to 37, internal roads and the land-use analysis",
    },
    {
      src: asset("web/clubhouse-drawing-1.png"),
      alt: "Clubhouse ground-floor master plan drawing: pool, kids' pool, badminton court, reception, indoor games, dining and service areas",
    },
    {
      src: asset("web/clubhouse-drawing-2.png"),
      alt: "Clubhouse ground-floor plan drawing: entrance lobby, indoor games hall, dining, kitchen, toilets and support rooms",
    },
    {
      src: asset("web/clubhouse-drawing-3.png"),
      alt: "Clubhouse first-floor plan drawing: suite room and guest rooms with attached toilets and balconies",
    },
    {
      src: asset("web/clubhouse-drawing-4.png"),
      alt: "Clubhouse second-floor plan drawing: function hall, stage, pantry, rooms and toilets. The drawing labels 180 PAX; the intended capacity is still to be confirmed",
    },
  ],
  specifications: [
    ["Presented By", "Ryan Group"],
    ["Developed By", "Ryan SVSGM Buildtech"],
    ["Project Type", "Eco-Friendly Farm-Villa Plotted Development"],
    ["Location", "Chakanahalli Village, Kanakapura Taluk"],
    ["Layout Extent", "6 Acres 8.75 Guntas (excluding 1 gunta A-kharab, as stated on the plan)"],
    ["Plot Numbers", "1–37 shown in the supplied layout; final saleable inventory to be confirmed"],
    ["Internal Roads", "40 ft wide (developer-stated)"],
    ["Plot Categories", "Premium, Luxury and Ultra Luxury"],
    ["Pricing", "Not yet finalised"],
    ["Approvals", "Details to be confirmed"],
  ],
  features: [],
  isVerified: true,
  badge: "Now Enquiring",
  enquiryLabel: "Register Your Interest",
  imageNote:
    "Renders and drawings are proposed concepts supplied by the developer. They are not completed or sanctioned buildings, and the layout plan is a proposed plan.",
  subtitle: "An Eco-Friendly Farm-Living Community.",
  presentedBy: "Ryan Group",
  developedBy: "Ryan SVSGM Buildtech",
  highlights: [
    ["6 Acres 8.75 Guntas", "Layout Extent"],
    ["1–37", "Plot Numbers in the Supplied Layout"],
    ["40 ft", "Internal Roads (Developer-Stated)"],
    ["3", "Plot Categories"],
  ],
  address: {
    lines: ["Chakanahalli Village", "Kanakapura Taluk, Karnataka"],
    mapsUrl: `https://www.google.com/maps/dir/?api=1&destination=${LATITUDE},${LONGITUDE}`,
  },
  faqs: [
    {
      question: "Where is Ryan Signature Farms located?",
      answer:
        "Ryan Signature Farms is planned at Chakanahalli Village, Kanakapura Taluk, Karnataka. Use the map on this page for the project location pin.",
    },
    {
      question: "Who is behind the project?",
      answer: "Ryan Signature Farms is presented by Ryan Group and developed by Ryan SVSGM Buildtech.",
    },
    {
      question: "How large is the layout?",
      answer:
        "The proposed layout plan states a total extent of 6 acres 8.75 guntas (25,166.037 sq. m), excluding 1 gunta of A-kharab land.",
    },
    {
      question: "How many plots are there?",
      answer:
        "The supplied layout shows plot numbers 1 to 37. The final saleable plot inventory has not been confirmed, so please check current availability with the Ryan Group team.",
    },
    {
      question: "What are the plot categories?",
      answer:
        "The developer describes three categories: Premium (the smallest plots), Luxury (medium-sized plots, described as east-facing) and Ultra Luxury (the largest plots). Category-wise plot dimensions have not yet been published.",
    },
    {
      question: "What is the proposed clubhouse?",
      answer:
        "A central clubhouse is proposed, with an infinity swimming pool, a kids' pool, a badminton court, an indoor games hall, dining, guest rooms and a function hall. All clubhouse facilities are proposed and planned, not completed.",
    },
    {
      question: "How many people will the function hall hold?",
      answer:
        "The developer states that the intended capacity of the rooftop banquet / function hall is 500 people. The current architectural drawing labels it 180 PAX, so the capacity will be confirmed once the drawing and the relevant technical and safety documentation are updated.",
    },
    {
      question: "What is the plantation plan?",
      answer:
        "The developer plans 5 teak and 5 mahogany plants per villa plot, along with different varieties of fruit plants and landscaped garden areas. This is a planned feature with a long-term potential-yield concept, not a guaranteed return. Growth and value depend on species, local conditions, upkeep and applicable rules.",
    },
    {
      question: "What is the price of a plot?",
      answer: "Pricing has not been finalised. Register your interest and the team will share details once they are confirmed.",
    },
    {
      question: "Is the project approved or RERA registered?",
      answer:
        "Project-specific approval and registration details have not been published on this page. Please ask the Ryan Group team for the current status and documents.",
    },
    {
      question: "Are bookings open, and is bank finance available?",
      answer:
        "The developer states that bookings and immediate registration are open, subject to legal verification. The developer also states that bank-loan availability exists; the lender and plot eligibility are still to be confirmed.",
    },
    {
      question: "How far is the project from the nearest town?",
      answer:
        "The developer's approximate estimates are about 5 minutes from Kanakapura Main City, very close to Chakkanahalli town and about 2 minutes from Jawahar Navodaya Vidyalaya School and College. These are developer-supplied estimates, so please verify the routes.",
    },
  ],
  farm: {
    tagline: "An Eco-Friendly Farm-Living Community",
    slogan: "The Signature of Excellence.",
    highlightNotes: [
      "Proposed farm-villa lifestyle",
      "Planned plantation and landscaped spaces",
      "Proposed central clubhouse",
    ],
    highlightsNote:
      "Plot numbers 1–37 are those shown in the supplied layout. The final saleable plot inventory is still to be confirmed.",
    plotCategories: [
      {
        name: "Premium",
        description: "The smallest plot category, with a proposed basic home concept including parking and a front lawn.",
      },
      {
        name: "Luxury",
        description: "Medium-sized plots, described by the developer as east-facing.",
      },
      {
        name: "Ultra Luxury",
        description: "The largest plots in the development.",
      },
    ],
    plotCategoriesNote:
      "Plot dimensions, inventory and pricing for each category have not been finalised and will be shared by the Ryan Group team.",
    villa: {
      image: {
        src: asset("web/clubhouse-03-evening-2400.jpg"),
        alt: "Concept render of a contemporary two-level building with a pergola, landscaped garden and lawn at dusk, shown to illustrate the proposed villa character",
      },
      badge: "Proposed concept · not a sanctioned design",
      points: [
        "Premium plots: a basic home concept with parking and a front lawn.",
        "Larger villa concepts: approximately 800 sq. ft. on the ground floor and 500 sq. ft. on the first floor, with a swimming pool, parking and a large front lawn on selected larger or premium-feature plots.",
      ],
      note: "Final villa elevations, floor plans, specifications and category-wise inclusions have not yet been supplied. These visuals are indicative concept references only.",
    },
    layout: {
      image: {
        src: asset("web/layout-plan-2400.jpg"),
        fullSrc: asset("web/layout-plan-full.png"),
        pdfSrc: asset("layout-plan.pdf"),
        alt: "Proposed farm land layout plan of Ryan Signature Farms, showing plot numbers 1 to 37, internal roads, the land-use analysis and the existing road connection",
      },
      note: "Proposed layout plan · Subject to approval and change",
      facts: [
        ["Layout extent", "6 Acres 8.75 Guntas"],
        ["Farm plots", "81.78%"],
        ["STP", "0.89%"],
        ["Roads", "17.33%"],
      ],
      footnote:
        "Figures as stated in the land-use analysis of the supplied proposed layout plan, which excludes 1 gunta of A-kharab land. Refer to the original drawing for boundaries, dimensions and survey references. The developer has identified Plot No. 17 as the proposed location for the farmhouse and clubhouse; final placement remains subject to architectural, site and statutory coordination.",
    },
    clubhouse: {
      intro:
        "A central clubhouse is proposed as the lifestyle heart of the community: recreation, dining, guest accommodation and a function space under one roof, with landscaped outdoor areas around it. Everything below is proposed and planned.",
      images: [
        {
          src: asset("web/clubhouse-03-day-1200.jpg"),
          alt: "Proposed clubhouse concept in daylight, with a pergola, lawn and pool",
        },
        {
          src: asset("web/clubhouse-02-evening-1200.jpg"),
          alt: "Proposed clubhouse front elevation concept in the evening",
        },
        {
          src: asset("web/clubhouse-01-evening-1200.jpg"),
          alt: "Proposed clubhouse side and parking view concept in the evening",
        },
      ],
      drawings: [
        {
          src: asset("web/clubhouse-drawing-1.png"),
          alt: "Clubhouse ground-floor master plan: pool, kids' pool, badminton court, reception, indoor games, dining and service areas",
        },
        {
          src: asset("web/clubhouse-drawing-2.png"),
          alt: "Clubhouse ground-floor plan: entrance lobby, indoor games hall, dining, kitchen, toilets and support rooms",
        },
        {
          src: asset("web/clubhouse-drawing-3.png"),
          alt: "Clubhouse first-floor plan: suite room and guest rooms with attached toilets and balconies",
        },
        {
          src: asset("web/clubhouse-drawing-4.png"),
          alt: "Clubhouse second-floor plan: function hall, stage, pantry, rooms and toilets (drawing labels 180 PAX; intended capacity to be confirmed)",
        },
      ],
      outdoor: [
        "Infinity swimming pool",
        "Separate kids' pool",
        "Badminton court",
        "Fire-camp area",
        "Gazebo",
        "Landscaped outdoor spaces",
        "Signature landscape gardens",
      ],
      levels: [
        {
          title: "Ground Floor",
          items: [
            "Entrance lobby and reception",
            "Indoor games hall with table tennis",
            "Dining area",
            "Kitchen and pantry",
            "Security room and support facilities",
          ],
        },
        {
          title: "First Floor",
          items: ["Suite room", "Guest rooms", "Attached toilets and balconies"],
        },
        {
          title: "Second Floor",
          items: ["Function hall", "Stage", "Pantry", "Additional rooms and toilets"],
        },
      ],
      additional: [
        "Rooftop banquet / function hall",
        "Guest accommodation",
        "Snooker",
        "Table tennis and board games",
        "Dining and kitchen facilities",
      ],
      caveats: [
        "The developer states an intended capacity of 500 people for the rooftop function hall. The current supplied drawing labels it 180 PAX, so 500 is not yet a verified or approved capacity. It will be confirmed once the drawing and the relevant technical and safety documentation are updated.",
        "The developer describes the guest rooms as being planned to a five-star-rated standard. This is an intention only and has not been confirmed.",
      ],
    },
    plantation: {
      intro:
        "Nature is part of the plan. Each villa plot is intended to carry its own plantation, with landscaped garden areas alongside.",
      items: [
        "5 teak plants per villa plot",
        "5 mahogany plants per villa plot",
        "Different varieties of fruit plants",
        "Landscaped garden areas",
      ],
      note: "Teak and mahogany are planned plantation features with a long-term potential-yield concept. They are not a guaranteed financial return: growth, survival, maintenance, harvest permissions and market value depend on species, local conditions, upkeep and applicable rules.",
    },
    infrastructure: [
      { icon: "cctv", title: "CCTV Surveillance", description: "Surveillance planned across the development." },
      { icon: "security", title: "24×7 Security", description: "Round-the-clock security planned for the community." },
      { icon: "entrance", title: "Grand Entrance Arch", description: "A sculptural gateway planned as the project's entrance." },
      { icon: "lighting", title: "Street Lighting", description: "Street lighting planned along the internal roads." },
      { icon: "walking", title: "Walking Path", description: "A walking path planned within the development." },
      { icon: "roads", title: "40 ft Internal Roads", description: "Internal roads stated by the developer to be 40 ft wide." },
    ],
    entrance: {
      intro:
        "The grand entrance is planned as a sculptural gateway that carries the project's name and sets the tone for the community.",
      elements: [
        "Curved, fluid gateway profile with vertical GI pipe members",
        "Prominent RYAN SIGNATURE FARMS name signboard",
        "Rock-piece carving feature, approximately 5 ft high",
        "Security cabin with a circular window frame",
        "Vertical signboards and metal frames with lighting",
        "Shrub planting and planter boxes integrated with the gate",
        "Fluid-design boundary fencing",
        "Ascending and descending entrance-gate arrangement",
      ],
      note: "The entrance-arch images in the gallery are reference concepts from the design studio. Their signage shows a different project name and will be replaced with RYAN SIGNATURE FARMS once the final artwork is supplied.",
    },
    location: {
      village: "Chakanahalli Village, Kanakapura Taluk, Karnataka, India",
      latitude: LATITUDE,
      longitude: LONGITUDE,
      embedUrl: `https://www.google.com/maps?q=${LATITUDE},${LONGITUDE}&output=embed`,
      directionsUrl: `https://www.google.com/maps/dir/?api=1&destination=${LATITUDE},${LONGITUDE}`,
      connectivity: [
        "Approximately 5 minutes from Kanakapura Main City",
        "Very close to Chakkanahalli town",
        "Approximately 2 minutes from Jawahar Navodaya Vidyalaya School and College",
      ],
      note: "Travel times are approximate estimates supplied by the developer. Please verify routes before you travel.",
    },
    cta: {
      kicker: "REGISTER YOUR INTEREST",
      heading: ["Your Farm-Living Chapter", "Starts Here."],
      text: "Share your details and the Ryan Group team will get back to you about plots, plans and the project.",
      disclosure:
        "Pricing has not been finalised. Bookings and registration are stated by the developer to be open, subject to legal verification. Availability and documents are to be confirmed with the team.",
    },
  },
};
