/*
 * Site-wide business details, used by the footer, Contact page, enquiry form and the
 * floating contact button.
 *
 * Email, phone and office address are the official details supplied by Ryan Group. Values marked PLACEHOLDER are
 * still dummy presentation data: replace them with verified details (see README → "Before you deploy").
 */
export const site = {
  name: "Ryan Group",

  /**
   * Official Ryan Group tagline, shown beside the hero logo when set. NOT YET SUPPLIED: the logo
   * artwork contains no tagline and none exists in the project content, so none is invented here.
   * Paste the approved wording between the quotes and it appears in the homepage hero.
   */
  tagline: "",

  /** Official sales email (also receives the enquiry form's email draft). */
  email: "sales@ryanventures.in",

  /**
   * Official phone number, supplied as 8219999454. `tel` is digits with the +91 India country code
   * for tel: links; `display` is the readable form.
   */
  phone: { display: "+91 821 9999 454", tel: "+918219999454" },

  /** Official office address, one line per entry (footer, Contact page, homepage contact section). */
  address: [
    "#140, Ground Floor, Syndicate Bank Colony,",
    "3rd Cross, Arekere, Bannerghatta Road,",
    "Bengaluru - 560 076.",
  ],

  /** Google Maps search for the office address (opens in a new tab; no extra contact data). */
  addressMapUrl:
    "https://www.google.com/maps/search/?api=1&query=" +
    encodeURIComponent("#140, Ground Floor, Syndicate Bank Colony, 3rd Cross, Arekere, Bannerghatta Road, Bengaluru - 560 076"),

  /** PLACEHOLDER: replace with Ryan Group's own profile URLs. */
  socials: {
    linkedin: "https://www.linkedin.com",
    instagram: "https://www.instagram.com",
    facebook: "https://www.facebook.com",
  },

  /**
   * WhatsApp number in international format, digits only (e.g. "919876543210").
   * Leave null until a verified number exists: the floating button then links to the
   * Contact page enquiry form instead of WhatsApp.
   */
  whatsappNumber: null as string | null,

  /**
   * Homepage hero background film (muted, looping). Place an approved file in public/ and set
   * `src` to its URL path, e.g. "/media/hero.mp4" (encode spaces as %20). Keep it short
   * (10-20 s), around 1280-1920 px wide, H.264 with +faststart, and ideally under 8 MB.
   * While null, the hero shows its still image.
   */
  heroVideo: { src: "/hero_background.mp4", type: "video/mp4" } as { src: string; type: string } | null,
};
