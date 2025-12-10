export interface CaseStudy {
  id: string;
  label: string;
  title: string;
  subtitle?: string;
  description: string;
  bgImage: string;
  foregroundImage?: string;
  theme: 'dark' | 'light';
  accentColor?: string;
}

export interface NewsItem {
  id: string;
  date: string;
  title: string;
  image: string;
}