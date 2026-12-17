/** On-page titles and descriptions from the Nov 2026 live-site baseline. */

export type BaselineMeta = {
  title: string;
  description?: string;
  /** Visible H1 when it differs from the service name. */
  h1?: string;
};

export const BASELINE_META: Record<string, BaselineMeta> = {
  "/": {
    title: "Commercial & Residential Exterior Pressure Cleaning In Brisbane",
    description:
      "Professional commercial and residential exterior pressure cleaning in Brisbane. WSI Cleaning removes dirt, mould, grime and stains for a cleaner property.",
  },
  "/house-washing/": {
    title: "Brisbane House Washing Services | WSI Cleaning Experts",
    description:
      "Get professional Brisbane house washing from WSI Cleaning. Remove dirt, mould, grime and buildup with reliable exterior cleaning that keeps your home looking fresh.",
  },
  "/pressure-washing/": {
    title: "Pressure Washing Brisbane | Driveways, Paths & Hard Surfaces",
    description:
      "Professional pressure washing in Brisbane for driveways, paths, patios and hard surfaces. Oil, mould and grime removed. Fixed-price quotes from WSI Cleaning.",
    h1: "Pressure washing in Brisbane for driveways and hard surfaces",
  },
  "/driveway-cleaning/": {
    title: "Driveway Cleaning Brisbane | Concrete & Pavers | WSI",
    description:
      "Driveway cleaning in Brisbane for concrete, exposed aggregate and pavers. We lift oil stains, tyre marks, mould and grime. Get a free fixed quote.",
  },
  "/roof-cleaning/": {
    title: "Roof Cleaning - WSI Cleaning",
  },
  "/gutter-cleaning/": {
    title: "Gutter Cleaning Brisbane | Homes & Small Commercial | WSI",
    description:
      "Gutter cleaning in Brisbane for homes and small commercial sites. Clear blockages and flush downpipes before storm season. Free fixed quote.",
  },
  "/window-cleaning/": {
    title: "Window Cleaning Brisbane | Homes & Shopfronts | WSI",
    description:
      "Interior and exterior window cleaning in Brisbane for homes, offices, shopfronts and body corporate properties. Get a free fixed quote.",
  },
  "/solar-panel-cleaning/": {
    title: "Solar Panel Cleaning Brisbane | Pure-Water Clean | WSI",
    description:
      "Gentle pure-water solar panel cleaning in Brisbane. We remove dust, bird droppings and pollution so your panels can perform at their best.",
  },
  "/strata-cleaning/": {
    title: "Strata & Body Corporate Cleaning Brisbane | WSI",
    description:
      "Exterior cleaning for Brisbane strata and body corporate properties: common areas, pathways and building washdowns. Free fixed quote.",
  },
  "/commercial-cleaning/": {
    title: "Commercial Pressure Cleaning Brisbane | Building Washing",
    description:
      "Commercial pressure cleaning and building washing in Brisbane for shopfronts, warehouses and facades, including after-hours work. Fixed-price quotes from WSI.",
    h1: "Commercial pressure cleaning and building washing in Brisbane",
  },
  "/brisbane/": {
    title: "Exterior Cleaning Brisbane | House, Driveway & Commercial",
    description:
      "House washing, driveway pressure washing and commercial pressure washing across Greater Brisbane, Logan and Ipswich. Fixed-price quotes from WSI Cleaning.",
    h1: "Exterior cleaning in Brisbane",
  },
  "/about-us/": {
    title: "About WSI Cleaning | Brisbane Exterior Cleaners Since 2014",
    description:
      "Brisbane-based exterior cleaning company operating across Greater Brisbane since 2014. ABN 14 608 887 850. $20M public liability insurance. Rated 4.9 on Google.",
  },
  "/gallery/": {
    title: "Exterior Cleaning Gallery | Brisbane Jobs | WSI Cleaning",
    description:
      "Browse WSI Cleaning's recent exterior cleaning jobs across Brisbane, including house washing, pressure cleaning and commercial maintenance.",
  },
  "/guides/": {
    title: "Exterior Cleaning Guides Brisbane | WSI Cleaning",
    description:
      "Pricing guides, method comparisons and frequency calendars for house washing, pressure cleaning and window cleaning across Greater Brisbane.",
  },
  "/guides/house-washing-cost-brisbane/": {
    title: "House Washing Cost Brisbane 2026 | Price Per m² | WSI",
    description:
      "A typical Brisbane single-storey house wash costs $380–$650 in 2026. See how wall area, storeys, surface and condition change your quote.",
  },
  "/guides/mould-vs-lichen-vs-algae/": {
    title: "Mould vs Lichen vs Algae on Brisbane Properties | WSI",
    description:
      "Black streaks are mould, crusty patches are lichen and green film is algae. Each needs a different treatment, and the wrong one wastes the clean.",
  },
  "/guides/pressure-washing-driveway-cost-brisbane/": {
    title: "Driveway Pressure Washing Cost Brisbane 2026 | WSI",
    description:
      "A standard Brisbane driveway pressure wash costs $4–$8 per m² in 2026. Concrete is cheapest, pavers cost most and oil stains add $40–$120 each.",
  },
  "/guides/soft-wash-vs-pressure-wash/": {
    title: "Soft Wash vs Pressure Wash: Which Does Your Home Need?",
    description:
      "Soft washing uses low-pressure chemistry for render and paint. Pressure washing uses 1,500–4,000 PSI for concrete and pavers. Pick the right method.",
  },
  "/guides/window-cleaning-brisbane-cost/": {
    title: "Window Cleaning Cost Brisbane 2026 | What's Included | WSI",
    description:
      "A single-storey Brisbane home window clean costs $120–$240 in 2026, priced per pane. See what's included and how often homes need it.",
  },
  "/guides/driveway-stain-removal-brisbane/": {
    title: "Driveway Stain Removal Brisbane: Oil, Rust & Tyre Marks",
    description:
      "How to remove oil, rust and tyre marks from a Brisbane driveway: what works, what to avoid, when stains won't fully lift, and when to call a pro.",
  },
  "/guides/fence-cleaning-brisbane/": {
    title: "Fence Cleaning Brisbane: Timber, Colorbond & Render",
    description:
      "How to clean timber, Colorbond, rendered and pool fences in Brisbane: the right method for each, what to avoid, how often, and when to call a pro.",
  },
  "/privacy-policy/": {
    title: "Privacy Policy - WSI Cleaning",
    description:
      "How WSI Cleaning collects, uses and stores personal information submitted through wsicleaning.com, including quote requests.",
  },
  "/terms/": {
    title: "Terms - WSI Cleaning",
    description:
      "Terms of use for the WSI Cleaning website and exterior cleaning services in Greater Brisbane.",
  },
  "/contact/": {
    title: "Contact WSI Cleaning | Free Fixed Quote in Brisbane",
    description:
      "Request a free fixed quote from WSI Cleaning or call 0451 371 212. We do exterior cleaning for homes and businesses across Greater Brisbane.",
  },
  "/thank-you/": {
    title: "Thank you - WSI Cleaning",
    description:
      "Your WSI Cleaning quote request has been received. We will contact you within 24 business hours.",
  },
  "/house-washing-brisbane/": {
    title: "House Washing Brisbane - WSI Cleaning",
    description:
      "Exterior cleaning in Brisbane from WSI Cleaning. House washing, pressure cleaning, windows, gutters and roofs. Fixed quotes, $20M insured.",
  },
  "/house-washing-brisbane-lp/": {
    title: "House Washing Brisbane - WSI Cleaning",
    description:
      "Professional house washing in Brisbane using safe soft-wash methods for render, brick, weatherboard and painted exteriors. $20M insured, 4.9/5 Google rating, free fixed quote.",
  },
  "/pressure-washing-brisbane-lp/": {
    title: "Pressure Washing Brisbane - WSI Cleaning",
    description:
      "Professional pressure washing in Brisbane for driveways, concrete, patios, pavers and hard exterior surfaces. $20M insured, 4.9/5 Google rating, free fixed quote.",
  },
  "/window-cleaning-brisane-lp/": {
    title: "Window Cleaning Brisbane - WSI Cleaning",
    description:
      "Professional window cleaning in Brisbane for homes, offices and shopfronts. Streak-free glass, frames and sills. $20M insured, free fixed quote.",
  },
};

export const NOINDEX_PATHS = [
  "/thank-you/",
  "/house-washing-brisbane/",
  "/house-washing-brisbane-lp/",
  "/pressure-washing-brisbane-lp/",
  "/window-cleaning-brisane-lp/",
] as const;

export function baselineFor(path: string): BaselineMeta | undefined {
  if (path === "/") return BASELINE_META["/"];
  const withSlash = path.endsWith("/") ? path : `${path}/`;
  return BASELINE_META[withSlash];
}
