export interface Education {
  degree: string
  institution: string
  affiliation: string
  status: string
  location: string
  description: string
}

export const education: Education[] = [
  {
    degree: 'Bachelor of Computer Applications (BCA)',
    institution: 'Nepalgunj Campus of Management and Technology',
    affiliation: 'Tribhuvan University',
    status: '6th Semester · Expected Completion: 2084 BS',
    location: 'Nepalgunj, Nepal',
    description:
      'Studying computer applications with a focus on programming, data structures and hands-on project development.',
  },
  {
    degree: 'Higher Secondary Education (+2), Computer Science',
    institution: 'GVN Secondary School',
    affiliation: 'National Examinations Board (NEB)',
    status: 'Completed',
    location: 'Nepalgunj, Banke, Nepal',
    description:
      'Completed higher secondary studies with Computer Science, building a foundation for further study in computing.',
  },
]
