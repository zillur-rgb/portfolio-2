import type { Lang } from './data';

/**
 * ADD YOUR PROJECTS HERE.
 *
 * One entry per project. The list page (/projects) shows `summary`,
 * the detail page (/projects/<slug>) shows everything.
 *
 * Screenshots: put files in `public/projects/<slug>/` and reference them
 * with an absolute path, e.g. cover: '/projects/my-shop/cover.png'.
 *  - cover:  thumbnail on the list page (cropped to the top of the image)
 *  - images: full website screenshots on the detail page (full height, in a browser frame)
 *
 * Delete the two `sample: true` entries once you have added real ones.
 */

export interface ProjectText {
  title: string;
  /** e.g. "Web app", "Automation", "E-commerce" */
  category: string;
  /** One or two sentences, shown on the list page. */
  summary: string;
  /** Full description, one string per paragraph. */
  description: string[];
  /** Your role, e.g. "Freelance full-stack developer". */
  role: string;
  /** What you built / the result, shown as a list. */
  highlights: string[];
}

export interface Project {
  /** Used in the URL: /projects/<slug> — lowercase, no spaces. */
  slug: string;
  year: string;
  stack: string[];
  cover?: string;
  images?: string[];
  liveUrl?: string;
  repoUrl?: string;
  /** Shows a "Sample" badge and a placeholder image. Remove for real projects. */
  sample?: boolean;
  en: ProjectText;
  de: ProjectText;
}

export const projects: Project[] = [
  {
    slug: 'sample-booking-platform',
    year: '2026',
    stack: ['TypeScript', 'React', 'NestJS', 'PostgreSQL', 'Stripe'],
    sample: true,
    liveUrl: 'https://example.com',
    repoUrl: 'https://github.com/zillur-rgb',
    en: {
      title: 'Sample: Booking platform',
      category: 'Web app',
      summary:
        'Online booking and payment for a local service business — replaces phone calls and spreadsheets.',
      description: [
        'This is a sample entry that shows how a project page looks. Replace it with a real project.',
        'Describe the problem the client had, what you built, and how it changed their work. Two or three short paragraphs are enough.',
      ],
      role: 'Freelance full-stack developer',
      highlights: [
        'Built the customer booking flow and an admin dashboard.',
        'Integrated Stripe payments and automatic confirmation emails.',
        'Deployed on Vercel with a managed PostgreSQL database.',
      ],
    },
    de: {
      title: 'Beispiel: Buchungsplattform',
      category: 'Web-App',
      summary:
        'Online-Buchung und Bezahlung für ein lokales Dienstleistungsunternehmen — ersetzt Telefonate und Tabellen.',
      description: [
        'Dies ist ein Beispieleintrag, der zeigt, wie eine Projektseite aussieht. Ersetze ihn durch ein echtes Projekt.',
        'Beschreibe das Problem des Kunden, was du gebaut hast und wie es seine Arbeit verändert hat. Zwei bis drei kurze Absätze genügen.',
      ],
      role: 'Freiberuflicher Full-Stack-Entwickler',
      highlights: [
        'Buchungsstrecke für Kunden und Admin-Dashboard entwickelt.',
        'Stripe-Zahlungen und automatische Bestätigungs-E-Mails integriert.',
        'Deployment auf Vercel mit verwalteter PostgreSQL-Datenbank.',
      ],
    },
  },
  {
    slug: 'sample-business-website',
    year: '2026',
    stack: ['Vue.js', 'Laravel', 'MySQL', 'Docker'],
    sample: true,
    liveUrl: 'https://example.com',
    en: {
      title: 'Sample: Business website',
      category: 'Website',
      summary:
        'Fast, multilingual company website with a simple content editor for the client.',
      description: [
        'Another sample entry. The list page shows the summary above; this page shows the full story.',
      ],
      role: 'Freelance web developer',
      highlights: [
        'Responsive design in German and English.',
        'Content editable by the client without code.',
      ],
    },
    de: {
      title: 'Beispiel: Unternehmenswebsite',
      category: 'Website',
      summary:
        'Schnelle, mehrsprachige Firmenwebsite mit einfachem Content-Editor für den Kunden.',
      description: [
        'Noch ein Beispieleintrag. Die Listenseite zeigt die Kurzbeschreibung oben; diese Seite erzählt die ganze Geschichte.',
      ],
      role: 'Freiberuflicher Webentwickler',
      highlights: [
        'Responsives Design auf Deutsch und Englisch.',
        'Inhalte vom Kunden ohne Code bearbeitbar.',
      ],
    },
  },
];

export interface ProjectsUi {
  pageTitle: string;
  intro: string;
  home: string;
  allProjects: string;
  viewProject: string;
  visitSite: string;
  viewCode: string;
  about: string;
  whatIDid: string;
  role: string;
  year: string;
  stack: string;
  next: string;
  sample: string;
  noScreenshot: string;
  notFoundTitle: string;
  notFoundBody: string;
  ctaTitle: string;
  ctaBody: string;
  empty: string;
}

export const projectsUi: Record<Lang, ProjectsUi> = {
  en: {
    pageTitle: 'Projects',
    intro:
      'A selection of freelance work — from small business websites to custom web applications.',
    home: 'Home',
    allProjects: 'All projects',
    viewProject: 'View project',
    visitSite: 'Visit website ↗',
    viewCode: 'View code ↗',
    about: 'About the project',
    whatIDid: 'What I did',
    role: 'Role',
    year: 'Year',
    stack: 'Tech stack',
    next: 'Next project',
    sample: 'Sample',
    noScreenshot: 'Screenshot coming soon',
    notFoundTitle: 'Project not found',
    notFoundBody: 'This project does not exist (anymore).',
    ctaTitle: 'Have a project in mind?',
    ctaBody: "Tell me what you need — I'll get back to you quickly.",
    empty: 'Projects coming soon.',
  },
  de: {
    pageTitle: 'Projekte',
    intro:
      'Eine Auswahl freiberuflicher Arbeiten — von Unternehmenswebsites bis zu individuellen Webanwendungen.',
    home: 'Startseite',
    allProjects: 'Alle Projekte',
    viewProject: 'Projekt ansehen',
    visitSite: 'Website besuchen ↗',
    viewCode: 'Code ansehen ↗',
    about: 'Über das Projekt',
    whatIDid: 'Meine Arbeit',
    role: 'Rolle',
    year: 'Jahr',
    stack: 'Tech-Stack',
    next: 'Nächstes Projekt',
    sample: 'Beispiel',
    noScreenshot: 'Screenshot folgt',
    notFoundTitle: 'Projekt nicht gefunden',
    notFoundBody: 'Dieses Projekt existiert nicht (mehr).',
    ctaTitle: 'Sie haben ein Projekt im Kopf?',
    ctaBody: 'Erzählen Sie mir, was Sie brauchen — ich melde mich schnell zurück.',
    empty: 'Projekte folgen in Kürze.',
  },
};
