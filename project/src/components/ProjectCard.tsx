
import { ArrowUpRight, Github } from 'lucide-react';
import type { Project } from '@/data/portfolio';

type ProjectCardProps = { project: Project };

export function ProjectCard({ project }: ProjectCardProps) {
  return (
    <article className="project-card" data-reveal>
      <div className="project-card__meta">
        <span>{project.number}</span>
        <span>{project.category}</span>
      </div>

      <div className="project-card__main">
        <div className="project-card__title-block">
          <h3>{project.title}</h3>
          <p className="project-card__subtitle">
            {project.subtitle}
          </p>
        </div>
        <span className="project-card__year">{project.year}</span>
      </div>

      <div className="project-card__bottom">
        <div className="tag-list">
          {project.technologies.map((technology) => (
            <span key={technology}>{technology}</span>
          ))}
        </div>
      </div>

      <p className="project-card__description">
        {project.description}
      </p>

      {/* Project links - separate from preview image */}
      <div className="project-card__actions">
        {project.demo && (
          <a
            href={project.demo}
            target="_blank"
            rel="noopener noreferrer"
            className="project-card__action"
          >
            LIVE DEMO <ArrowUpRight size={14} />
          </a>
        )}

        {project.github && (
          <a
            href={project.github}
            target="_blank"
            rel="noopener noreferrer"
            className="project-card__action"
          >
            <Github size={14} /> GITHUB SOURCE
          </a>
        )}
      </div>

      {/* Static project image */}
      <div className="project-card__preview" aria-hidden="true">
        <img src={project.image} alt="" />
      </div>
    </article>
  );
}
