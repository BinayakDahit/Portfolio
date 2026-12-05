import PageHeading from '../components/PageHeading'
import { profile } from '../data/profile'

function ContactPage() {
  return (
    <section className="mx-auto max-w-6xl px-6 py-20">
      <PageHeading
        eyebrow="Contact"
        title="Let’s connect"
        description="Reach out by email or find me on GitHub."
      />
      <div className="flex flex-wrap gap-4">
        <a
          href={`mailto:${profile.email}`}
          className="rounded-lg bg-accent px-5 py-3 text-sm font-semibold text-accent-contrast transition hover:bg-accent-hover focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-accent"
        >
          {profile.email}
        </a>
        <a
          href={`https://github.com/${profile.githubUsername}`}
          target="_blank"
          rel="noreferrer"
          className="rounded-lg border border-line bg-surface px-5 py-3 text-sm font-semibold text-foreground transition hover:border-accent hover:text-accent focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-accent"
        >
          GitHub
          <span className="sr-only"> profile (opens in a new tab)</span>
        </a>
      </div>
    </section>
  )
}

export default ContactPage
