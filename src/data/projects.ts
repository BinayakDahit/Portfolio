export interface Project {
  id: string
  name: string
  description: string
  technologies: string[]
  repositoryUrl: string
}

export const projects: Project[] = [
  {
    id: 'sanobazar',
    name: 'SanoBazar',
    description:
      'A clothing and accessories storefront where users can browse product categories, search and filter the catalog, and manage item quantities in a shopping cart.',
    technologies: ['React', 'JavaScript', 'Vite', 'Tailwind CSS', 'React Router'],
    repositoryUrl: 'https://github.com/BinayakDahit/SanoBazar',
  },
  {
    id: 'line-follower-robot',
    name: 'Line Follower Robot',
    description:
      'An Arduino-based line-following robot project with a C++ sketch and hardware diagram.',
    technologies: ['Arduino', 'C++'],
    repositoryUrl: 'https://github.com/BinayakDahit/LineFollowerRobot',
  },
]
