export interface GraphicWork {
  title: string
  image: string
  alt: string
  aspectRatio: 'square' | 'video'
}

export interface GraphicCategory {
  id: string
  title: string
  works: GraphicWork[]
}

export const graphicCategories: GraphicCategory[] = [
  {
    id: 'logos',
    title: 'Logos',
    works: [
      {
        title: 'Cinema Nepal',
        image: '/graphics/cinema-nepal-logo.png',
        alt: 'Cinema Nepal logo with a film reel and portrait',
        aspectRatio: 'square',
      },
      {
        title: 'Logo Design',
        image: '/graphics/logo-design.png',
        alt: 'Pink circular logo with a handwritten wordmark',
        aspectRatio: 'square',
      },
    ],
  },
  {
    id: 'thumbnails',
    title: 'Thumbnails',
    works: [
      {
        title: 'Ethical Hacking (CEH)',
        image: '/graphics/ethical-hacking-thumbnail.png',
        alt: 'Ethical hacking course thumbnail advertising a CEH lesson',
        aspectRatio: 'video',
      },
      {
        title: 'CSIT 5th Semester Important Questions',
        image: '/graphics/csit-5th-semester-thumbnail.png',
        alt: 'CSIT/BE fifth-semester video thumbnail about simulation and modeling questions',
        aspectRatio: 'video',
      },
    ],
  },
  {
    id: 'social-media-posts',
    title: 'Social Media Posts',
    works: [
      {
        title: 'Provincial Mahotsav',
        image: '/graphics/provincial-mahotsav.png',
        alt: 'Poster design for Provincial Mahotsav 2081',
        aspectRatio: 'square',
      },
      {
        title: 'Anniversary Celebration',
        image: '/graphics/anniversary-celebration.png',
        alt: 'Hotel anniversary celebration post with a special offer',
        aspectRatio: 'square',
      },
      {
        title: 'Hotel Batika',
        image: '/graphics/hotel-batika-design.png',
        alt: 'Hotel Batika promotional design',
        aspectRatio: 'square',
      },
      {
        title: 'Ghatasthapana - Alpine',
        image: '/graphics/ghatasthapana-alpine.png',
        alt: 'Ghatasthapana greeting design for Alpine Management College',
        aspectRatio: 'square',
      },
      {
        title: 'Graphic Design Services',
        image: '/graphics/graphic-design-services.png',
        alt: 'Promotional post for graphic design services',
        aspectRatio: 'square',
      },
      {
        title: 'Gyalpo Lohasar',
        image: '/graphics/gyalpo-lohasar.png',
        alt: 'Gyalpo Lohasar greeting design',
        aspectRatio: 'square',
      },
      {
        title: 'Sambidhan Diwas - The Exam Guru',
        image: '/graphics/constitution-day-exam-guru.png',
        alt: 'Constitution Day greeting design for The Exam Guru',
        aspectRatio: 'square',
      },
      {
        title: 'BCA Entrance Congratulations',
        image: '/graphics/bca-entrance-congratulations.jpeg',
        alt: 'NCMIT congratulatory post for BCA entrance students with admission information',
        aspectRatio: 'square',
      },
    ],
  },
  {
    id: 'mockups',
    title: 'Mockups',
    works: [
      {
        title: 'Deva Enterprises Business Card',
        image: '/graphics/business-card-mockup.png',
        alt: 'Business card mockup for Deva Enterprises',
        aspectRatio: 'video',
      },
    ],
  },
]
