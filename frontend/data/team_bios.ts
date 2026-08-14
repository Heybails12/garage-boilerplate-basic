export type Bio = {
  name: string
  role: string
  about: string
  photo: string // path to image in public/images
}

export const bios: Bio[] = [
  {
    name: 'Hannah Thomson',
    role: 'Developer',
    about: 'placeholder',
    photo: 'frontend/public/images/bio/hannah.png', // change to actual file name
  },
  {
    name: 'Madi Powell',
    role: 'Project Manager',
    about: 'placeholder',
    photo: 'frontend/public/images/bio/madi.png', // change to actual file name
  },
  {
    name: 'Bailey Shield',
    role: 'Developer',
    about: 'placeholder',
    photo: 'frontend/public/images/bio/bailey.png', // change to actual file name
  },
  {
    name: 'Lem Abrenio',
    role: 'UX Designer',
    about:
      'UX-Designer for team!, I love graphic design, video editing, and photography! I enjoy watching Valorant Esports and playing video games in my free time. I also enjoy spending time with my friends and family. Currently Studying Bachelor of Information Technology at RMIT University.',
    photo: 'frontend/public/images/bio/lem.png', // change to actual file name
  },
  {
    name: 'Lucas B',
    role: 'Developer',
    about: 'placeholder',
    photo: 'frontend/public/images/bio/lucas.png', // change to actual file name
  },
]
