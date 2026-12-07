export type AnalyticsEvent =
  | "page_view"
  | "session_start"
  | "language_switch"
  | "video_play"
  | "video_error"
  | "video_complete"
  | "lead_form_started"
  | "lead_form_submitted"
  | "whatsapp_community_click";

type AnalyticsParams = Record<string, string | number | boolean | undefined>;

type AnalyticsWindow = Window & {
  gtag?: (command: "event", eventName: string, params?: AnalyticsParams) => void;
  fbq?: (command: "trackCustom", eventName: string, params?: AnalyticsParams) => void;
};

export function trackEvent(event: AnalyticsEvent, params: AnalyticsParams = {}) {
  if (typeof window === "undefined") return;

  const detail = { event, params, timestamp: new Date().toISOString() };
  window.dispatchEvent(new CustomEvent("finora:analytics", { detail }));

  const analyticsWindow = window as AnalyticsWindow;
  analyticsWindow.gtag?.("event", event, params);
  analyticsWindow.fbq?.("trackCustom", event, params);
}
