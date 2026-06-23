(function(){const t=document.createElement("link").relList;if(t&&t.supports&&t.supports("modulepreload"))return;for(const a of document.querySelectorAll('link[rel="modulepreload"]'))o(a);new MutationObserver(a=>{for(const i of a)if(i.type==="childList")for(const c of i.addedNodes)c.tagName==="LINK"&&c.rel==="modulepreload"&&o(c)}).observe(document,{childList:!0,subtree:!0});function n(a){const i={};return a.integrity&&(i.integrity=a.integrity),a.referrerPolicy&&(i.referrerPolicy=a.referrerPolicy),a.crossOrigin==="use-credentials"?i.credentials="include":a.crossOrigin==="anonymous"?i.credentials="omit":i.credentials="same-origin",i}function o(a){if(a.ep)return;a.ep=!0;const i=n(a);fetch(a.href,i)}})();function b(){return`
    <header class="site-header">
      <div class="container nav-wrapper">
        <div class="logo">Jen Kim</div>
        <nav>
          <a href="#projects">Projects</a>
          <a href="#tracking-demo">Live Demo</a>
          <a href="#demo-form-section">Lead Form</a>
          <a href="#about">About</a>
          <a href="#contact">Contact</a>
        </nav>
      </div>
    </header>
  `}function _(){return`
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
  `}function v(){return`
    <section id="about" class="section">
      <div class="container two-column">
        <div>
          <p class="eyebrow">Why this portfolio</p>
          <h2>From click to CRM</h2>
        </div>
        <div>
          <p>
            My focus is not only on collecting leads, but on making marketing signals usable:
            tracking intent, cleaning data, enriching records, and automating the handoff between
            marketing and revenue teams.
          </p>
          <p>
            This portfolio was created for marketing operations, martech and AI workflow roles
            where hands-on execution, data quality and clear communication matter.
          </p>
        </div>
      </div>
    </section>
  `}const w=[{number:"01",title:"WorkHub AI Tracking Demo",description:"A demo B2B SaaS landing page designed to show CTA tracking, form tracking and event naming logic for GA4, Mixpanel and Google Tag Manager.",tags:["GTM","GA4","Mixpanel","Event tracking"]},{number:"02",title:"Attribution & Intent Scoring",description:"A structured model for turning marketing engagement signals into intent levels, campaign attribution fields and CRM-ready lead insights.",tags:["UTM","Attribution","Intent score","Funnel logic"]},{number:"03",title:"CRM-Ready Lead Workflow",description:"A data cleaning workflow using API-sourced company data, SQL logic, deduplication, field validation and CRM-ready exports.",tags:["SQL","Lead data","Deduplication","Data quality"]},{number:"04",title:"AI Marketing Ops Automation",description:"A prototype workflow connecting form submissions, lead scoring, AI-generated lead summaries and sales-ready notifications.",tags:["n8n","AI workflow","Lead scoring","Automation"]}];function y(){return`
    <section id="projects" class="section section-light">
      <div class="container">
        <p class="eyebrow">Selected projects</p>
        <h2>Marketing operations projects</h2>
        <div class="project-grid">
          ${w.map(t=>{const n=t.tags.map(o=>`<span>${o}</span>`).join("");return`
        <article class="project-card">
          <span class="project-number">${t.number}</span>
          <h3>${t.title}</h3>
          <p>${t.description}</p>
          <div class="tag-list">${n}</div>
        </article>
      `}).join("")}
        </div>
      </div>
    </section>
  `}function k(){return`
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
  `}function I(){return`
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
  `}function A(e,t){const n=document.getElementById("demo-request-form");n&&n.addEventListener("submit",function(o){o.preventDefault(),document.getElementById("full-name").value.trim();const a=document.getElementById("work-email").value.trim(),i=document.getElementById("company-name").value.trim(),c=document.getElementById("company-size").value,s=document.getElementById("pain-point").value,f=t.extractEmailDomain(a),d=t.calculateIntentScore("form_submitted",c,s),u=t.getLeadPriority(d),h=t.getRecommendedFollowUp(s,u);e("form_submitted",{form_name:"book_demo_form",lead_email_domain:f,company_name:i,company_size:c,pain_point:s,intent_score:d,lead_priority:u,crm_status:"ready_for_review",lifecycle_stage:"marketing_qualified_lead",recommended_follow_up:h,contains_personal_data:!1,project:"workhub_ai",source:"lead_capture_demo"}),n.reset();const m=document.getElementById("event-log");m&&m.scrollIntoView({behavior:"smooth",block:"center"})})}function M(){return`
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
  `}function S(){return`
    <section id="contact" class="section contact-section">
      <div class="container">
        <p class="eyebrow">Contact</p>
        <h2>Let’s connect</h2>
        <p>
          I am interested in marketing operations, growth operations, AI-powered workflows
          and practical automation for international teams.
        </p>
        <button class="primary-btn" data-track="true" data-event="contact_clicked" data-label="contact_bottom">
          Contact Jen
        </button>
      </div>
    </section>
  `}function L(){return`
    <footer class="site-footer">
      <div class="container">
        <p>© 2026 Jen Kim · AI-Powered Marketing Operations Portfolio</p>
      </div>
    </footer>
  `}const r={appEnv:"development",enableDebug:!0,gtmId:"GTM-53473XN7",ga4MeasurementId:"",mixpanelToken:"",attributionStorageKey:"lumapps_portfolio_attribution"};function p(){const e=new URLSearchParams(window.location.search);return{utm_source:e.get("utm_source")||"direct",utm_medium:e.get("utm_medium")||"none",utm_campaign:e.get("utm_campaign")||"none",utm_content:e.get("utm_content")||"none"}}function E(e){return e.utm_source!=="direct"||e.utm_campaign!=="none"}function C(){const e=p(),t=g(),n={first_touch_source:t.first_touch_source,first_touch_medium:t.first_touch_medium,first_touch_campaign:t.first_touch_campaign,last_touch_source:e.utm_source,last_touch_medium:e.utm_medium,last_touch_campaign:e.utm_campaign};return!t.first_touch_source&&E(e)&&(n.first_touch_source=e.utm_source,n.first_touch_medium=e.utm_medium,n.first_touch_campaign=e.utm_campaign),localStorage.setItem(r.attributionStorageKey,JSON.stringify(n)),n}function g(){const e={first_touch_source:"",first_touch_medium:"",first_touch_campaign:"",last_touch_source:"direct",last_touch_medium:"none",last_touch_campaign:"none"};try{const t=localStorage.getItem(r.attributionStorageKey);return t?{...e,...JSON.parse(t)}:e}catch{return e}}function T(){return{...p(),...g()}}function x(e){const t=["demo_requested","contact_clicked","form_submitted"],n=["guide_downloaded","webinar_registered","newsletter_subscribed"];return t.includes(e)?"high":n.includes(e)?"medium":"low"}function B(e,t,n){let o=0;return e==="demo_requested"&&(o+=40),e==="form_submitted"&&(o+=50),t==="201-500"&&(o+=15),t==="501-1000"&&(o+=20),t==="1000+"&&(o+=25),n==="frontline_workforce"&&(o+=25),n==="internal_communication"&&(o+=20),n==="employee_engagement"&&(o+=15),o}function D(e){return e>=80?"high_priority":e>=50?"medium_priority":"low_priority"}function j(e,t){return t==="high_priority"?"Route to sales and suggest a demo follow-up within 24 hours.":e==="frontline_workforce"?"Send a frontline workforce communication case study.":e==="internal_communication"?"Send an internal communication and employee hub guide.":e==="onboarding"?"Invite the lead to an onboarding workflow webinar.":"Add the lead to a nurture sequence with relevant educational content."}function q(e){return!e||!e.includes("@")?"unknown":e.split("@")[1].toLowerCase()}function $(){window.dataLayer=window.dataLayer||[],C(),O(r.gtmId),console.log("Analytics initialized",{appEnv:r.appEnv,hasGtmId:!!r.gtmId,hasGa4MeasurementId:!!r.ga4MeasurementId,hasMixpanelToken:!!r.mixpanelToken})}function O(e){if(document.querySelector(`[data-gtm-id="${e}"]`))return;window.dataLayer.push({"gtm.start":new Date().getTime(),event:"gtm.js"});const t=document.createElement("script");t.async=!0,t.src=`https://www.googletagmanager.com/gtm.js?id=${e}`,t.dataset.gtmId=e,document.head.appendChild(t)}function l(e,t={}){const n={event_name:e,event_id:R(),timestamp:new Date().toISOString(),page_url:window.location.href,page_title:document.title,intent_level:x(e),...T(),...t};return window.dataLayer=window.dataLayer||[],window.dataLayer.push({event:e,...n}),P(n),console.log("Tracked marketing event:",n),n}function P(e){const t=document.getElementById("event-log");t&&(t.textContent=JSON.stringify(e,null,2))}function R(){return window.crypto&&window.crypto.randomUUID?window.crypto.randomUUID():`evt_${Date.now()}_${Math.random().toString(16).slice(2)}`}function F(){const e=document.getElementById("app");if(!e){console.error("App root element not found.");return}e.innerHTML=`
    ${b()}
    <main>
      ${_()}
      ${v()}
      ${y()}
      ${k()}
      ${I()}
      ${M()}
      ${S()}
    </main>
    ${L()}
  `}function G(){const e=document.querySelectorAll("[data-track='true']");console.log("Tracking buttons found:",e.length),e.forEach(t=>{t.addEventListener("click",()=>{const n=t.dataset.event||"cta_clicked",o=t.dataset.label||"unknown_cta";l(n,{cta_label:o,project:"workhub_ai",source:"portfolio_demo"}),U(o)})})}function U(e){const n={view_projects:"projects",book_demo:"demo-form-section",contact_top:"contact",contact_bottom:"contact"}[e];if(!n)return;const o=document.getElementById(n);o&&o.scrollIntoView({behavior:"smooth"})}F();$();G();A(l,{calculateIntentScore:B,extractEmailDomain:q,getLeadPriority:D,getRecommendedFollowUp:j});l("page_viewed",{project:"portfolio",source:"site_load"});
