/** Lead-confirmation window. A thank-you view outside this is not a fresh submit. */
export const THANK_YOU_FRESH_MS = 15 * 60 * 1000;

export const THANK_YOU_SEEN_KEY = "wsi_ty_seen";

type StorageLike = {
  getItem: (key: string) => string | null;
  setItem: (key: string, value: string) => void;
};

export type ThankYouGuardInput = {
  pathname: string;
  search: string;
  referrer: string;
  origin: string;
  now: number;
  storage: StorageLike | null;
};

/**
 * Whether this view should start GTM (and therefore the thank-you conversion).
 * Returns true for every page that is not /thank-you, and fails open: any
 * unexpected throw, or storage that cannot be read, keeps today's behaviour.
 */
export function isFreshThankYouLead(input: ThankYouGuardInput): boolean {
  try {
    if (input.pathname.indexOf("/thank-you") !== 0) return true;
    const params = new URLSearchParams(input.search);
    const lc = Number(params.get("lc"));
    const fresh = lc > 0 && Math.abs(input.now - lc) <= THANK_YOU_FRESH_MS;
    // Tabs opened before the deploy redirect without lc: allow only an internal referrer.
    const legacy =
      !params.get("lc") &&
      Boolean(params.get("lead_name")) &&
      input.referrer.indexOf(input.origin) === 0;
    if (!fresh && !legacy) return false;
    const id = params.get("lc") || `legacy:${input.search}`;
    let seen: unknown = [];
    try {
      seen = JSON.parse(input.storage?.getItem(THANK_YOU_SEEN_KEY) || "[]");
    } catch {
      // Storage blocked or unreadable. Fall through and still allow the view.
    }
    if (!Array.isArray(seen) || seen.indexOf(id) !== -1) {
      if (!Array.isArray(seen)) return true;
      return false;
    }
    try {
      input.storage?.setItem(
        THANK_YOU_SEEN_KEY,
        JSON.stringify([...seen, id].slice(-20)),
      );
    } catch {
      // Writing the stamp failed. Fail open: this view still counts.
    }
    return true;
  } catch {
    return true;
  }
}
