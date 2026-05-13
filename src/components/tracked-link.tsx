"use client";

import type { AnchorHTMLAttributes, ReactNode } from "react";

type TrackingPayload = {
  cta_label: string;
  target_url: string;
  page_path: string;
};

type TrackedLinkProps = {
  href: string;
  ctaLabel: string;
  children: ReactNode;
  className?: string;
} & Omit<AnchorHTMLAttributes<HTMLAnchorElement>, "href" | "children" | "className">;

declare global {
  interface Window {
    dataLayer?: Array<Record<string, unknown>>;
    gtag?: (event: "event", action: string, payload: Record<string, unknown>) => void;
    va?: (event: "track", name: string, payload?: Record<string, unknown>) => void;
  }
}

function withPreservedUtm(targetHref: string) {
  if (typeof window === "undefined") {
    return targetHref;
  }

  const target = new URL(targetHref, window.location.href);
  const current = new URLSearchParams(window.location.search);

  current.forEach((value, key) => {
    if (key.startsWith("utm_") && !target.searchParams.has(key)) {
      target.searchParams.set(key, value);
    }
  });

  return target.toString();
}

function trackCta(payload: TrackingPayload) {
  window.dataLayer?.push({
    event: "cta_redirect",
    ...payload
  });

  window.gtag?.("event", "cta_redirect", {
    event_category: "conversion",
    event_label: payload.cta_label,
    target_url: payload.target_url,
    page_path: payload.page_path
  });

  window.va?.("track", "CTA Redirect", payload);
}

export function TrackedLink({
  href,
  ctaLabel,
  children,
  className,
  onClick,
  ...props
}: TrackedLinkProps) {
  return (
    <a
      href={href}
      className={className}
      onClick={(event) => {
        onClick?.(event);

        if (event.defaultPrevented) {
          return;
        }

        event.preventDefault();

        const targetUrl = withPreservedUtm(href);
        trackCta({
          cta_label: ctaLabel,
          target_url: targetUrl,
          page_path: window.location.pathname
        });

        window.location.assign(targetUrl);
      }}
      {...props}
    >
      {children}
    </a>
  );
}

