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
    description: "Driveway cleaning in Brisbane to remove oil stains, tyre marks, dirt and mould from concrete, exposed aggregate and pavers. Get a quote from WSI.",
    h1: "Driveway Cleaning in Brisbane",
  },
  "/roof-cleaning/": {
    title: "Roof Cleaning - WSI Cleaning",
  },
  "/gutter-cleaning/": {
    title: "Gutter Cleaning Brisbane | Before Storm Season | WSI",
    description: "Gutter cleaning in Brisbane for homes and small commercial properties, helping reduce overflow and blockages before storm season. Get a quote from WSI.",
    h1: "Gutter Cleaning in Brisbane",
  },
  "/window-cleaning/": {
    title: "Window Cleaning Brisbane | Interior & Exterior Glass | WSI",
    description: "Window cleaning in Brisbane for homes, offices, shopfronts and strata buildings, inside and out. Get a quote from WSI Cleaning.",
    h1: "Window Cleaning in Brisbane",
  },
  "/solar-panel-cleaning/": {
    title: "Solar Panel Cleaning Brisbane | Pure-Water Clean | WSI",
    description: "Solar panel cleaning in Brisbane with pure water to remove dust, bird droppings and pollution. Get a quote from WSI Cleaning.",
    h1: "Solar Panel Cleaning in Brisbane",
  },
  "/strata-cleaning/": {
    title: "Strata Cleaning Brisbane | Body Corporate Exteriors | WSI",
    description: "Strata cleaning in Brisbane for body corporate properties, including common areas, pathways and building washdowns. Get a quote from WSI Cleaning.",
    h1: "Strata Cleaning in Brisbane",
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
    title: "About Us - WSI Cleaning",
  },
  "/gallery/": {
    title: "Gallery - WSI Cleaning",
  },
  "/guides/": {
    title: "Guides - WSI Cleaning",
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
    title: "Contact - WSI Cleaning",
    description:
      "Request a fixed quote from WSI Cleaning or call 0451 371 212. Exterior cleaning across Greater Brisbane.",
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
