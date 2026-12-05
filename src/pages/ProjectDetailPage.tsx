import { Link, useParams } from 'react-router-dom'
import PageHeading from '../components/PageHeading'
import { projects } from '../data/projects'

function ProjectDetailPage() {
  const { projectId } = useParams<{ projectId: string }>()
  const project = projects.find((item) => item.id === projectId)

  if (!project) {
    return (
      <section className="mx-auto max-w-6xl px-6 py-20">
        <PageHeading eyebrow="Project" title="Project not found" />
        <Link
          to="/projects"
          className="font-semibold text-accent hover:text-accent-hover focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-accent"
        >
          Back to projects
        </Link>
      </section>
    )
  }

  return (
    <section className="mx-auto max-w-6xl px-6 py-20">
      <PageHeading eyebrow="Project details" title={project.name} />
      <p className="max-w-2xl text-lg leading-8 text-muted">
        {project.description}
      </p>
      <ul className="mt-6 flex flex-wrap gap-2" aria-label="Technologies used">
        {project.technologies.map((technology) => (
          <li
            key={technology}
            className="rounded-full border border-line bg-surface px-4 py-2 text-sm font-medium text-muted"
          >
            {technology}
          </li>
        ))}
      </ul>
      <a
        href={project.repositoryUrl}
        target="_blank"
        rel="noreferrer"
        className="mt-8 inline-flex rounded-full bg-accent px-6 py-3 text-sm font-semibold text-accent-contrast transition hover:bg-accent-hover focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-accent"
      >
        View source code on GitHub
        <span className="sr-only"> (opens in a new tab)</span>
      </a>
      <Link
        to="/projects"
        className="mt-6 inline-flex rounded-sm font-semibold text-accent hover:text-accent-hover focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-accent"
      >
        Back to projects
      </Link>
    </section>
  )
}

export default ProjectDetailPage
