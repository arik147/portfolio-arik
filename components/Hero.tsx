import { heroStats } from "@/lib/content";

export function Hero() {
  return (
    <section className="hero" id="hero">
      <div className="container hero-inner">
        <div className="hero-copy">
          <p className="eyebrow">Data Analyst | Data Scientist | AI Practitioner</p>
          <h1>Turning questions into measurable intelligence</h1>
          <p className="hero-lead">
            I build analytics workflows, predictive models, and storytelling dashboards that guide leaders from
            curiosity to confident decisions. My toolkit blends statistical rigor, modern data engineering, and
            human-centered communication.
          </p>
          <div className="hero-actions">
            <a className="btn btn-primary" href="assets/documents/Arik-Rizki-Akbar-CV.pdf" target="_blank" rel="noopener">
              Download CV
            </a>
            <a className="btn btn-ghost" href="mailto:arikrizkiakbar@gmail.com">
              Start a project
            </a>
          </div>
          <ul className="hero-stats" aria-label="Impact metrics">
            {heroStats.map((stat) => (
              <li key={stat.label}>
                <span className="stat">{stat.value}</span>
                <span className="label">{stat.label}</span>
              </li>
            ))}
          </ul>
        </div>
        <aside className="hero-highlight">
          <div className="card">
            <h2>Recent focus</h2>
            <p>
              Building decision intelligence for sustainability, public sector, and customer experience teams through
              rapid experimentation, robust data modeling, and actionable narratives.
            </p>
            <dl>
              <div>
                <dt>Latest delivery</dt>
                <dd>Operational analytics for a digital waste bank, unifying Sheets, Apps Script, and Looker Studio.</dd>
              </div>
              <div>
                <dt>Active research</dt>
                <dd>Responsible AI workflows for small teams: feature stores, evaluation assets, and oversight dashboards.</dd>
              </div>
              <div>
                <dt>Collaboration modes</dt>
                <dd>Embedded analyst, sprint facilitator, and technical storyteller for stakeholder workshops.</dd>
              </div>
            </dl>
          </div>
        </aside>
      </div>
    </section>
  );
}
