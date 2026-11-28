/*
 * Ryan Group business categories, shared by the homepage ("Our Expertise") and the Construction page.
 *
 * Wording is deliberately general: it describes each category, not specific projects, prices,
 * locations or specifications. Replace it with client-approved copy when available.
 * Farm Villa Plots has no project or imagery yet (details to be announced).
 */
export type BusinessCategory = {
  slug: "residential" | "plotted" | "farm-villa";
  title: string;
  /** Short line for the homepage cards. */
  summary: string;
  /** Longer line for the Construction page cards. */
  detail: string;
  /** False until the client supplies content for the category. */
  hasContent: boolean;
};

export const businessCategories: BusinessCategory[] = [
  {
    slug: "residential",
    title: "Residential Construction",
    summary: "Purposeful homes crafted around modern life, comfort, and enduring quality.",
    detail:
      "Creating thoughtfully planned residential spaces with an emphasis on functionality, quality, and enduring design.",
    hasContent: true,
  },
  {
    slug: "plotted",
    title: "Plotted Development",
    summary:
      "Thoughtfully planned residential plot developments, shaped around planned infrastructure and long-term value.",
    detail:
      "Planned residential plot developments that combine comfortable living, planned infrastructure, and long-term potential.",
    hasContent: true,
  },
  {
    slug: "farm-villa",
    title: "Farm Villa Plots",
    summary: "Farm villa plots that give you the room to build a retreat of your own.",
    detail:
      "Farm villa plots that give you the freedom to design and build a retreat of your own. Details to be announced.",
    hasContent: false,
  },
];

/** Anchor on the Construction page for a category card. */
export const categoryAnchor = (slug: BusinessCategory["slug"]) => `capability-${slug}`;
