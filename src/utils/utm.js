import { env } from "../config/env.js";

export function getCurrentUtmParams() {
  const params = new URLSearchParams(window.location.search);

  return {
    utm_source: params.get("utm_source") || "direct",
    utm_medium: params.get("utm_medium") || "none",
    utm_campaign: params.get("utm_campaign") || "none",
    utm_content: params.get("utm_content") || "none"
  };
}

export function hasCampaignUtm(utmParams) {
  return utmParams.utm_source !== "direct" || utmParams.utm_campaign !== "none";
}

export function updateAttributionStorage() {
  const currentUtm = getCurrentUtmParams();
  const stored = getStoredAttribution();

  const nextAttribution = {
    first_touch_source: stored.first_touch_source,
    first_touch_medium: stored.first_touch_medium,
    first_touch_campaign: stored.first_touch_campaign,
    last_touch_source: currentUtm.utm_source,
    last_touch_medium: currentUtm.utm_medium,
    last_touch_campaign: currentUtm.utm_campaign
  };

  if (!stored.first_touch_source && hasCampaignUtm(currentUtm)) {
    nextAttribution.first_touch_source = currentUtm.utm_source;
    nextAttribution.first_touch_medium = currentUtm.utm_medium;
    nextAttribution.first_touch_campaign = currentUtm.utm_campaign;
  }

  localStorage.setItem(env.attributionStorageKey, JSON.stringify(nextAttribution));

  return nextAttribution;
}

export function getStoredAttribution() {
  const fallback = {
    first_touch_source: "",
    first_touch_medium: "",
    first_touch_campaign: "",
    last_touch_source: "direct",
    last_touch_medium: "none",
    last_touch_campaign: "none"
  };

  try {
    const raw = localStorage.getItem(env.attributionStorageKey);

    if (!raw) {
      return fallback;
    }

    return {
      ...fallback,
      ...JSON.parse(raw)
    };
  } catch (error) {
    return fallback;
  }
}

export function getAttributionPayload() {
  return {
    ...getCurrentUtmParams(),
    ...getStoredAttribution()
  };
}