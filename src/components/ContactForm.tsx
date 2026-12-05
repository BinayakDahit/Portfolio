import type { FormEvent } from 'react'
import { profile } from '../data/profile'

function ContactForm() {
  function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault()

    const formData = new FormData(event.currentTarget)
    const name = String(formData.get('name') ?? '').trim()
    const email = String(formData.get('email') ?? '').trim()
    const message = String(formData.get('message') ?? '').trim()
    const subject = `Portfolio message from ${name}`
    const body = `Name: ${name}\nEmail: ${email}\n\n${message}`

    window.location.href = `mailto:${profile.email}?subject=${encodeURIComponent(subject)}&body=${encodeURIComponent(body)}`
  }

  const fieldClassName =
    'mt-2 w-full rounded-lg border border-line bg-surface px-4 py-3 text-foreground placeholder:text-muted focus:border-accent focus:outline-none focus:ring-2 focus:ring-accent/30'

  return (
    <div className="max-w-2xl">
      <form onSubmit={handleSubmit}>
        <div className="grid gap-5 sm:grid-cols-2">
          <div>
            <label
              htmlFor="contact-name"
              className="text-sm font-semibold text-foreground"
            >
              Name
            </label>
            <input
              id="contact-name"
              name="name"
              type="text"
              autoComplete="name"
              placeholder="Your name"
              required
              className={fieldClassName}
            />
          </div>
          <div>
            <label
              htmlFor="contact-email"
              className="text-sm font-semibold text-foreground"
            >
              Email
            </label>
            <input
              id="contact-email"
              name="email"
              type="email"
              autoComplete="email"
              placeholder="you@example.com"
              required
              className={fieldClassName}
            />
          </div>
        </div>

        <div className="mt-5">
          <label
            htmlFor="contact-message"
            className="text-sm font-semibold text-foreground"
          >
            Message
          </label>
          <textarea
            id="contact-message"
            name="message"
            placeholder="What would you like to talk about?"
            required
            rows={5}
            className={`${fieldClassName} resize-y`}
          />
        </div>

        <button
          type="submit"
          className="mt-6 rounded-full bg-accent px-8 py-3 font-semibold text-accent-contrast transition hover:bg-accent-hover focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-accent"
        >
          Send message
        </button>
      </form>

      <p className="mt-4 text-sm leading-6 text-muted">
        Your email app will open with your message ready to send. Or email me
        directly at{' '}
        <a
          href={`mailto:${profile.email}`}
          className="font-medium text-accent underline-offset-4 hover:underline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-accent"
        >
          {profile.email}
        </a>
        .
      </p>
    </div>
  )
}

export default ContactForm
