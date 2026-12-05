interface PageHeadingProps {
  eyebrow: string
  title: string
  description?: string
}

function PageHeading({ eyebrow, title, description }: PageHeadingProps) {
  return (
    <div className="mb-10 max-w-2xl">
      <p className="text-sm font-semibold uppercase tracking-wide text-accent">
        {eyebrow}
      </p>
      <h1 className="mt-3 text-4xl font-semibold tracking-tight text-foreground sm:text-5xl">
        {title}
      </h1>
      {description && (
        <p className="mt-5 text-lg leading-8 text-muted">{description}</p>
      )}
    </div>
  )
}

export default PageHeading
