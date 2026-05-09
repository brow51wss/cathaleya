"use client";

import { trackEvent } from "@/lib/analytics";
import type { AnchorHTMLAttributes } from "react";

interface Props extends AnchorHTMLAttributes<HTMLAnchorElement> {
  eventName: string;
  eventParams?: Record<string, string | number | boolean>;
}

/**
 * Drop-in replacement for <a> that fires a GA4 event on click.
 * Safe to use anywhere — silently does nothing if consent hasn't been given.
 */
export default function TrackedLink({
  eventName,
  eventParams,
  onClick,
  children,
  ...rest
}: Props) {
  return (
    <a
      {...rest}
      onClick={(e) => {
        trackEvent(eventName, eventParams);
        onClick?.(e);
      }}
    >
      {children}
    </a>
  );
}
