import PageHeading from '../components/PageHeading'
import SkillGroups from '../components/SkillGroups'
import { skillGroups } from '../data/skills'

function SkillsPage() {
  return (
    <section className="mx-auto max-w-6xl px-6 py-20">
      <PageHeading
        eyebrow="Skills & Tools"
        title="The technologies I’m learning and using"
        description="I have a foundation in HTML and CSS and am learning JavaScript, TypeScript, and React through hands-on projects."
      />
      <SkillGroups groups={skillGroups} />
    </section>
  )
}

export default SkillsPage
