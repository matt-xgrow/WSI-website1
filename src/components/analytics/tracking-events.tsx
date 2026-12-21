"use client";

import { useEffect, useRef } from "react";
import { usePathname } from "next/navigation";
import {
  trackClickToCall,
  trackEvent,
  trackMetaContact,
  trackMetaPageView,
} from "@/lib/analytics";
import { readCampaignParams } from "@/lib/campaign";

function getLinkLabel(link: HTMLAnchorElement) {
  return link.getAttribute("aria-label") || link.textContent?.trim() || "";
}

export function TrackingEvents() {
  const pathname = usePathname();
  const isFirstPath = useRef(true);

  useEffect(() => {
    // Capture click IDs on first paint and after client navigations so they
    // survive in sessionStorage after the landing query string is gone.
    readCampaignParams();
    if (isFirstPath.current) {
      isFirstPath.current = false;
      return;
    }
    trackMetaPageView();
  }, [pathname]);

  useEffect(() => {
    const onClick = (event: MouseEvent) => {
      const target = event.target;
      if (!(target instanceof Element)) return;

      const link = target.closest("a");
      if (!(link instanceof HTMLAnchorElement)) return;

      const href = link.getAttribute("href") || "";
      const label = getLinkLabel(link);

      if (href.startsWith("tel:")) {
        const page_path = window.location.pathname;
        trackEvent("click_call", { link_text: label, link_url: href, page_path });
        trackClickToCall({ link_url: href, page_path });
        trackMetaContact();
        return;
      }

      if (href.includes("wa.me") || href.includes("api.whatsapp.com")) {
        trackEvent("click_whatsapp", {
          link_text: label,
          link_url: href,
          page_path: window.location.pathname,
        });
        return;
      }

      if (href === "#quote" || href.endsWith("/#quote")) {
        trackEvent("click_quote_cta", {
          link_text: label,
          link_url: href,
          page_path: window.location.pathname,
        });
      }
    };

    document.addEventListener("click", onClick);
    return () => document.removeEventListener("click", onClick);
  }, []);

  return null;
}
