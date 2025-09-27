import { certifications } from "@/lib/content";

export function Certifications() {
  return (
    <section className="section" id="certifications">
      <div className="container">
        <div className="section-heading">
          <div>
            <h2>Certifications & learning</h2>
            <p>Continuous learning keeps my practice sharp and relevant.</p>
          </div>
        </div>
        <div className="cert-grid">
          {certifications.map((cert) => (
            <article key={cert.title}>
              <h3>{cert.title}</h3>
              <p>{cert.description}</p>
              <a href={cert.href} target="_blank" rel="noopener">
                Verify credential
              </a>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
