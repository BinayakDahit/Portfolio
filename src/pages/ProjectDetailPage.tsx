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
      <Link
        to="/projects"
        className="mt-8 inline-flex rounded-sm font-semibold text-accent hover:text-accent-hover focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-accent"
      >
        Back to projects
      </Link>
    </section>
  )
}

export default ProjectDetailPage
