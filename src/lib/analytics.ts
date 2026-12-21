"use client";

import { GA_MEASUREMENT_ID } from "@/lib/tracking";

type AnalyticsValue = string | number | boolean | undefined;
type AnalyticsParams = Record<string, AnalyticsValue>;

declare global {
  interface Window {
    gtag?: (...args: unknown[]) => void;
    clarity?: (command: "event", eventName: string) => void;
    dataLayer?: unknown[];
    fbq?: (...args: unknown[]) => void;
  }
}

// GA4 G-JCY0TFZGHZ is configured by gtag.js in TrackingScripts. GTM-M9FBSTTS has
// no GA4 event tag for these names, so a plain dataLayer.push({ event }) would
// never reach GA4. Each event is sent once, as one gtag('event') command, and is
// never pushed to the dataLayer a second time (that would duplicate it).
const GA_EVENT_TIMEOUT_MS = 1000;
const HARD_REDIRECT_TIMEOUT_MS = 1200;

function ensureGtag() {
  window.dataLayer = window.dataLayer || [];
  if (typeof window.gtag !== "function") {
    // Same queue stub as the official snippet. gtag.js reads it when it loads.
    window.gtag = function gtag() {
      // eslint-disable-next-line prefer-rest-params
      window.dataLayer!.push(arguments);
    };
  }
  return window.gtag;
}

type SendOptions = {
  /** Called once, after GA4 confirms the hit or after the timeout. */
  onDone?: () => void;
};

function sendGaEvent(eventName: string, params: AnalyticsParams, options: SendOptions = {}) {
  const { onDone } = options;
  let done = false;
  const finish = () => {
    if (done) return;
    done = true;
    onDone?.();
  };
  const hardTimer = onDone ? window.setTimeout(finish, HARD_REDIRECT_TIMEOUT_MS) : undefined;

  try {
    const gtag = ensureGtag();
    gtag("event", eventName, {
      ...params,
      // No transport_type "beacon": in the preview test it made gtag send the
      // same hit twice when the page navigates right after. gtag's default
      // transport already survives navigation.
      ...(onDone
        ? {
            // gtag calls this once per destination (GA4, GTM, Ads). Only the
            // GA4 callback (or gtag's own timeout, with no id) may continue.
            event_callback: (destination?: unknown) => {
              if (typeof destination === "string" && destination !== GA_MEASUREMENT_ID) return;
              window.clearTimeout(hardTimer);
              finish();
            },
            event_timeout: GA_EVENT_TIMEOUT_MS,
          }
        : {}),
    });
  } catch {
    // A tracking failure must never block the visitor.
  }

  try {
    window.clarity?.("event", eventName);
  } catch {
    // Ignore Clarity errors.
  }
}

export function trackEvent(eventName: string, params: AnalyticsParams = {}) {
  if (typeof window === "undefined") return;
  sendGaEvent(eventName, params);
}

/** Standard GA4 phone conversion. Call alongside click_call on a tel: link. */
export function trackClickToCall(params: AnalyticsParams = {}) {
  if (typeof window === "undefined") return;
  sendGaEvent("click_to_call", { method: "tel", ...params });
}

/**
 * Sends generate_lead once. When onDone is given (e.g. the redirect to
 * /thank-you/), it runs after GA4 confirms the hit, after event_timeout (1 s),
 * or at the latest after 1.2 s if gtag.js never loads (ad blockers).
 */
export function trackLeadSubmitted(params: AnalyticsParams = {}, onDone?: () => void) {
  if (typeof window === "undefined") {
    onDone?.();
    return;
  }
  sendGaEvent(
    "generate_lead",
    {
      currency: "AUD",
      value: 0,
      ...params,
    },
    { onDone },
  );
}

/** GA4 form_start. Call once per form session on first focus or change. */
export function trackFormStart(params: AnalyticsParams = {}) {
  trackEvent("form_start", params);
}

/** GA4 form_step. Call on each multi-step form transition. */
export function trackFormStep(params: AnalyticsParams = {}) {
  trackEvent("form_step", params);
}

function trackMeta(eventName: string) {
  if (typeof window === "undefined") return;
  try {
    if (typeof window.fbq === "function") {
      window.fbq("track", eventName);
    }
  } catch {
    // A tracking failure must never block the visitor.
  }
}

/** Meta Pixel PageView after the first load (client-side route changes). */
export function trackMetaPageView() {
  trackMeta("PageView");
}

/** Meta Pixel Lead. Call once after a successful form submission. */
export function trackMetaLead() {
  trackMeta("Lead");
}

/** Meta Pixel Contact. Call on tel: link clicks. */
export function trackMetaContact() {
  trackMeta("Contact");
}
