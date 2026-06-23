export function IntentModel() {
  return `
    <section class="section">
      <div class="container">
        <p class="eyebrow">Attribution logic</p>
        <h2>Example intent scoring model</h2>

        <div class="score-table">
          <div class="score-row score-header">
            <span>Signal</span>
            <span>Score</span>
            <span>Intent meaning</span>
          </div>
          <div class="score-row">
            <span>Visited pricing page</span>
            <span>+30</span>
            <span>Commercial research</span>
          </div>
          <div class="score-row">
            <span>Clicked demo CTA</span>
            <span>+40</span>
            <span>High buying intent</span>
          </div>
          <div class="score-row">
            <span>Downloaded guide</span>
            <span>+25</span>
            <span>Education-stage interest</span>
          </div>
          <div class="score-row">
            <span>Registered for webinar</span>
            <span>+20</span>
            <span>Engaged research</span>
          </div>
          <div class="score-row">
            <span>Submitted demo form</span>
            <span>+50</span>
            <span>Sales-ready lead</span>
          </div>
        </div>
      </div>
    </section>
  `;
}