export function Hero() {
  return `
    <section class="hero">
      <div class="container hero-grid">
        <div>
          <p class="eyebrow">Marketing Ops · Tracking · Data Quality · AI Automation</p>
          <h1>AI-Powered Marketing Operations Portfolio</h1>
          <p class="hero-text">
            Tracking, attribution, data quality and AI automation for B2B growth teams.
          </p>
          <p class="hero-subtext">
            I combine business development, customer operations and hands-on automation experience
            to help marketing teams work with cleaner data, clearer reporting and smarter workflows.
          </p>

          <div class="hero-actions">
            <button class="primary-btn" data-track="true" data-event="portfolio_cta_clicked" data-label="view_projects">
              View Projects
            </button>
            <button class="secondary-btn" data-track="true" data-event="contact_clicked" data-label="contact_top">
              Contact Me
            </button>
          </div>
        </div>

        <div class="hero-card">
          <h2>Portfolio Focus</h2>
          <ul>
            <li>GTM-style event tracking</li>
            <li>GA4 / Mixpanel event logic</li>
            <li>UTM and attribution fields</li>
            <li>CRM-ready lead data</li>
            <li>AI-powered marketing workflows</li>
          </ul>
        </div>
      </div>
    </section>
  `;
}