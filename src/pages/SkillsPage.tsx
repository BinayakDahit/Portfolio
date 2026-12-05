import PageHeading from '../components/PageHeading'
import { skills } from '../data/skills'

function SkillsPage() {
  return (
    <section className="mx-auto max-w-6xl px-6 py-20">
      <PageHeading
        eyebrow="Skills"
        title="What I’m learning and using"
        description="Technologies and tools I have listed as skills."
      />
      <ul className="flex flex-wrap gap-3">
        {skills.map((skill) => (
          <li
            key={skill.name}
            className="rounded-full border border-line bg-surface px-5 py-3 font-medium text-foreground transition hover:border-accent hover:text-accent"
          >
            {skill.name}
          </li>
        ))}
      </ul>
    </section>
  )
}

export default SkillsPage
