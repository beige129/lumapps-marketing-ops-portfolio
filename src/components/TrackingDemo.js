export function TrackingDemo() {
  return `
    <section id="tracking-demo" class="section">
      <div class="container">
        <p class="eyebrow">Live tracking demo</p>
        <h2>WorkHub AI demo landing page</h2>
        <p class="section-intro">
          WorkHub AI is a fictional B2B SaaS product for hybrid and frontline teams.
          The buttons below simulate marketing engagement events that can be sent to
          GTM, GA4, Mixpanel or a CRM workflow.
        </p>

        <div class="demo-card">
          <div>
            <h3>WorkHub AI</h3>
            <p>
              An AI-powered employee hub for internal communication, onboarding,
              knowledge sharing and frontline workforce engagement.
            </p>
          </div>

          <div class="cta-grid">
            <button class="primary-btn" data-track="true" data-event="guide_downloaded" data-label="download_guide">
              Download AI Employee Hub Guide
            </button>

            <button class="primary-btn" data-track="true" data-event="demo_requested" data-label="book_demo">
              Book a Demo
            </button>

            <button class="secondary-btn" data-track="true" data-event="webinar_registered" data-label="watch_webinar">
              Watch Webinar
            </button>

            <button class="secondary-btn" data-track="true" data-event="newsletter_subscribed" data-label="subscribe_newsletter">
              Subscribe Newsletter
            </button>
          </div>
        </div>

        <div class="event-panel">
          <h3>Event log</h3>
          <p>
            Click a CTA or submit the demo form. The event payload will appear here and in the browser console.
            Later, this logic can be connected to GTM, GA4, Mixpanel, HubSpot, Salesforce or n8n.
          </p>
          <pre id="event-log">No event tracked yet.</pre>
        </div>
      </div>
    </section>
  `;
}