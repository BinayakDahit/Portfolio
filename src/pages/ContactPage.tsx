import ContactForm from '../components/ContactForm'

function ContactPage() {
  return (
    <section className="mx-auto max-w-6xl px-6 py-20">
      <p className="text-sm font-semibold text-muted">Contact</p>
      <h1 className="mt-3 max-w-sm text-5xl font-semibold tracking-tight text-foreground sm:text-6xl">
        Let&apos;s connect and build
        <br />
        something amazing.
      </h1>
      <p className="mt-8 max-w-2xl text-lg leading-8 text-muted">
        Tell me what you&apos;re building and I&apos;ll get back to you.
      </p>
      <div className="mt-16">
        <ContactForm />
      </div>
    </section>
  )
}

export default ContactPage
