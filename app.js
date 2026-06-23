const eventLog = document.getElementById("event-log");

function getUtmParams() {
  const params = new URLSearchParams(window.location.search);

  return {
    utm_source: params.get("utm_source") || "direct",
    utm_medium: params.get("utm_medium") || "none",
    utm_campaign: params.get("utm_campaign") || "none",
    utm_content: params.get("utm_content") || "none"
  };
}

function getIntentLevel(eventName) {
  const highIntentEvents = ["demo_requested", "contact_clicked"];
  const mediumIntentEvents = ["guide_downloaded", "webinar_registered", "newsletter_subscribed"];

  if (highIntentEvents.includes(eventName)) {
    return "high";
  }

  if (mediumIntentEvents.includes(eventName)) {
    return "medium";
  }

  return "low";
}

function trackEvent(eventName, properties = {}) {
  const eventPayload = {
    event_name: eventName,
    timestamp: new Date().toISOString(),
    page_url: window.location.href,
    page_title: document.title,
    intent_level: getIntentLevel(eventName),
    ...getUtmParams(),
    ...properties
  };

  console.log("Tracked marketing event:", eventPayload);

  if (eventLog) {
    eventLog.textContent = JSON.stringify(eventPayload, null, 2);
  }

  /*
    Later: Google Tag Manager dataLayer push
    This lets GTM listen to the event and send it to GA4.
  */
  window.dataLayer = window.dataLayer || [];
  window.dataLayer.push({
    event: eventName,
    ...eventPayload
  });

  /*
    Later: Mixpanel tracking
    After installing Mixpanel, uncomment this:

    if (window.mixpanel) {
      window.mixpanel.track(eventName, eventPayload);
    }
  */

  return eventPayload;
}

document.querySelectorAll(".tracking-btn").forEach((button) => {
  button.addEventListener("click", () => {
    const eventName = button.dataset.event || "cta_clicked";
    const label = button.dataset.label || "unknown_cta";

    trackEvent(eventName, {
      cta_label: label,
      project: "workhub_ai",
      source: "portfolio_demo"
    });

    if (label === "view_projects") {
      document.getElementById("projects").scrollIntoView({ behavior: "smooth" });
    }

    if (label === "contact_top" || label === "contact_bottom") {
      document.getElementById("contact").scrollIntoView({ behavior: "smooth" });
    }
  });
});

trackEvent("page_viewed", {
  project: "portfolio",
  source: "site_load"
});