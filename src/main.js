import "./styles/main.css";

import { Header } from "./components/Header.js";
import { Hero } from "./components/Hero.js";
import { About } from "./components/About.js";
import { Projects } from "./components/Projects.js";
import { TrackingDemo } from "./components/TrackingDemo.js";
import { LeadFormSection, setupLeadForm } from "./components/LeadForm.js";
import { IntentModel } from "./components/IntentModel.js";
import { Contact } from "./components/Contact.js";
import { Footer } from "./components/Footer.js";

import { initAnalytics, trackEvent } from "./services/analytics.js";
import {
  calculateIntentScore,
  extractEmailDomain,
  getLeadPriority,
  getRecommendedFollowUp
} from "./utils/leadScoring.js";

function renderApp() {
  const app = document.getElementById("app");

  if (!app) {
    console.error("App root element not found.");
    return;
  }

  app.innerHTML = `
    ${Header()}
    <main>
      ${Hero()}
      ${About()}
      ${Projects()}
      ${TrackingDemo()}
      ${LeadFormSection()}
      ${IntentModel()}
      ${Contact()}
    </main>
    ${Footer()}
  `;
}

function setupCtaTracking() {
  const trackingButtons = document.querySelectorAll("[data-track='true']");

  console.log("Tracking buttons found:", trackingButtons.length);

  trackingButtons.forEach((button) => {
    button.addEventListener("click", () => {
      const eventName = button.dataset.event || "cta_clicked";
      const label = button.dataset.label || "unknown_cta";

      trackEvent(eventName, {
        cta_label: label,
        project: "workhub_ai",
        source: "portfolio_demo"
      });

      handleCtaScroll(label);
    });
  });
}

function handleCtaScroll(label) {
  const sectionMap = {
    view_projects: "projects",
    book_demo: "demo-form-section",
    contact_top: "contact",
    contact_bottom: "contact"
  };

  const targetId = sectionMap[label];

  if (!targetId) {
    return;
  }

  const targetSection = document.getElementById(targetId);

  if (targetSection) {
    targetSection.scrollIntoView({ behavior: "smooth" });
  }
}

renderApp();
initAnalytics();
setupCtaTracking();

setupLeadForm(trackEvent, {
  calculateIntentScore,
  extractEmailDomain,
  getLeadPriority,
  getRecommendedFollowUp
});

trackEvent("page_viewed", {
  project: "portfolio",
  source: "site_load"
});