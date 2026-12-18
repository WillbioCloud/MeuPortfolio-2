export type Language = 'pt' | 'en';
export type ProjectCategory = 'landing' | 'institutional' | 'ecommerce' | 'app' | 'system' | 'other';
export type Localized = Record<Language, string>;
export interface Project {
  title: string;
  description: Localized;
  tags: string[];
  image: string;
  size: [number, number];
  small: string;
  link?: string;
  video?: string;
  category: ProjectCategory;
}
