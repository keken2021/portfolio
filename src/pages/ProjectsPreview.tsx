import { Link } from "react-router-dom";
import { ArrowRight } from "lucide-react";
import { projects } from "../data/projects";

const PREVIEW_COUNT = 2;

export function ProjectsPreview() {
  const previewProjects = projects.slice(0, PREVIEW_COUNT);

  return (
    <section className="selected-works-section">
      <div className="selected-works-container">
        <div className="selected-works-header">
          <div className="selected-works-title-group">
            <h2 className="selected-works-title">Selected Works</h2>
            <p className="selected-works-subtitle">
              Enterprise-grade solutions built for impact, scalability, and seamless user experiences.
            </p>
          </div>

          <Link to="/projects" className="projects-preview-link">
            View all projects
            <ArrowRight size={16} />
          </Link>
        </div>

        <div className="selected-works-grid">
          {previewProjects.map((project) => {
            const CardWrapper = project.link ? "a" : "div";
            const linkProps = project.link
              ? {
                  href: project.link,
                  target: "_blank" as const,
                  rel: "noopener noreferrer",
                }
              : {};

            return (
              <CardWrapper
                key={project.title}
                className="project-card"
                {...linkProps}
              >
                <div className="project-image-wrapper">
                  <img src={project.image} alt={project.title} className="project-image" />
                  <div className="project-image-gradient" />
                </div>

                <div className="project-info">
                  <h3 className="project-title">{project.title}</h3>
                  <p className="project-description">{project.description}</p>
                  <div className="project-stack">
                    {project.stack.map((tech, i) => (
                      <span key={tech} className="project-stack-item">
                        {i > 0 && <span className="project-stack-dot">•</span>}
                        {tech}
                      </span>
                    ))}
                  </div>
                </div>
              </CardWrapper>
            );
          })}
        </div>
      </div>
    </section>
  );
}
