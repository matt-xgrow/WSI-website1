import Script from "next/script";
import {
  GA_MEASUREMENT_ID,
  GOOGLE_ADS_ID,
  GTM_ID,
  META_PIXEL_ID,
  TRACKING_HOSTS,
} from "@/lib/tracking";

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
          w.gtag('js', new Date());
          w.gtag('config', '${GA_MEASUREMENT_ID}');
          // Google Ads ${GOOGLE_ADS_ID} is loaded by ${GTM_ID}.
          // Do not config it here as well, or the Ads tag fires twice.
          // ${GTM_ID} also has a Google tag for ${GA_MEASUREMENT_ID}. If GTM starts
          // before gtag.js has loaded, GTM loads a second copy of the GA4 tag and
          // the events sent from this site's code (generate_lead, click_to_call)
          // are dropped. So GTM starts only after gtag.js has loaded (or failed),
          // with a 2 s fallback so GTM, Ads and Clarity always load.
          var started = false;
          function startGtm(){
            if (started) return;
            started = true;
            (function(w,d,s,l,i){w[l]=w[l]||[];w[l].push({'gtm.start':
            new Date().getTime(),event:'gtm.js'});var f=d.getElementsByTagName(s)[0],
            j=d.createElement(s),dl=l!='dataLayer'?'&l='+l:'';j.async=true;j.src=
            'https://www.googletagmanager.com/gtm.js?id='+i+dl;f.parentNode.insertBefore(j,f);
            })(w,d,'script','dataLayer','${GTM_ID}');
          }
          var g = d.createElement('script');
          g.async = true;
          g.src = 'https://www.googletagmanager.com/gtag/js?id=${GA_MEASUREMENT_ID}';
          g.onload = startGtm;
          g.onerror = startGtm;
          w.setTimeout(startGtm, 2000);
          d.head.appendChild(g);
        })(window,document);
      `}
    </Script>
  );
}

/**
 * Meta Pixel base code. Loads only on production hosts, same as GA4/GTM.
 * The noscript fallback is rendered separately at the top of <body> — never
 * inside <head>, which breaks some production HTML parsers.
 */
export function MetaPixelScripts() {
  return (
    <Script id="meta-pixel" strategy="afterInteractive">
      {`
        (function(w,d){
          if (${JSON.stringify(TRACKING_HOSTS)}.indexOf(w.location.hostname) === -1) return;
          if (w.fbq) return;
          !function(f,b,e,v,n,t,s){
            if(f.fbq)return;n=f.fbq=function(){n.callMethod?
            n.callMethod.apply(n,arguments):n.queue.push(arguments)};
            if(!f._fbq)f._fbq=n;n.push=n;n.loaded=!0;n.version='2.0';
            n.queue=[];t=b.createElement(e);t.async=!0;
            t.src=v;s=b.getElementsByTagName(e)[0];
            s.parentNode.insertBefore(t,s)
          }(w,d,'script','https://connect.facebook.net/en_US/fbevents.js');
          w.fbq('init', '${META_PIXEL_ID}');
          w.fbq('track', 'PageView');
        })(window,document);
      `}
    </Script>
  );
}

/** No-JS Meta Pixel fallback. Must sit in <body>, never in <head>. */
export function MetaPixelNoScript() {
  if (process.env.VERCEL_ENV !== "production") return null;
  return (
    <noscript>
      {/* 1x1 tracking pixel; next/image is not appropriate here. */}
      {/* eslint-disable-next-line @next/next/no-img-element */}
      <img
        height="1"
        width="1"
        style={{ display: "none" }}
        src={`https://www.facebook.com/tr?id=${META_PIXEL_ID}&ev=PageView&noscript=1`}
        alt=""
      />
    </noscript>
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
