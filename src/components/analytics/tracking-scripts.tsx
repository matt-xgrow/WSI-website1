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
          // Hold only Clixtell and Clarity until window.load. GTM, gtag and Ads
          // insert as before. Any failure leaves those scripts on today's path.
          try {
            var nativeAppend = Node.prototype.appendChild;
            var nativeInsert = Node.prototype.insertBefore;
            var heldScripts = [];
            var thirdPartyReleased = d.readyState === 'complete';
            function isHeldThirdParty(node) {
              if (!node || node.tagName !== 'SCRIPT') return false;
              var src = node.src || '';
              return src.indexOf('scripts.clixtell.com') !== -1 || src.indexOf('clarity.ms') !== -1;
            }
            function releaseThirdParty() {
              if (thirdPartyReleased) return;
              thirdPartyReleased = true;
              Node.prototype.appendChild = nativeAppend;
              Node.prototype.insertBefore = nativeInsert;
              var pending = heldScripts.splice(0);
              for (var i = 0; i < pending.length; i++) {
                try { nativeAppend.call(d.head || d.documentElement, pending[i]); } catch (err) {}
              }
            }
            if (!thirdPartyReleased) {
              Node.prototype.appendChild = function(node) {
                try {
                  if (!thirdPartyReleased && isHeldThirdParty(node)) {
                    heldScripts.push(node);
                    return node;
                  }
                } catch (err) {}
                return nativeAppend.call(this, node);
              };
              Node.prototype.insertBefore = function(node, ref) {
                try {
                  if (!thirdPartyReleased && isHeldThirdParty(node)) {
                    heldScripts.push(node);
                    return node;
                  }
                } catch (err) {}
                return nativeInsert.call(this, node, ref);
              };
              w.addEventListener('load', releaseThirdParty);
              if (d.readyState === 'complete') releaseThirdParty();
            }
          } catch (err) {}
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
          function isFreshLead(){
            try {
              if (w.location.pathname.indexOf('/thank-you') !== 0) return true;
              var p = new URLSearchParams(w.location.search), lc = Number(p.get('lc'));
              var fresh = lc > 0 && Math.abs(Date.now() - lc) <= 15*60*1000;
              // tabs opened before the deploy redirect without lc: allow only an internal referrer
              var legacy = !p.get('lc') && p.get('lead_name') && d.referrer.indexOf(w.location.origin) === 0;
              if (!fresh && !legacy) return false;
              var id = p.get('lc') || ('legacy:' + w.location.search), seen = [];
              try { seen = JSON.parse(w.localStorage.getItem('wsi_ty_seen') || '[]'); } catch(e) {}
              if (seen.indexOf(id) !== -1) return false;
              try { w.localStorage.setItem('wsi_ty_seen', JSON.stringify(seen.concat(id).slice(-20))); } catch(e) {}
              return true;
            } catch (e) { return true; }
          }
          function startGtm(){
            if (started || !isFreshLead()) return;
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
