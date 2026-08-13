import Script from "next/script";
import "./globals.css";

export const metadata = {
  title: "Magic Glove Window Cleaning | Free Estimates",
  description:
    "Residential & commercial window cleaning, solar panel cleaning, tint removal, and storefront maintenance across Los Angeles & San Bernardino Counties.",
  icons: {
    icon: [
      { url: "/favicon.ico" },
      { url: "/favicon-32x32.png", sizes: "32x32", type: "image/png" },
      { url: "/favicon-16x16.png", sizes: "16x16", type: "image/png" },
    ],
    apple: [{ url: "/apple-touch-icon.png", sizes: "180x180" }],
  },
  manifest: "/site.webmanifest",
};

const GOOGLE_ADS_ID = "AW-18166038580";
const GOOGLE_ADS_FORM_SUBMISSION_LABEL = "vWInCJ73j9QcELSAn9ZD";
const META_PIXEL_ID = "1369979824765442";

export default function RootLayout({ children }) {
  return (
    <html lang="en">
      <body>
        {children}

        {/* Meta Pixel */}
        <Script id="meta-pixel" strategy="afterInteractive">
          {`
            !function(f,b,e,v,n,t,s)
            {if(f.fbq)return;n=f.fbq=function(){n.callMethod?
            n.callMethod.apply(n,arguments):n.queue.push(arguments)};
            if(!f._fbq)f._fbq=n;n.push=n;n.loaded=!0;n.version='2.0';
            n.queue=[];t=b.createElement(e);t.async=!0;
            t.src=v;s=b.getElementsByTagName(e)[0];
            s.parentNode.insertBefore(t,s)}(window, document,'script',
            'https://connect.facebook.net/en_US/fbevents.js');
            fbq('init', '${META_PIXEL_ID}');
            fbq('track', 'PageView');
          `}
        </Script>
        <noscript>
          <img
            height="1"
            width="1"
            style={{ display: "none" }}
            src={`https://www.facebook.com/tr?id=${META_PIXEL_ID}&ev=PageView&noscript=1`}
            alt=""
          />
        </noscript>

        {/* Google Ads global site tag */}
        <Script
          src={`https://www.googletagmanager.com/gtag/js?id=${GOOGLE_ADS_ID}`}
          strategy="afterInteractive"
        />
        <Script id="google-ads-tag" strategy="afterInteractive">
          {`
            window.dataLayer = window.dataLayer || [];
            function gtag(){dataLayer.push(arguments);}
            window.gtag = window.gtag || gtag;
            gtag('js', new Date());
            gtag('config', '${GOOGLE_ADS_ID}');
          `}
        </Script>

        {/*
          Free Estimate Form Submission conversions.
          The site reports Google Ads and Meta Lead conversions only after
          /api/estimate succeeds so fake/failed button clicks are not counted.
        */}
        <Script id="estimate-form-conversions" strategy="afterInteractive">
          {`
            (function () {
              const sendTo = '${GOOGLE_ADS_ID}/${GOOGLE_ADS_FORM_SUBMISSION_LABEL}';

              window.gtag_report_conversion = function (url) {
                const callback = function () {
                  if (typeof url !== 'undefined') {
                    window.location = url;
                  }
                };

                if (typeof window.gtag === 'function') {
                  window.gtag('event', 'conversion', {
                    send_to: sendTo,
                    event_callback: callback
                  });
                }

                return false;
              };

              if (window.__magicGloveConversionPatch) return;
              window.__magicGloveConversionPatch = true;

              const originalFetch = window.fetch;
              if (typeof originalFetch !== 'function') return;

              window.fetch = async function (...args) {
                const response = await originalFetch.apply(this, args);

                try {
                  const request = args[0];
                  const options = args[1] || {};
                  const url = typeof request === 'string' ? request : request && request.url;
                  const method = (options.method || (request && request.method) || 'GET').toUpperCase();

                  if (url && String(url).includes('/api/estimate') && method === 'POST' && response.ok) {
                    response.clone().json().then(function (data) {
                      if (data && data.ok) {
                        if (typeof window.gtag_report_conversion === 'function') {
                          window.gtag_report_conversion();
                        }

                        if (typeof window.fbq === 'function') {
                          window.fbq('track', 'Lead');
                        }
                      }
                    }).catch(function () {});
                  }
                } catch (error) {}

                return response;
              };
            })();
          `}
        </Script>
      </body>
    </html>
  );
}
