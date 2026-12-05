import PageHeading from '../components/PageHeading'
import ProjectCard from '../components/ProjectCard'
import { projects } from '../data/projects'

function ProjectsPage() {
  return (
    <section className="mx-auto max-w-6xl px-6 py-20">
      <PageHeading
        eyebrow="Projects"
        title="Things I’ve worked on"
        description="A selection of my projects."
      />
      <div className="grid gap-5 sm:grid-cols-2">
        {projects.map((project) => (
          <ProjectCard key={project.id} project={project} />
        ))}
      </div>
    </section>
  )
}

export default ProjectsPage
