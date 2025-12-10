import { CaseStudy, NewsItem } from './types';

export const CASE_STUDIES: CaseStudy[] = [
  {
    id: 'intro',
    label: 'Home',
    title: 'We make interfaces',
    description: 'Since 2006, we\'ve helped the most innovative startups and reputable brands design, build, and ship products worth talking about.',
    bgImage: 'https://images.unsplash.com/photo-1634152962476-4b8a00e1915c?q=80&w=2560&auto=format&fit=crop', // Dark Abstract
    theme: 'dark'
  },
  {
    id: 'ro',
    label: 'Ro',
    title: 'Ro',
    subtitle: 'Healthcare Technology',
    description: 'Reimagining the patient experience for the digital age.',
    bgImage: 'https://images.unsplash.com/photo-1551076805-e1869033e561?q=80&w=2560&auto=format&fit=crop', // Clean Medical
    foregroundImage: 'https://images.unsplash.com/photo-1576091160550-2187d80a18f7?q=80&w=800&auto=format&fit=crop',
    theme: 'dark'
  },
  {
    id: 'atoms',
    label: 'Atoms',
    title: 'Atoms',
    subtitle: 'Product Design, Strategy, Brand',
    description: 'An Easy & Proven Way to Build Good Habits & Break Bad Ones.',
    bgImage: 'https://images.unsplash.com/photo-1481627834876-b7833e8f5570?q=80&w=2600&auto=format&fit=crop', // Books/Warm
    foregroundImage: 'https://images.unsplash.com/photo-1544716278-ca5e3f4abd8c?q=80&w=800&auto=format&fit=crop',
    theme: 'light',
    accentColor: '#e8cfa0'
  },
  {
    id: 'upwork',
    label: 'Upwork',
    title: 'Upwork',
    subtitle: 'Global Freelancing Platform',
    description: 'Connecting businesses with independent talent.',
    bgImage: 'https://images.unsplash.com/photo-1497215728101-856f4ea42174?q=80&w=2560&auto=format&fit=crop', // Office
    foregroundImage: 'https://images.unsplash.com/photo-1522071820081-009f0129c71c?q=80&w=800&auto=format&fit=crop',
    theme: 'dark'
  },
  {
    id: 'atlantic',
    label: 'The Atlantic',
    title: 'The Atlantic',
    subtitle: 'Product Strategy, Design, Engineering',
    description: 'Building a safe and responsible framework for The Atlantic to explore AI for years to come.',
    bgImage: 'https://images.unsplash.com/photo-1504711434969-e33886168f5c?q=80&w=2560&auto=format&fit=crop', // News/Abstract
    foregroundImage: 'https://images.unsplash.com/photo-1550745165-9bc0b252726f?q=80&w=800&auto=format&fit=crop',
    theme: 'dark'
  },
  {
    id: 'suno',
    label: 'Suno',
    title: 'Suno AI',
    subtitle: 'Audio Generation',
    description: 'Making music creation accessible to everyone.',
    bgImage: 'https://images.unsplash.com/photo-1511379938547-c1f69419868d?q=80&w=2560&auto=format&fit=crop', // Music
    theme: 'dark'
  },
  {
    id: 'uber',
    label: 'Uber',
    title: 'Uber',
    subtitle: 'Mobility',
    description: 'Moving people and things.',
    bgImage: 'https://images.unsplash.com/photo-1449965408869-eaa3f722e40d?q=80&w=2560&auto=format&fit=crop', // City/Road
    theme: 'dark'
  },
  {
    id: 'calvin',
    label: 'Calvin Klein',
    title: 'Calvin Klein',
    subtitle: 'E-commerce',
    description: 'Minimalist aesthetic for a global brand.',
    bgImage: 'https://images.unsplash.com/photo-1469334031218-e382a71b716b?q=80&w=2560&auto=format&fit=crop', // Fashion
    theme: 'light'
  },
  {
    id: 'pitch',
    label: 'Pitch',
    title: 'Pitch',
    subtitle: 'Presentation Software',
    description: 'Uncompromisingly good presentation software.',
    bgImage: 'https://images.unsplash.com/photo-1551288049-bebda4e38f71?q=80&w=2560&auto=format&fit=crop', // Data/Graph
    theme: 'dark'
  },
  {
    id: 'headspace',
    label: 'Headspace',
    title: 'Headspace',
    subtitle: 'Mindfulness',
    description: 'Meditation made simple.',
    bgImage: 'https://images.unsplash.com/photo-1518531933037-91b2f5f229cc?q=80&w=2560&auto=format&fit=crop', // Calm/Nature
    theme: 'light'
  },
];

export const NEWS_ITEMS: NewsItem[] = [
  {
    id: '1',
    date: 'Our Windsurf case study',
    title: 'Exploring Generative AI interfaces',
    image: 'https://images.unsplash.com/photo-1618005182384-a83a8bd57fbe?q=80&w=800&auto=format&fit=crop'
  },
  {
    id: '2',
    date: 'Jul 2025',
    title: 'PlayerZero raises $15M in a Series A funding round',
    image: 'https://images.unsplash.com/photo-1553877615-30c73e63cf71?q=80&w=800&auto=format&fit=crop'
  },
  {
    id: '3',
    date: 'Jun 2025',
    title: 'Designing a New Relationship with AI by Sara Vienna, CDO',
    image: 'https://images.unsplash.com/photo-1507146426996-ef05306b995a?q=80&w=800&auto=format&fit=crop'
  },
  {
    id: '4',
    date: 'Jan 2025',
    title: 'Metalab named Design Company of the Year finalist',
    image: 'https://images.unsplash.com/photo-1535378437327-b7107a7706fd?q=80&w=800&auto=format&fit=crop'
  },
   {
    id: '5',
    date: 'AI — Metalab',
    title: 'Research and Experiments',
    image: 'https://images.unsplash.com/photo-1620712943543-bcc4688e7485?q=80&w=800&auto=format&fit=crop'
  }
];