import { Link } from 'react-router-dom'
import profilePhoto from '../assets/profile-photo.png'
import ProjectCard from '../components/ProjectCard'
import { education } from '../data/education'
import { profile } from '../data/profile'
import { projects } from '../data/projects'
import { skills } from '../data/skills'

function HomePage() {
  return (
    <>
      <section className="mx-auto flex min-h-[calc(100svh-148px)] max-w-5xl scroll-mt-24 flex-col items-center justify-center px-6 py-20 text-center sm:py-24">
        <img
          src={profilePhoto}
          alt={`Profile photo of ${profile.name}`}
          className="size-32 rounded-full border-4 border-surface object-cover object-[center_30%] shadow-lg"
        />
        <p className="mt-8 text-sm font-semibold text-muted">{profile.title}</p>
        <h1 className="mt-4 text-5xl font-semibold tracking-tight text-foreground sm:text-7xl">
          {profile.name}
        </h1>
        <p className="mt-2 text-sm font-medium text-muted">{profile.location}</p>
        <p className="mt-7 max-w-3xl text-lg leading-8 text-muted sm:text-xl">
          {profile.about}
        </p>

        <div className="mt-10 flex flex-wrap justify-center gap-3">
          <a
            href="#contact"
            className="rounded-full bg-accent px-7 py-3 text-sm font-semibold text-accent-contrast transition hover:bg-accent-hover focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-accent"
          >
            Get in touch
          </a>
          <Link
            to="/projects"
            className="rounded-full border border-line px-7 py-3 text-sm font-semibold text-foreground transition hover:border-accent hover:text-accent focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-accent"
          >
            View projects
          </Link>
        </div>

        <a
          href={`https://github.com/${profile.githubUsername}`}
          target="_blank"
          rel="noreferrer"
          className="mt-7 rounded-sm text-sm font-semibold text-accent transition hover:text-accent-hover focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-accent"
        >
          See the code on GitHub
          <span aria-hidden="true" className="ml-2">
            →
          </span>
          <span className="sr-only"> (opens in a new tab)</span>
        </a>
      </section>

      <section
        id="projects"
        className="scroll-mt-24 border-t border-line py-20"
      >
        <div className="mx-auto max-w-6xl px-6">
          <div className="mb-10 flex flex-wrap items-end justify-between gap-4">
            <div>
              <p className="text-sm font-semibold uppercase tracking-wide text-accent">
                Projects
              </p>
              <h2 className="mt-3 text-3xl font-semibold tracking-tight text-foreground sm:text-4xl">
                A project I’ve worked on.
              </h2>
            </div>
            <Link
              to="/projects"
              className="rounded-sm text-sm font-semibold text-accent transition hover:text-accent-hover focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-accent"
            >
              See all projects <span aria-hidden="true">→</span>
            </Link>
          </div>
          <div className="grid gap-5 sm:grid-cols-2">
            {projects.map((project) => (
              <ProjectCard key={project.id} project={project} />
            ))}
          </div>
        </div>
      </section>

      <section
        id="skills"
        className="scroll-mt-24 border-t border-line py-20"
      >
        <div className="mx-auto max-w-6xl px-6">
          <p className="text-sm font-semibold uppercase tracking-wide text-accent">
            Skills and tools
          </p>
          <h2 className="mt-3 text-3xl font-semibold tracking-tight text-foreground sm:text-4xl">
            What I’m learning and using.
          </h2>
          <ul className="mt-8 flex flex-wrap gap-3">
            {skills.map((skill) => (
              <li
                key={skill.name}
                className="rounded-full border border-line bg-surface px-5 py-3 font-medium text-foreground transition hover:border-accent hover:text-accent"
              >
                {skill.name}
              </li>
            ))}
          </ul>
        </div>
      </section>

      <section
        id="education"
        className="scroll-mt-24 border-t border-line py-20"
      >
        <div className="mx-auto max-w-6xl px-6">
          <p className="text-sm font-semibold uppercase tracking-wide text-accent">
            Education
          </p>
          <h2 className="mt-3 text-3xl font-semibold tracking-tight text-foreground sm:text-4xl">
            Where it started.
          </h2>
          <ol className="mt-8 space-y-5">
            {education.map((item) => (
              <li
                key={`${item.degree}-${item.year}`}
                className="rounded-2xl border border-line bg-surface p-7"
              >
                <p className="text-sm font-semibold text-accent">{item.year}</p>
                <h3 className="mt-2 text-xl font-semibold text-foreground">
                  {item.degree}
                </h3>
                <p className="mt-2 leading-7 text-muted">
                  {item.institution}
                </p>
              </li>
            ))}
          </ol>
        </div>
      </section>

      <section
        id="contact"
        className="scroll-mt-24 border-t border-line py-20"
      >
        <div className="mx-auto max-w-6xl px-6">
          <p className="text-sm font-semibold uppercase tracking-wide text-accent">
            Contact
          </p>
          <h2 className="mt-3 text-3xl font-semibold tracking-tight text-foreground sm:text-4xl">
            Let’s connect.
          </h2>
          <p className="mt-5 max-w-2xl text-lg leading-8 text-muted">
            I’m looking for an internship where I can learn from an experienced
            team and contribute to real projects.
          </p>
          <div className="mt-8 flex flex-wrap gap-4">
            <a
              href={`mailto:${profile.email}`}
              className="rounded-full bg-accent px-6 py-3 text-sm font-semibold text-accent-contrast transition hover:bg-accent-hover focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-accent"
            >
              Email me
            </a>
            <a
              href={`https://github.com/${profile.githubUsername}`}
              target="_blank"
              rel="noreferrer"
              className="rounded-full border border-line px-6 py-3 text-sm font-semibold text-foreground transition hover:border-accent hover:text-accent focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-accent"
            >
              GitHub
              <span className="sr-only"> profile (opens in a new tab)</span>
            </a>
          </div>
        </div>
      </section>
    </>
  )
}

export default HomePage
