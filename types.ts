export const VIEWS = ['home', 'work-with-me', 'qigong', 'about', 'contact', 'testimonials', 'book'] as const;
export type ViewState = typeof VIEWS[number];

export interface Testimonial {
  id: string;
  quote: string;
  author: string;
  context?: string;
}

export interface Service {
  title: string;
  description: string;
  price?: string;
  features: string[];
}
