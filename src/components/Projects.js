import { projects } from "../data/projects.js";

export function Projects() {
  const projectCards = projects
    .map((project) => {
      const tags = project.tags.map((tag) => `<span>${tag}</span>`).join("");

      return `
        <article class="project-card">
          <span class="project-number">${project.number}</span>
          <h3>${project.title}</h3>
          <p>${project.description}</p>
          <div class="tag-list">${tags}</div>
        </article>
      `;
    })
    .join("");

  return `
    <section id="projects" class="section section-light">
      <div class="container">
        <p class="eyebrow">Selected projects</p>
        <h2>Marketing operations projects</h2>
        <div class="project-grid">
          ${projectCards}
        </div>
      </div>
    </section>
  `;
}