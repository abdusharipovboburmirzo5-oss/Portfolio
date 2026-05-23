import type { Project } from '@/data/projects';

interface ProjectCardProps {
  project: Project;
}

export default function ProjectCard({ project }: ProjectCardProps) {
  return (
    <article className="project-card">
      <div className="project-card-inner">
        <div>
          <span className="project-id">{project.id}</span>
          <h3>{project.title}</h3>
          <p className="project-role">{project.role}</p>
        </div>
        <p className="project-tools">{project.tools}</p>
        <a href={project.url} target="_blank" rel="noreferrer" className="button button-secondary">
          View Project
        </a>
      </div>
    </article>
  );
}
