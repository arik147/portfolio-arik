import { supportingProjects, topProjects } from "@/lib/content";

export function Projects() {
  return (
    <section className="section section-alt" id="projects">
      <div className="container">
        <div className="section-heading">
          <div>
            <h2>Featured case studies</h2>
            <p>Selected projects that demonstrate my approach to analytics strategy, experimentation, and measurable outcomes.</p>
          </div>
          <a className="link-arrow" href="https://github.com/arik147" target="_blank" rel="noopener">
            Browse full project catalog
          </a>
        </div>
        <div className="project-grid">
          {topProjects.map((project) => (
            <article className="project-card" key={project.id}>
              <header>
                <span className="project-tag">{project.tag}</span>
                <h3>{project.title}</h3>
                <p className="project-subtitle">{project.summary}</p>
              </header>
              <ul>
                {project.bullets.map((bullet) => (
                  <li key={bullet}>{bullet}</li>
                ))}
              </ul>
              <div className="project-links">
                {project.links.map((link) => (
                  <a key={link.href} href={link.href} target="_blank" rel="noopener">
                    {link.label}
                  </a>
                ))}
              </div>
            </article>
          ))}
        </div>

        <div className="project-grid secondary">
          {supportingProjects.map((project) => (
            <article className="project-card project-card--compact" key={project.title}>
              <h3>{project.title}</h3>
              <p>{project.description}</p>
              <a href={project.link.href} target="_blank" rel="noopener">
                {project.link.label}
              </a>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
