import { Link } from 'react-router-dom'
import type { Project } from '../data/projects'

interface ProjectCardProps {
  project: Project
}

function ProjectCard({ project }: ProjectCardProps) {
  return (
    <article className="rounded-2xl border border-line bg-surface p-7 transition duration-200 hover:-translate-y-1 hover:border-accent hover:shadow-lg">
      <p className="text-sm font-medium text-accent">Project</p>
      <h3 className="mt-3 text-2xl font-semibold text-foreground">
        {project.name}
      </h3>
      <p className="mt-3 leading-7 text-muted">{project.description}</p>
      <ul className="mt-5 flex flex-wrap gap-2" aria-label="Technologies used">
        {project.technologies.map((technology) => (
          <li
            key={technology}
            className="rounded-full border border-line px-3 py-1 text-xs font-medium text-muted"
          >
            {technology}
          </li>
        ))}
      </ul>
      <Link
        to={`/projects/${project.id}`}
        className="mt-6 inline-flex rounded-sm text-sm font-semibold text-accent hover:text-accent-hover focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-accent"
      >
        View project details
        <span className="sr-only"> for {project.name}</span>
        <span aria-hidden="true" className="ml-1">
          →
        </span>
      </Link>
      <a
        href={project.repositoryUrl}
        target="_blank"
        rel="noreferrer"
        className="mt-3 inline-flex rounded-sm text-sm font-medium text-muted transition hover:text-accent focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-accent"
      >
        View source on GitHub
        <span className="sr-only"> (opens in a new tab)</span>
      </a>
    </article>
  )
}

export default ProjectCard
