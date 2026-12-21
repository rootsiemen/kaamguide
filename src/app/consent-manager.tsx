"use client";

import { useEffect, useState } from "react";
import { usePathname } from "next/navigation";

const CONSENT_KEY = "kaamguide-cookie-consent";
const GA_ID = "G-1RP6FM2MJQ";
const ADSENSE_CLIENT = "ca-pub-9075805757065172";

// Legal / non-content pages par advertising script kabhi load nahi hota.
const NO_AD_PATHS = new Set([
  "/about",
  "/contact",
  "/privacy-policy",
  "/terms",
  "/disclaimer",
  "/editorial-policy",
]);

type Consent = "accepted" | "rejected" | null;

function loadScript(id: string, src: string, crossOrigin?: string) {
  if (document.getElementById(id)) return;
  const script = document.createElement("script");
  script.id = id;
  script.async = true;
  script.src = src;
  if (crossOrigin) script.crossOrigin = crossOrigin;
  document.head.appendChild(script);
}

function loadAnalytics() {
  const w = window as unknown as {
    dataLayer?: unknown[];
    gtag?: (...args: unknown[]) => void;
  };
  w.dataLayer = w.dataLayer || [];
  if (!w.gtag) {
    w.gtag = (...args: unknown[]) => {
      w.dataLayer!.push(args);
    };
  }
  w.gtag("consent", "default", {
    ad_storage: "denied",
    ad_user_data: "denied",
    ad_personalization: "denied",
    analytics_storage: "denied",
  });
  w.gtag("consent", "update", {
    ad_storage: "granted",
    ad_user_data: "granted",
    ad_personalization: "granted",
    analytics_storage: "granted",
  });
  w.gtag("js", new Date());
  w.gtag("config", GA_ID);
  loadScript("kaamguide-ga", `https://www.googletagmanager.com/gtag/js?id=${GA_ID}`);
}

function loadAdsense() {
  loadScript(
    "kaamguide-adsense",
    `https://pagead2.googlesyndication.com/pagead/js/adsbygoogle.js?client=${ADSENSE_CLIENT}`,
    "anonymous"
  );
}

export function CookieSettingsButton() {
  return (
    <button
      type="button"
      className="hover:text-green-700 cursor-pointer"
      onClick={() => {
        try {
          localStorage.removeItem(CONSENT_KEY);
        } catch {
          // ignore
        }
        window.location.reload();
      }}
    >
      Cookie Settings
    </button>
  );
}

export default function ConsentManager() {
  const pathname = usePathname();
  const [consent, setConsent] = useState<Consent>(null);
  const [ready, setReady] = useState(false);

  useEffect(() => {
    let stored: Consent = null;
    try {
      const value = localStorage.getItem(CONSENT_KEY);
      if (value === "accepted" || value === "rejected") stored = value;
    } catch {
      stored = null;
    }
    setConsent(stored);
    setReady(true);
  }, []);

  useEffect(() => {
    if (consent !== "accepted") return;
    loadAnalytics();
    if (pathname && !NO_AD_PATHS.has(pathname)) {
      loadAdsense();
    }
  }, [consent, pathname]);

  if (!ready || consent !== null) return null;

  const choose = (value: Exclude<Consent, null>) => {
    try {
      localStorage.setItem(CONSENT_KEY, value);
    } catch {
      // ignore
    }
    setConsent(value);
  };

  return (
    <div
      role="dialog"
      aria-label="Cookie consent"
      className="fixed inset-x-0 bottom-0 z-50 border-t border-zinc-200 bg-white shadow-[0_-4px_24px_rgba(0,0,0,0.08)]"
    >
      <div className="mx-auto flex max-w-5xl flex-col gap-3 px-4 py-4 sm:flex-row sm:items-center sm:justify-between">
        <p className="text-sm leading-relaxed text-zinc-700">
          Hum website ki behtari ke liye Google Analytics aur ishtehaarat ke
          liye Google AdSense cookies istemal karte hain. Aap ki ijazat ke
          baghair ye scripts load nahi hote. Tafseel{" "}
          <a href="/privacy-policy" className="font-medium text-green-700 underline">
            Privacy Policy
          </a>{" "}
          me parhein.
        </p>
        <div className="flex shrink-0 gap-2">
          <button
            type="button"
            onClick={() => choose("rejected")}
            className="rounded-lg border border-zinc-300 px-4 py-2 text-sm font-semibold text-zinc-700 hover:bg-zinc-50"
          >
            Reject
          </button>
          <button
            type="button"
            onClick={() => choose("accepted")}
            className="rounded-lg bg-green-700 px-4 py-2 text-sm font-semibold text-white hover:bg-green-800"
          >
            Accept
          </button>
        </div>
      </div>
    </div>
  );
}
