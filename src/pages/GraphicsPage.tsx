import PageHeading from '../components/PageHeading'
import { graphicCategories } from '../data/graphics'

function GraphicsPage() {
  return (
    <section className="mx-auto max-w-6xl px-6 py-20">
      <PageHeading
        eyebrow="Graphic Design"
        title="Designs I&apos;ve made"
        description="A collection of logo designs, a thumbnail, social media posts, and a business card mockup."
      />
      <div className="space-y-14">
        {graphicCategories.map((category) => (
          <section
            key={category.id}
            aria-labelledby={`graphics-${category.id}`}
          >
            <h2
              id={`graphics-${category.id}`}
              className="text-2xl font-semibold text-foreground"
            >
              {category.title}
            </h2>
            <div className="mt-5 grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
              {category.works.map((work) => (
                <figure
                  key={work.image}
                  className="overflow-hidden rounded-2xl border border-line bg-surface transition duration-200 hover:-translate-y-1 hover:border-accent hover:shadow-lg"
                >
                  <div
                    className={`grid place-items-center bg-page ${
                      work.aspectRatio === 'square'
                        ? 'aspect-square'
                        : 'aspect-video'
                    }`}
                  >
                    <img
                      src={work.image}
                      alt={work.alt}
                      loading="lazy"
                      decoding="async"
                      className="size-full object-contain"
                    />
                  </div>
                  <figcaption className="px-4 py-4 font-medium text-foreground">
                    {work.title}
                  </figcaption>
                </figure>
              ))}
            </div>
          </section>
        ))}
      </div>
    </section>
  )
}

export default GraphicsPage
