import { ArrowUpRight } from "lucide-react";
import type { Project } from "../data/projects";

export function ProjectCard({ project }: { project: Project }) {
  const content = (
    <>
      <div className="project-image-wrapper">
        <img
          src={project.image}
          alt=""
          className="project-image"
          loading="lazy"
          decoding="async"
          width={1920}
          height={1080}
        />
      </div>

      <div className="project-info">
        <h3 className="project-title">
          <span>{project.title}</span>
          {project.link && (
            <ArrowUpRight className="project-title-icon" size={18} aria-hidden="true" />
          )}
        </h3>
        <p className="project-description">{project.description}</p>
        <ul className="project-stack" aria-label="Built with">
          {project.stack.map((tech) => (
            <li key={tech} className="project-stack-item">
              {tech}
            </li>
          ))}
        </ul>
      </div>
    </>
  );

  if (project.link) {
    return (
      <a
        className="project-card project-card--link"
        href={project.link}
        target="_blank"
        rel="noopener noreferrer"
      >
        {content}
      </a>
    );
  }

  return <article className="project-card">{content}</article>;
}
