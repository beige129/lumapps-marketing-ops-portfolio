export function LeadFormSection() {
  return `
    <section id="demo-form-section" class="section section-light">
      <div class="container form-layout">
        <div>
          <p class="eyebrow">Lead capture demo</p>
          <h2>Book a Demo form</h2>
          <p class="section-intro">
            This form simulates a B2B lead capture flow. On submission, the page generates a
            CRM-ready lead payload with UTM attribution, company information, pain point,
            intent score and recommended next step.
          </p>

          <div class="logic-box">
            <h3>What this proves</h3>
            <ul>
              <li>Form submission tracking</li>
              <li>Lead data capture</li>
              <li>Email domain extraction</li>
              <li>Intent scoring</li>
              <li>CRM-ready status assignment</li>
              <li>Automation-ready event payload</li>
            </ul>
          </div>
        </div>

        <form id="demo-request-form" class="lead-form">
          <label>
            Full name
            <input type="text" id="full-name" name="full_name" placeholder="Alex Martin" required />
          </label>

          <label>
            Work email
            <input type="email" id="work-email" name="work_email" placeholder="alex@company.com" required />
          </label>

          <label>
            Company
            <input type="text" id="company-name" name="company_name" placeholder="Company name" required />
          </label>

          <label>
            Company size
            <select id="company-size" name="company_size" required>
              <option value="">Select company size</option>
              <option value="1-50">1-50 employees</option>
              <option value="51-200">51-200 employees</option>
              <option value="201-500">201-500 employees</option>
              <option value="501-1000">501-1000 employees</option>
              <option value="1000+">1000+ employees</option>
            </select>
          </label>

          <label>
            Main pain point
            <select id="pain-point" name="pain_point" required>
              <option value="">Select main pain point</option>
              <option value="internal_communication">Internal communication</option>
              <option value="employee_engagement">Employee engagement</option>
              <option value="onboarding">Onboarding</option>
              <option value="knowledge_sharing">Knowledge sharing</option>
              <option value="frontline_workforce">Frontline workforce communication</option>
            </select>
          </label>

          <button type="submit" class="primary-btn full-width-btn">
            Submit Demo Request
          </button>

          <p class="form-note">
            This is a demo form. No data is sent to a real CRM yet.
          </p>
        </form>
      </div>
    </section>
  `;
}

export function setupLeadForm(trackEvent, scoringTools) {
  const demoForm = document.getElementById("demo-request-form");

  if (!demoForm) {
    return;
  }

  demoForm.addEventListener("submit", function (event) {
    event.preventDefault();

    const fullName = document.getElementById("full-name").value.trim();
    const workEmail = document.getElementById("work-email").value.trim();
    const companyName = document.getElementById("company-name").value.trim();
    const companySize = document.getElementById("company-size").value;
    const painPoint = document.getElementById("pain-point").value;

    const leadEmailDomain = scoringTools.extractEmailDomain(workEmail);
    const intentScore = scoringTools.calculateIntentScore(
      "form_submitted",
      companySize,
      painPoint
    );
    const leadPriority = scoringTools.getLeadPriority(intentScore);
    const recommendedFollowUp = scoringTools.getRecommendedFollowUp(
      painPoint,
      leadPriority
    );

    trackEvent("form_submitted", {
      form_name: "book_demo_form",
      full_name: fullName,
      work_email: workEmail,
      lead_email_domain: leadEmailDomain,
      company_name: companyName,
      company_size: companySize,
      pain_point: painPoint,
      intent_score: intentScore,
      lead_priority: leadPriority,
      crm_status: "ready_for_review",
      lifecycle_stage: "marketing_qualified_lead",
      recommended_follow_up: recommendedFollowUp,
      project: "workhub_ai",
      source: "lead_capture_demo"
    });

    demoForm.reset();

    const eventLog = document.getElementById("event-log");
    if (eventLog) {
      eventLog.scrollIntoView({ behavior: "smooth", block: "center" });
    }
  });
}