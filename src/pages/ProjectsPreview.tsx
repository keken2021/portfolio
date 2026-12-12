import { Link } from "react-router-dom";
import { ArrowRight } from "lucide-react";
import { projects } from "../data/projects";
import { ProjectCard } from "./ProjectCard";

const PREVIEW_COUNT = 2;

export function ProjectsPreview() {
  const previewProjects = projects.slice(0, PREVIEW_COUNT);

  return (
    <section className="section selected-works-section" aria-labelledby="works-title">
      <div className="container">
        <div className="section-head section-head--split">
          <div className="section-head-text">
            <h2 id="works-title" className="section-title">Selected Works</h2>
            <p className="section-sub">
              Enterprise-grade solutions built for impact, scalability, and seamless user experiences.
            </p>
          </div>

          <Link to="/projects" className="text-link">
            View all projects
            <ArrowRight size={16} aria-hidden="true" />
          </Link>
        </div>

        <div className="selected-works-grid">
          {previewProjects.map((project) => (
            <ProjectCard key={project.title} project={project} />
          ))}
        </div>
      </div>
    </section>
  );
}
