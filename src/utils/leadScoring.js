export function getIntentLevel(eventName) {
  const highIntentEvents = ["demo_requested", "contact_clicked", "form_submitted"];
  const mediumIntentEvents = [
    "guide_downloaded",
    "webinar_registered",
    "newsletter_subscribed"
  ];

  if (highIntentEvents.includes(eventName)) {
    return "high";
  }

  if (mediumIntentEvents.includes(eventName)) {
    return "medium";
  }

  return "low";
}

export function calculateIntentScore(eventName, companySize, painPoint) {
  let score = 0;

  if (eventName === "demo_requested") {
    score += 40;
  }

  if (eventName === "form_submitted") {
    score += 50;
  }

  if (companySize === "201-500") {
    score += 15;
  }

  if (companySize === "501-1000") {
    score += 20;
  }

  if (companySize === "1000+") {
    score += 25;
  }

  if (painPoint === "frontline_workforce") {
    score += 25;
  }

  if (painPoint === "internal_communication") {
    score += 20;
  }

  if (painPoint === "employee_engagement") {
    score += 15;
  }

  return score;
}

export function getLeadPriority(score) {
  if (score >= 80) {
    return "high_priority";
  }

  if (score >= 50) {
    return "medium_priority";
  }

  return "low_priority";
}

export function getRecommendedFollowUp(painPoint, leadPriority) {
  if (leadPriority === "high_priority") {
    return "Route to sales and suggest a demo follow-up within 24 hours.";
  }

  if (painPoint === "frontline_workforce") {
    return "Send a frontline workforce communication case study.";
  }

  if (painPoint === "internal_communication") {
    return "Send an internal communication and employee hub guide.";
  }

  if (painPoint === "onboarding") {
    return "Invite the lead to an onboarding workflow webinar.";
  }

  return "Add the lead to a nurture sequence with relevant educational content.";
}

export function extractEmailDomain(email) {
  if (!email || !email.includes("@")) {
    return "unknown";
  }

  return email.split("@")[1].toLowerCase();
}