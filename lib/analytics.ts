declare global {
  interface Window {
    // gtag is only present after the user accepts cookies
    gtag?: (...args: unknown[]) => void;
  }
}

/**
 * Fire a GA4 event. Safe to call at any time — silently does nothing if the
 * user has not accepted analytics cookies or if gtag hasn't loaded yet.
 */
export function trackEvent(
  eventName: string,
  params?: Record<string, string | number | boolean>
): void {
  if (typeof window !== "undefined" && typeof window.gtag === "function") {
    window.gtag("event", eventName, params ?? {});
  }
}
