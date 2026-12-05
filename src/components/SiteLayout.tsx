import { useEffect, useState } from 'react'
import { Link, NavLink, Outlet, useLocation } from 'react-router-dom'
import PageMetadata from './PageMetadata'
import ScrollToHash from './ScrollToHash'
import SiteFooter from './SiteFooter'
import { profile } from '../data/profile'

type Theme = 'dark' | 'light'

const navigation = [
  { label: 'About', to: '/about' },
  { label: 'Projects', to: '/projects' },
  { label: 'Graphics', to: '/graphics' },
  { label: 'Skills', to: '/#skills', section: 'skills' },
  { label: 'Education', to: '/#education', section: 'education' },
  { label: 'Contact', to: '/#contact', section: 'contact' },
]

function getSavedTheme(): Theme {
  const savedTheme = window.localStorage.getItem('portfolio-theme')
  return savedTheme === 'light' ? 'light' : 'dark'
}

function SiteLayout() {
  const [menuOpen, setMenuOpen] = useState(false)
  const [theme, setTheme] = useState<Theme>(getSavedTheme)
  const { hash, pathname } = useLocation()
  const initials = profile.name
    .split(' ')
    .map((part) => part[0])
    .join('')
    .slice(0, 2)

  useEffect(() => {
    document.documentElement.dataset.theme = theme
    window.localStorage.setItem('portfolio-theme', theme)
  }, [theme])

  return (
    <div className="flex min-h-screen flex-col bg-page text-foreground transition-colors duration-200">
      <PageMetadata />
      <ScrollToHash />
      <a
        href="#main-content"
        className="sr-only z-50 rounded-md bg-surface p-3 text-accent focus:not-sr-only focus:absolute focus:left-4 focus:top-4"
      >
        Skip to content
      </a>

      <header className="relative z-10 border-b border-line bg-surface">
        <div className="mx-auto flex max-w-6xl items-center justify-between gap-5 px-6 py-4">
          <Link
            to="/"
            className="flex shrink-0 items-center gap-3 rounded-sm font-semibold tracking-tight text-foreground focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-accent"
            onClick={() => setMenuOpen(false)}
          >
            <span
              aria-hidden="true"
              className="grid size-9 place-items-center rounded-full bg-accent text-xs font-semibold text-accent-contrast"
            >
              {initials}
            </span>
            <span>{profile.name}</span>
          </Link>

          <button
            type="button"
            className="inline-flex items-center rounded-md border border-line px-3 py-2 text-sm font-medium text-foreground transition hover:border-accent hover:text-accent focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-accent md:hidden"
            aria-expanded={menuOpen}
            aria-controls="primary-navigation"
            onClick={() => setMenuOpen((isOpen) => !isOpen)}
          >
            {menuOpen ? 'Close menu' : 'Open menu'}
          </button>

          <nav
            id="primary-navigation"
            aria-label="Main navigation"
            className={`${menuOpen ? 'flex' : 'hidden'} absolute left-0 right-0 top-full flex-col gap-2 border-b border-line bg-surface px-6 py-5 md:static md:flex md:flex-row md:items-center md:gap-5 md:border-0 md:bg-transparent md:p-0`}
          >
            {navigation.map((item) => (
              item.section ? (
                <Link
                  key={item.to}
                  to={item.to}
                  onClick={() => setMenuOpen(false)}
                  className={`rounded-md px-2 py-2 text-sm font-medium transition-colors hover:text-accent focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-accent md:px-0 ${
                    pathname === '/' && hash === `#${item.section}`
                      ? 'text-accent'
                      : 'text-muted'
                  }`}
                >
                  {item.label}
                </Link>
              ) : (
                <NavLink
                  key={item.to}
                  to={item.to}
                  onClick={() => setMenuOpen(false)}
                  className={({ isActive }) =>
                    `rounded-md px-2 py-2 text-sm font-medium transition-colors hover:text-accent focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-accent md:px-0 ${
                      isActive ? 'text-accent' : 'text-muted'
                    }`
                  }
                >
                  {item.label}
                </NavLink>
              )
            ))}

            <button
              type="button"
              className="grid size-10 place-items-center self-start rounded-full text-muted transition hover:bg-page hover:text-accent focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-accent md:self-auto"
              aria-label={`Switch to ${theme === 'dark' ? 'light' : 'dark'} mode`}
              title={`Switch to ${theme === 'dark' ? 'light' : 'dark'} mode`}
              onClick={() =>
                setTheme((currentTheme) =>
                  currentTheme === 'dark' ? 'light' : 'dark',
                )
              }
            >
              {theme === 'light' ? (
                <svg
                  aria-hidden="true"
                  viewBox="0 0 24 24"
                  fill="none"
                  stroke="currentColor"
                  strokeWidth="1.8"
                  className="size-5"
                >
                  <circle cx="12" cy="12" r="4" />
                  <path d="M12 2v2m0 16v2M4.93 4.93l1.42 1.42m11.3 11.3 1.42 1.42M2 12h2m16 0h2M4.93 19.07l1.42-1.42m11.3-11.3 1.42-1.42" />
                </svg>
              ) : (
                <svg
                  aria-hidden="true"
                  viewBox="0 0 24 24"
                  fill="none"
                  stroke="currentColor"
                  strokeWidth="1.8"
                  className="size-5"
                >
                  <path d="M20.2 15.3A8.5 8.5 0 0 1 8.7 3.8 8.5 8.5 0 1 0 20.2 15.3Z" />
                </svg>
              )}
            </button>

            <Link
              to="/#contact"
              onClick={() => setMenuOpen(false)}
              className="inline-flex items-center justify-center rounded-full bg-accent px-5 py-2.5 text-sm font-semibold text-accent-contrast transition hover:bg-accent-hover focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-accent"
            >
              Get in touch
            </Link>
          </nav>
        </div>
      </header>

      <main id="main-content" className="flex-1">
        <Outlet />
      </main>

      <SiteFooter />
    </div>
  )
}

export default SiteLayout
