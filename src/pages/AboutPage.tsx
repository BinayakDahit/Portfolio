import PageHeading from '../components/PageHeading'
import { profile } from '../data/profile'

function AboutPage() {
  return (
    <section className="mx-auto max-w-6xl px-6 py-20">
      <PageHeading eyebrow="About" title="A little about me" />
      <p className="max-w-3xl text-lg leading-8 text-muted">
        {profile.about}
      </p>
      <p className="mt-6 text-sm font-medium text-muted">
        Based in {profile.location}
      </p>
    </section>
  )
}

export default AboutPage
