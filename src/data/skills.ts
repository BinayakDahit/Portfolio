export interface SkillGroup {
  category: string
  items: string[]
}

export const skillGroups: SkillGroup[] = [
  {
    category: 'Languages',
    items: ['C', 'C++', 'JavaScript', 'TypeScript'],
  },
  {
    category: 'Web basics',
    items: ['HTML', 'CSS'],
  },
  {
    category: 'Frontend',
    items: ['ReactJS', 'Tailwind CSS', 'React Router'],
  },
  {
    category: 'Tools',
    items: ['Vite', 'Git', 'GitHub', 'Vercel'],
  },
]
