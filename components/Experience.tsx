import { experienceTimeline } from "@/lib/content";

export function Experience() {
  return (
    <section className="section" id="experience">
      <div className="container">
        <div className="section-heading">
          <div>
            <h2>Experience timeline</h2>
            <p>Blending public sector, community impact, and product analytics workstreams.</p>
          </div>
        </div>
        <div className="timeline">
          {experienceTimeline.map((entry) => (
            <article key={entry.period}>
              <span className="timeline-date">{entry.period}</span>
              <div className="timeline-body">
                <h3>
                  {entry.role}, {entry.organisation}
                </h3>
                <p>{entry.description}</p>
                <ul>
                  {entry.achievements.map((item) => (
                    <li key={item}>{item}</li>
                  ))}
                </ul>
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
