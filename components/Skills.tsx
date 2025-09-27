import { skillGroups } from "@/lib/content";

export function Skills() {
  return (
    <section className="section section-alt" id="skills">
      <div className="container">
        <div className="section-heading">
          <div>
            <h2>Toolbox</h2>
            <p>Technology and techniques I rely on to ship reliable data products.</p>
          </div>
        </div>
        <div className="skills-grid">
          {skillGroups.map((group) => (
            <article key={group.title}>
              <h3>{group.title}</h3>
              <ul>
                {group.items.map((item) => (
                  <li key={item}>{item}</li>
                ))}
              </ul>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
