import Script from "next/script";
import { GA_MEASUREMENT_ID, GOOGLE_ADS_ID, GTM_ID, TRACKING_HOSTS } from "@/lib/tracking";

/**
 * GA4 is loaded once here. GTM is loaded once and already fires Google Ads
 * AW-738839583 (and Microsoft Clarity yxk40fua6u), so this file does not
 * config Ads again.
 *
 * Tags load only on the production hosts (TRACKING_HOSTS). Vercel preview and
 * deployment URLs (*.vercel.app) load no GA4, GTM, Ads or Clarity, so tests
 * there never reach the client's reports.
 */
export function TrackingScripts() {
  return (
    <Script id="tracking-loader" strategy="afterInteractive">
      {`
        (function(w,d){
          if (${JSON.stringify(TRACKING_HOSTS)}.indexOf(w.location.hostname) === -1) return;
          w.dataLayer = w.dataLayer || [];
          function gtag(){w.dataLayer.push(arguments);}
          w.gtag = w.gtag || gtag;
          var g = d.createElement('script');
          g.async = true;
          g.src = 'https://www.googletagmanager.com/gtag/js?id=${GA_MEASUREMENT_ID}';
          d.head.appendChild(g);
          w.gtag('js', new Date());
          w.gtag('config', '${GA_MEASUREMENT_ID}');
          // Google Ads ${GOOGLE_ADS_ID} is loaded by ${GTM_ID}.
          // Do not config it here as well, or the Ads tag fires twice.
          (function(w,d,s,l,i){w[l]=w[l]||[];w[l].push({'gtm.start':
          new Date().getTime(),event:'gtm.js'});var f=d.getElementsByTagName(s)[0],
          j=d.createElement(s),dl=l!='dataLayer'?'&l='+l:'';j.async=true;j.src=
          'https://www.googletagmanager.com/gtm.js?id='+i+dl;f.parentNode.insertBefore(j,f);
          })(w,d,'script','dataLayer','${GTM_ID}');
        })(window,document);
      `}
    </Script>
  );
}

/** No-JS GTM fallback, only in production builds (it cannot check the host). */
export function GtmNoScript() {
  if (process.env.VERCEL_ENV !== "production") return null;
  return (
    <noscript>
      <iframe
        src={`https://www.googletagmanager.com/ns.html?id=${GTM_ID}`}
        height="0"
        width="0"
        style={{ display: "none", visibility: "hidden" }}
        title="Google Tag Manager"
      />
    </noscript>
  );
}
