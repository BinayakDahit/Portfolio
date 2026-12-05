import { useEffect } from 'react'
import { useLocation } from 'react-router-dom'
import { profile } from '../data/profile'
import { projects } from '../data/projects'

interface PageMeta {
  title: string
  description: string
}

const pageMetadata: Record<string, PageMeta> = {
  '/': {
    title: `${profile.name} | ${profile.title}`,
    description: `${profile.name} is a junior developer and graphic designer from ${profile.location}.`,
  },
  '/about': {
    title: `About | ${profile.name}`,
    description: `Learn about ${profile.name}, a BCA student interested in web development.`,
  },
  '/projects': {
    title: `Projects | ${profile.name}`,
    description: `Explore projects by ${profile.name}, including SanoBazar.`,
  },
  '/graphics': {
    title: `Graphic Design | ${profile.name}`,
    description: `Browse ${profile.name}'s graphic design work, including logos, thumbnails, and social media posts.`,
  },
  '/skills': {
    title: `Skills & Tools | ${profile.name}`,
    description: `Explore ${profile.name}'s programming languages, frontend technologies, and tools.`,
  },
  '/education': {
    title: `Education | ${profile.name}`,
    description: `Education background for ${profile.name}.`,
  },
  '/contact': {
    title: `Contact | ${profile.name}`,
    description: `Contact ${profile.name} by email or GitHub.`,
  },
}

function PageMetadata() {
  const { pathname } = useLocation()

  useEffect(() => {
    const projectId = pathname.split('/')[2]
    const project = pathname.startsWith('/projects/')
      ? projects.find((item) => item.id === projectId)
      : undefined
    const metadata = project
      ? {
          title: `${project.name} | ${profile.name}`,
          description: project.description,
        }
      : (pageMetadata[pathname] ?? {
          title: `Page not found | ${profile.name}`,
          description: `This page could not be found on ${profile.name}'s portfolio.`,
        })

    document.title = metadata.title

    let descriptionMeta =
      document.querySelector<HTMLMetaElement>('meta[name="description"]')
    if (!descriptionMeta) {
      descriptionMeta = document.createElement('meta')
      descriptionMeta.name = 'description'
      document.head.append(descriptionMeta)
    }
    descriptionMeta.content = metadata.description
  }, [pathname])

  return null
}

export default PageMetadata
