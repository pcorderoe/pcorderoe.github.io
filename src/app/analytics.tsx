"use client";

import Script from "next/script";
import { useEffect, useState } from "react";

const GA_ID = "G-022LT0T8R1";
const KEY = "ga-consent";

type Gtag = (...args: unknown[]) => void;
const gtag: Gtag = (...args) => {
  const w = window as unknown as { gtag?: Gtag };
  w.gtag?.(...args);
};

export default function Analytics() {
  const [ask, setAsk] = useState(false);

  useEffect(() => {
    let stored: string | null = null;
    try {
      stored = localStorage.getItem(KEY);
    } catch {}
    if (!stored) setAsk(true);

    const onClick = (e: MouseEvent) => {
      const a = (e.target as HTMLElement | null)?.closest?.("a");
      const href = a?.getAttribute("href") ?? "";
      const location = a?.closest("section, .hero, header")?.className.split(" ")[0] || "page";
      if (href.startsWith("mailto:")) gtag("event", "generate_lead", { method: "email", location });
      else if (href.includes("linkedin.com")) gtag("event", "social_click", { network: "linkedin", location });
      else if (href.includes("github.com")) gtag("event", "social_click", { network: "github", location });
    };
    document.addEventListener("click", onClick);
    return () => document.removeEventListener("click", onClick);
  }, []);

  const choose = (granted: boolean) => {
    try {
      localStorage.setItem(KEY, granted ? "granted" : "denied");
    } catch {}
    gtag("consent", "update", { analytics_storage: granted ? "granted" : "denied" });
    setAsk(false);
  };

  return (
    <>
      <Script id="ga-init" strategy="afterInteractive">
        {`window.dataLayer=window.dataLayer||[];function gtag(){dataLayer.push(arguments);}
gtag('consent','default',{analytics_storage:'denied',ad_storage:'denied',ad_user_data:'denied',ad_personalization:'denied'});
try{if(localStorage.getItem('${KEY}')==='granted'){gtag('consent','update',{analytics_storage:'granted'});}}catch(e){}
gtag('js',new Date());gtag('config','${GA_ID}');`}
      </Script>
      <Script src={`https://www.googletagmanager.com/gtag/js?id=${GA_ID}`} strategy="afterInteractive" />
      {ask && (
        <div className="consent" role="region" aria-label="Cookie preferences">
          <p>This site uses cookies to count visits.</p>
          <div>
            <button type="button" className="c-no" onClick={() => choose(false)}>
              Decline
            </button>
            <button type="button" className="c-yes" onClick={() => choose(true)}>
              Accept
            </button>
          </div>
        </div>
      )}
    </>
  );
}
