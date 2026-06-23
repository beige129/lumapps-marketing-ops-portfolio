import { env } from "../config/env.js";
import { getAttributionPayload, updateAttributionStorage } from "../utils/utm.js";
import { getIntentLevel } from "../utils/leadScoring.js";

export function initAnalytics() {
  window.dataLayer = window.dataLayer || [];

  updateAttributionStorage();

  if (env.gtmId) {
    loadGoogleTagManager(env.gtmId);
  }

  if (env.enableDebug) {
    console.log("Analytics initialized", {
      appEnv: env.appEnv,
      hasGtmId: Boolean(env.gtmId),
      hasGa4MeasurementId: Boolean(env.ga4MeasurementId),
      hasMixpanelToken: Boolean(env.mixpanelToken)
    });
  }
}

function loadGoogleTagManager(gtmId) {
  if (document.querySelector(`[data-gtm-id="${gtmId}"]`)) {
    return;
  }

  window.dataLayer.push({
    "gtm.start": new Date().getTime(),
    event: "gtm.js"
  });

  const script = document.createElement("script");
  script.async = true;
  script.src = `https://www.googletagmanager.com/gtm.js?id=${gtmId}`;
  script.dataset.gtmId = gtmId;

  document.head.appendChild(script);
}

export function trackEvent(eventName, properties = {}) {
  const eventPayload = {
    event_name: eventName,
    event_id: createEventId(),
    timestamp: new Date().toISOString(),
    page_url: window.location.href,
    page_title: document.title,
    intent_level: getIntentLevel(eventName),
    ...getAttributionPayload(),
    ...properties
  };

  window.dataLayer = window.dataLayer || [];
  window.dataLayer.push({
    event: eventName,
    ...eventPayload
  });

  if (window.mixpanel && env.mixpanelToken) {
    window.mixpanel.track(eventName, eventPayload);
  }

  updateEventLog(eventPayload);

  if (env.enableDebug) {
    console.log("Tracked marketing event:", eventPayload);
  }

  return eventPayload;
}

function updateEventLog(eventPayload) {
  const eventLog = document.getElementById("event-log");

  if (!eventLog) {
    return;
  }

  eventLog.textContent = JSON.stringify(eventPayload, null, 2);
}

function createEventId() {
  if (window.crypto && window.crypto.randomUUID) {
    return window.crypto.randomUUID();
  }

  return `evt_${Date.now()}_${Math.random().toString(16).slice(2)}`;
}