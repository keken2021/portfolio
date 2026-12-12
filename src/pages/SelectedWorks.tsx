import { projects } from "../data/projects";
import { ProjectCard } from "./ProjectCard";

export function SelectedWorks() {
  return (
    <section className="section section--page selected-works-section" aria-labelledby="works-title">
      <div className="container">
        <div className="section-head">
          <h1 id="works-title" className="section-title section-title--page">Selected Works</h1>
          <p className="section-sub">
            Enterprise-grade solutions built for impact, scalability, and seamless user experiences.
          </p>
        </div>

        <div className="selected-works-grid">
          {projects.map((project) => (
            <ProjectCard key={project.title} project={project} />
          ))}
        </div>
      </div>
    </section>
  );
}
