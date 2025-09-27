import { focusAreas } from "@/lib/content";

export function About() {
  return (
    <section className="section" id="about">
      <div className="container section-grid">
        <div>
          <h2>About Arik</h2>
          <p>
            I am a Computer Science graduate (Universitas Pendidikan Indonesia, cum laude) who believes that data
            experiences should feel as crafted as digital products. Through the Bangkit Academy Cloud Computing track and
            hands-on industry collaborations, I learned to engineer reliable pipelines, automate insight delivery, and
            translate complex findings into strategic narratives.
          </p>
          <p>
            Today I help teams uncover the signals that matter: from forecasting operational loads to diagnosing
            behavioural churn. I am comfortable switching between SQL, Python, and GCP services, and I keep the human
            context visible at every step.
          </p>
          <ul className="focus-list">
            {focusAreas.map((item) => (
              <li key={item.title}>
                <strong>{item.title}:</strong> {item.description}
              </li>
            ))}
          </ul>
        </div>
        <div className="about-cards">
          <article className="info-card">
            <h3>How I work</h3>
            <p>Hybrid discovery sprints followed by focused build cycles, with demo checkpoints every week.</p>
            <ul>
              <li>Rapid notebooks for hypothesis validation</li>
              <li>Versioned metrics catalogues and data contracts</li>
              <li>Always-on observability dashboards</li>
            </ul>
          </article>
          <article className="info-card">
            <h3>Impact themes</h3>
            <p>Analytics solutions for sustainable cities, education access, and customer retention initiatives.</p>
            <ul>
              <li>Energy transition data quality (ESDM)</li>
              <li>Community waste management digitisation</li>
              <li>Predictive services for health and mobility</li>
            </ul>
          </article>
        </div>
      </div>
    </section>
  );
}
