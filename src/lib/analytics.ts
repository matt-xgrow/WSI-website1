"use client";

type AnalyticsValue = string | number | boolean | undefined;
type AnalyticsParams = Record<string, AnalyticsValue>;

declare global {
  interface Window {
    gtag?: (command: "event", eventName: string, params?: AnalyticsParams) => void;
    clarity?: (command: "event", eventName: string) => void;
    dataLayer?: object[];
  }
}

export function trackEvent(eventName: string, params: AnalyticsParams = {}) {
  if (typeof window === "undefined") return;

  if (typeof window.gtag === "function") {
    window.gtag("event", eventName, params);
  }
  window.clarity?.("event", eventName);
}

/**
 * Standard GA4 phone conversion. Call alongside any existing phone event.
 * Uses gtag when it is a function. If GA4 is loaded only through GTM and
 * window.gtag is undefined, pushes the same event for GTM. Does nothing
 * when gtag exists but is not a function.
 */
export function trackClickToCall() {
  if (typeof window === "undefined") return;

  if (typeof window.gtag === "function") {
    window.gtag("event", "click_to_call", { method: "tel" });
    return;
  }

  if (typeof window.gtag !== "undefined") return;

  window.dataLayer = window.dataLayer || [];
  window.dataLayer.push({ event: "click_to_call", method: "tel" });
}

export function trackLeadSubmitted(params: AnalyticsParams = {}) {
  trackEvent("generate_lead", {
    currency: "AUD",
    value: 0,
    ...params,
  });
}
