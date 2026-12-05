import PageHeading from '../components/PageHeading'
import { education } from '../data/education'

function EducationPage() {
  return (
    <section className="mx-auto max-w-6xl px-6 py-20">
      <PageHeading eyebrow="Education" title="My education" />
      <ol className="space-y-5">
        {education.map((item) => (
          <li
            key={item.degree}
            className="rounded-2xl border border-line bg-surface p-7"
          >
            <p className="text-sm font-semibold text-accent">{item.status}</p>
            <h2 className="mt-2 text-xl font-semibold text-foreground">
              {item.degree}
            </h2>
            <p className="mt-2 leading-7 text-muted">{item.institution}</p>
            <p className="mt-1 text-sm text-muted">{item.affiliation}</p>
            <p className="mt-1 text-sm text-muted">{item.location}</p>
            <p className="mt-4 leading-7 text-muted">{item.description}</p>
          </li>
        ))}
      </ol>
    </section>
  )
}

export default EducationPage
