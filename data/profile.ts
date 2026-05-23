export type ProfileData = {
  name: string;
  title: string;
  about: string;
  whatIDo: string;
  email: string;
  phone: string;
  contactDescription: string;
  socialLinks: Array<{ label: string; href: string }>;
  skills: string[];
  experience: Array<{ title: string; company: string; dates: string }>;
};

export const profile: ProfileData = {
  name: 'ABDUSHARIPOV BOBURMIRZO',
  title: 'A Creative Designer & Developer',
  about:
    'I build polished digital experiences with a focus on web applications, interactive tools, and school-centered solutions. My work blends clean UI, reliable front-end behavior, and strong user value.',
  whatIDo:
    'I design and develop custom websites, school dashboards, quizzes, and management tools for students and teachers. Every project is built for clarity, speed, and responsiveness.',
  email: 'boburbekabdusharipovv@gmail.com',
  phone: '+998-91-916-55-88',
  contactDescription:
    'If you want to work together or need help launching a digital project, feel free to contact me using email, phone, or social links below.',
  socialLinks: [
    { label: 'Github', href: 'https://github.com/' },
    { label: 'LinkedIn', href: 'https://www.linkedin.com/' },
    { label: 'Twitter', href: 'https://x.com/' },
    { label: 'Instagram', href: 'https://www.instagram.com/' },
  ],
  skills: ['JavaScript', 'TypeScript', 'Next.js', 'React', 'HTML', 'CSS', 'Node.js', 'SQL'],
  experience: [
    { title: 'Position In Company', company: 'Company Name', dates: '20XX' },
    { title: 'Position In Company', company: 'Company Name', dates: '20XX' },
    { title: 'Position In Company', company: 'Company Name', dates: 'NOW' },
  ],
};
