export const env = {
  appEnv: import.meta.env.VITE_APP_ENV || "development",
  enableDebug: import.meta.env.VITE_ENABLE_DEBUG === "true",

  gtmId: import.meta.env.VITE_GTM_ID || "",
  ga4MeasurementId: import.meta.env.VITE_GA4_MEASUREMENT_ID || "",
  mixpanelToken: import.meta.env.VITE_MIXPANEL_TOKEN || "",

  attributionStorageKey:
    import.meta.env.VITE_ATTRIBUTION_STORAGE_KEY ||
    "lumapps_portfolio_attribution"
};