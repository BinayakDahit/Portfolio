import { Link } from 'react-router-dom'
import { profile } from '../data/profile'

interface FooterLink {
  label: string
  href: string
}

interface FooterGroupProps {
  title: string
  links: FooterLink[]
}

const footerGroups: FooterGroupProps[] = [
  {
    title: 'Explore',
    links: [
      { label: 'Home', href: '/' },
      { label: 'About', href: '/about' },
      { label: 'Projects', href: '/projects' },
      { label: 'Graphics', href: '/graphics' },
    ],
  },
  {
    title: 'Background',
    links: [
      { label: 'Education', href: '/#education' },
      { label: 'Skills', href: '/#skills' },
    ],
  },
  {
    title: 'Connect',
    links: [
      { label: 'GitHub', href: `https://github.com/${profile.githubUsername}` },
      { label: 'Email', href: `mailto:${profile.email}` },
    ],
  },
  {
    title: 'Opportunities',
    links: [
      { label: 'Internship', href: '/#contact' },
      { label: 'Job', href: '/#contact' },
      { label: 'Freelance', href: '/#contact' },
    ],
  },
]

function FooterGroup({ title, links }: FooterGroupProps) {
  return (
    <section>
      <h2 className="font-semibold text-foreground">{title}</h2>
      <ul className="mt-4 space-y-3">
        {links.map((link) => {
          const isExternal = link.href.startsWith('https://')
          const isEmail = link.href.startsWith('mailto:')

          return (
            <li key={`${title}-${link.label}`}>
              {isExternal || isEmail ? (
                <a
                  href={link.href}
                  target={isExternal ? '_blank' : undefined}
                  rel={isExternal ? 'noreferrer' : undefined}
                  className="text-muted transition-colors hover:text-accent focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-accent"
                >
                  {link.label}
                </a>
              ) : (
                <Link
                  to={link.href}
                  className="text-muted transition-colors hover:text-accent focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-accent"
                >
                  {link.label}
                </Link>
              )}
            </li>
          )
        })}
      </ul>
    </section>
  )
}

function SiteFooter() {
  return (
    <footer className="border-t border-line bg-footer">
      <div className="mx-auto max-w-6xl px-6 py-12 sm:py-14">
        <div className="flex flex-wrap items-center gap-4">
          <p className="font-semibold text-foreground">Find me elsewhere</p>
          <a
            href={`https://github.com/${profile.githubUsername}`}
            target="_blank"
            rel="noreferrer"
            aria-label="Visit my GitHub profile (opens in a new tab)"
            className="grid size-12 place-items-center rounded-full border border-line text-muted transition hover:border-accent hover:text-accent focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-accent"
          >
            <svg
              aria-hidden="true"
              viewBox="0 0 24 24"
              fill="currentColor"
              className="size-5"
            >
              <path d="M12 .9a11.1 11.1 0 0 0-3.51 21.63c.56.1.76-.24.76-.54v-2.1c-3.1.68-3.76-1.31-3.76-1.31-.51-1.3-1.24-1.65-1.24-1.65-1.02-.7.08-.69.08-.69 1.13.08 1.72 1.16 1.72 1.16 1 1.71 2.62 1.22 3.26.93.1-.73.39-1.22.71-1.5-2.48-.28-5.09-1.24-5.09-5.52 0-1.22.44-2.21 1.16-2.99-.12-.29-.5-1.42.11-2.95 0 0 .95-.3 3.05 1.14a10.6 10.6 0 0 1 5.55 0c2.11-1.44 3.05-1.14 3.05-1.14.61 1.53.23 2.66.11 2.95.72.78 1.16 1.77 1.16 2.99 0 4.29-2.62 5.23-5.11 5.51.4.35.76 1.02.76 2.06v3.11c0 .3.2.65.77.54A11.1 11.1 0 0 0 12 .9Z" />
            </svg>
          </a>
          <a
            href={`mailto:${profile.email}`}
            aria-label={`Email ${profile.name}`}
            className="grid size-12 place-items-center rounded-full border border-line text-muted transition hover:border-accent hover:text-accent focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-accent"
          >
            <svg
              aria-hidden="true"
              viewBox="0 0 24 24"
              fill="none"
              stroke="currentColor"
              strokeWidth="1.8"
              className="size-5"
            >
              <rect x="3" y="5" width="18" height="14" rx="2" />
              <path d="m4 7 8 6 8-6" />
            </svg>
          </a>
        </div>

        <div className="mt-14 grid grid-cols-2 gap-8 sm:grid-cols-4">
          {footerGroups.map((group) => (
            <FooterGroup key={group.title} {...group} />
          ))}
        </div>

        <div className="mt-14 border-t border-line pt-7">
          <div className="flex flex-col gap-4 text-sm sm:flex-row sm:flex-wrap sm:items-center sm:justify-between">
            <p className="font-semibold text-foreground">{profile.name}</p>
            <div className="flex flex-wrap gap-x-6 gap-y-2 text-muted">
              <a
                href={`mailto:${profile.email}`}
                className="transition-colors hover:text-accent focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-accent"
              >
                {profile.email}
              </a>
              <span>{profile.location}</span>
              <span>© {new Date().getFullYear()}</span>
            </div>
          </div>
          <p className="mt-8 max-w-3xl text-sm leading-6 text-muted">
            Open to internship, job, and freelance opportunities. Currently
            looking for an internship where I can learn from an experienced
            team and contribute to real projects.
          </p>
        </div>
      </div>
    </footer>
  )
}

export default SiteFooter
