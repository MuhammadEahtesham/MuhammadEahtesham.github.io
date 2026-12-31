import type { Badge } from './graphics';

export type Locale = 'en' | 'de';

export interface Role { period: string; title: string; org: string; points: string[]; award?: string }
export interface Milestone { badge: Badge; name: string; issuer: string; date: string }

export interface Content {
  meta: { title: string; description: string };
  nav: { id: string; label: string }[];
  ui: {
    skip: string; menu: string;
    backToBlog: string; inEnglish: string; notFound: string; imprint: string; privacy: string;
    tools: string; platform: string; topic: string; email: string;
  };
  hero: { greeting: string; hook: string[] };
  terminal: { label: string; areas: string[] };
  about: { title: string; imageAlt: string; paragraphs: string[]; expertiseLabel: string; expertise: string[]; location: string; degree: string };
  cases: { title: string; intro: string; projects: string; blogs: string };
  experience: { title: string; roles: Role[]; educationTitle: string; education: Role[] };
  certificates: { title: string; certificatesTitle: string; certificates: Milestone[]; awardsTitle: string; awards: Milestone[] };
  contact: { title: string; text: string };
  footer: string;
  imprint: { title: string; sections: { title: string; lines: string[] }[] };
  privacy: { title: string; sections: { title: string; lines: string[] }[] };
}
