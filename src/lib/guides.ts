export type GuideCategory =
  | "method"
  | "house-washing"
  | "pressure-washing"
  | "window-cleaning"
  | "commercial";

export type GuideTopic = "cost" | "frequency" | "method" | "diagnosis";

export type Guide = {
  slug: string;
  title: string;
  headline: string;
  description: string;
  excerpt: string;
  category: GuideCategory;
  categoryLabel: string;
  topic: GuideTopic;
  topicLabel: string;
  region: "Brisbane" | "South East Queensland";
  image: string;
  imageAlt: string;
  readingMinutes: number;
  published: string;
  updated: string;
};

export const GUIDES: Guide[] = [
  {
    slug: "commercial-window-cleaning-brisbane",
    title: "Building Window Cleaning in Brisbane: Commercial & Strata Guide | WSI",
    headline: "Building Window Cleaning in Brisbane: Commercial & Strata Guide",
    description:
      "Planning building window cleaning in Brisbane? Compare pure-water pole systems, safety planning, frequency and what to include in a commercial scope.",
    excerpt:
      "Clean glazing makes an immediate difference to how tenants, customers and visitors perceive a commercial or strata building.",
    category: "window-cleaning",
    categoryLabel: "Window Cleaning",
    topic: "frequency",
    topicLabel: "Frequency",
    region: "Brisbane",
    image: "/images/window-cleaning.jpg",
    imageAlt:
      "Professional window cleaner using a deionised-water pole system on a Brisbane Queenslander",
    readingMinutes: 2,
    published: "2026-12-30",
    updated: "2026-12-30",
  },
  {
    slug: "soft-wash-vs-pressure-wash",
    title:
      "Soft Wash vs Pressure Wash — Which Does My Brisbane Property Need?",
    headline: "Soft wash vs pressure wash — which does my property need?",
    description:
      "Soft washing uses chemistry under 500 PSI for render, paint and roof tiles. Pressure washing uses 1,500–4,000 PSI for concrete and pavers. Use this guide to pick the right method for every surface on your home.",
    excerpt:
      "The single most expensive mistake in exterior cleaning: using the wrong method on the wrong surface. Match the method to the substrate.",
    category: "method",
    categoryLabel: "Method",
    topic: "method",
    topicLabel: "Method",
    region: "South East Queensland",
    image: "/images/soft-wash.jpg",
    imageAlt: "Soft-wash treatment running down a Brisbane tile roof at low pressure",
    readingMinutes: 8,
    published: "2026-04-12",
    updated: "2026-04-26",
  },
  {
    slug: "house-washing-cost-brisbane",
    title: "House Washing Cost Brisbane 2026 — Pricing Per Square Metre",
    headline: "How much does a house wash cost in Brisbane in 2026?",
    description:
      "A typical Brisbane single-storey house wash is $380–$650 in 2026. Pricing is per square metre of wall area, with storey count, substrate and condition driving the quote. Full pricing breakdown inside.",
    excerpt:
      "Most Brisbane house washes price between $380 and $650 in 2026 — but the variance comes from storey count, render condition and the suburb's tree cover. Here's exactly what changes the quote.",
    category: "house-washing",
    categoryLabel: "House Washing",
    topic: "cost",
    topicLabel: "Cost",
    region: "Brisbane",
    image: "/images/house-wash.jpg",
    imageAlt: "Soft-wash exterior house cleaning on a rendered Brisbane home",
    readingMinutes: 9,
    published: "2026-05-08",
    updated: "2026-05-12",
  },
  {
    slug: "pressure-washing-driveway-cost-brisbane",
    title:
      "Pressure Washing Driveway Cost Brisbane — 2026 Per Square Metre Guide",
    headline: "How much does it cost to pressure-wash a driveway in Brisbane?",
    description:
      "A standard Brisbane driveway pressure wash is $4–$8 per square metre in 2026 — concrete cheapest, exposed aggregate mid, pavers highest. Oil stain treatment adds $40–$120 per stain.",
    excerpt:
      "Driveway pressure washing in Brisbane is priced per square metre, not per hour. The substrate (concrete, exposed aggregate, pavers) and stain load do the rest. Full numbers inside.",
    category: "pressure-washing",
    categoryLabel: "Pressure Washing",
    topic: "cost",
    topicLabel: "Cost",
    region: "Brisbane",
    image: "/images/pressure-cleaning.jpg",
    imageAlt:
      "Pressure washing a concrete driveway with a rotary surface cleaner in Brisbane",
    readingMinutes: 8,
    published: "2026-05-08",
    updated: "2026-12-04",
  },
  {
    slug: "driveway-stain-removal-brisbane",
    title: "Driveway Stain Removal Brisbane: Oil, Rust & Tyre Marks | WSI",
    headline:
      "Driveway Stain Removal in Brisbane: Oil, Rust and Tyre Marks",
    description:
      "How to remove oil, rust and tyre marks from a Brisbane driveway: what works, what to avoid, when stains won't fully lift, and when to call a pro.",
    excerpt:
      "Most driveway stains in Brisbane are oil, rust or tyre rubber, and each needs a different treatment. Fresh oil lifts best when it is blotted straight away and degreased before pressure washing.",
    category: "pressure-washing",
    categoryLabel: "Pressure Washing",
    topic: "method",
    topicLabel: "Method",
    region: "Brisbane",
    image: "/images/jobs/driveway-pressure-cleaning-brisbane-aerial.webp",
    imageAlt:
      "Aerial view of a WSI Cleaning technician pressure washing a concrete driveway beside the work ute in Brisbane",
    readingMinutes: 8,
    published: "2026-12-04",
    updated: "2026-12-04",
  },
  {
    slug: "fence-cleaning-brisbane",
    title: "Fence Cleaning Brisbane: Timber, Colorbond & Render | WSI",
    headline:
      "Fence Cleaning in Brisbane: Timber, Colorbond, Rendered and Pool Fences",
    description:
      "How to clean timber, Colorbond, rendered and pool fences in Brisbane: the right method for each, what to avoid, how often, and when to call a pro.",
    excerpt:
      "The right way to clean a fence in Brisbane depends on what it is made of.",
    category: "pressure-washing",
    categoryLabel: "Pressure Washing",
    topic: "method",
    topicLabel: "Method",
    region: "Brisbane",
    image: "/images/jobs/house-washing-brisbane-exterior-wall.webp",
    imageAlt:
      "WSI Cleaning technician washing an exterior wall of a Brisbane home",
    readingMinutes: 6,
    published: "2026-12-08",
    updated: "2026-12-08",
  },
  {
    slug: "mould-vs-lichen-vs-algae",
    title:
      "Mould vs Lichen vs Algae — What's Growing on Your Brisbane Property",
    headline: "Mould vs lichen vs algae — how to tell them apart.",
    description:
      "Black streaks on a roof are mould. Crusty grey-green patches are lichen. Slippery green film on paving is algae. Each one needs a different treatment — and the wrong one wastes the clean.",
    excerpt:
      "Brisbane properties grow three very different organisms — mould, lichen and algae — and each one needs its own treatment. Visual ID guide inside.",
    category: "pressure-washing",
    categoryLabel: "Diagnosis",
    topic: "diagnosis",
    topicLabel: "Diagnosis",
    region: "Brisbane",
    image: "/images/soft-wash.jpg",
    imageAlt:
      "Close-up of black mould streaks, grey lichen patches and green algae growth on a Brisbane roof and paving",
    readingMinutes: 7,
    published: "2026-05-08",
    updated: "2026-05-12",
  },
  {
    slug: "window-cleaning-brisbane-cost",
    title:
      "Professional Window Cleaning Brisbane — Cost, Frequency, What's Included",
    headline:
      "Professional window cleaning in Brisbane — cost, frequency and what's included.",
    description:
      "A standard Brisbane single-storey home window clean is $120–$240 in 2026. Pricing is per pane, with frame, sill, screen and track service optional. Full breakdown of what's included and how often homes need it.",
    excerpt:
      "Brisbane window cleaning pricing is per pane, not per hour. Frames, sills, screens and tracks are usually optional add-ons. Here's the full breakdown plus frequency by property type.",
    category: "window-cleaning",
    categoryLabel: "Window Cleaning",
    topic: "cost",
    topicLabel: "Cost",
    region: "Brisbane",
    image: "/images/window-cleaning.jpg",
    imageAlt:
      "Professional window cleaner using a deionised-water pole system on a Brisbane Queenslander",
    readingMinutes: 8,
    published: "2026-05-08",
    updated: "2026-05-12",
  },
  {
    slug: "commercial-building-washing-brisbane",
    title: "Commercial Building Washing Brisbane: A Planning Guide",
    headline:
      "Commercial building washing in Brisbane: how often, when and what to ask before you book",
    description:
      "How often to wash a commercial building in Brisbane, how to do it without disrupting trade, what compliance to ask for and how wash water is handled.",
    excerpt:
      "Commercial building washing in Brisbane usually combines a low-pressure soft wash for facades, render and signage, a pressure wash for paving, breezeways and loading bays, and purified water for glass.",
    category: "commercial",
    categoryLabel: "Commercial",
    topic: "frequency",
    topicLabel: "Frequency",
    region: "Brisbane",
    image: "/images/guides/wsi-hero-facade-soft-wash-brisbane.webp",
    imageAlt:
      "WSI Cleaning technician washing the upper facade of a two-storey townhouse block in Brisbane",
    readingMinutes: 6,
    published: "2026-11-11",
    updated: "2026-11-11",
  },
];

/** Newest `updated` value. ISO dates sort lexicographically, so this stays in sync when a guide changes. */
export function latestGuideUpdated(
  guides: readonly Pick<Guide, "updated">[] = GUIDES,
) {
  let latest = guides[0]?.updated ?? "";
  for (const guide of guides) {
    if (guide.updated > latest) latest = guide.updated;
  }
  return latest;
}

export function getGuide(slug: string) {
  return GUIDES.find((g) => g.slug === slug);
}

export function getRelatedGuides(slug: string, limit = 3) {
  const current = getGuide(slug);
  if (!current) return GUIDES.slice(0, limit);
  return GUIDES.filter((g) => g.slug !== slug)
    .sort((a, b) => {
      const aCat = a.category === current.category ? 0 : 1;
      const bCat = b.category === current.category ? 0 : 1;
      if (aCat !== bCat) return aCat - bCat;
      const aRegion = a.region === current.region ? 0 : 1;
      const bRegion = b.region === current.region ? 0 : 1;
      return aRegion - bRegion;
    })
    .slice(0, limit);
}
