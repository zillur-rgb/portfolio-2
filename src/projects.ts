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
    slug: 'packaging-shop-redesign',
    year: '2026',
    stack: ['WordPress', 'PHP', 'MySQL'],
    cover: '/projects/packaging-shop-redesign/thumbnail.webp',
    images: ['/projects/packaging-shop-redesign/homepage.webp'],
    en: {
      title: 'Custom packaging shop — E-commerce redesign',
      category: 'E-commerce redesign',
      summary:
        'I redesigned and rebuilt the online shop of a US custom bag manufacturer in WordPress: full-width, clean and easy to shop, with a design system that scales across about 30 pages.',
      description: [
        'The client makes custom printed plastic bags and packaging in the USA. Its shop felt like an old catalog: boxed in, cramped and zoomed-in. The goal was a modern, full-width e-commerce experience that feels spacious and balanced on desktop and is easy to scan and shop. I took the project from design to code, on my own.',
        'How I worked: I started with fast mockups of the core page types: homepage, category page, product page, deals and promo landing page, an FAQ layout and the mega menu. From these I built one reusable design system, so that around 30 similar pages stay consistent. After that I implemented the design in WordPress with PHP and MySQL.',
        'The design relies on wide content areas, generous white space and larger but balanced product images. The colour system is strict: red only for calls to action, key highlights and promo bars; black for text and headings; white and light grey for background and separation. Navigation and dropdowns stay neutral, so the page feels clean instead of heavy.',
      ],
      role: 'Freelance web designer and developer',
      highlights: [
        'Designed the homepage: full-width hero with clear calls to action, shop by category and by store type, best sellers, a rush-production section, trust points, client logos and testimonials.',
        'Planned a short main menu (Home, Products, Resources, Contact, About, Get a Quote) and a light mega menu grouped by product type, use case and popular options.',
        'Designed a conversion-focused product page with larger, readable type, clearer buttons, key product info up front and an image that does not take over the page.',
        'Designed a calm category grid that is easy to filter and browse.',
        'Added FAQ sections to product and category pages, structured for AI search, Google overviews and answer-engine visibility (AEO).',
        'Implemented the redesign in WordPress, PHP and MySQL.',
      ],
    },
    de: {
      title: 'Shop für individuelle Verpackungen — E-Commerce-Redesign',
      category: 'E-Commerce-Redesign',
      summary:
        'Ich habe den Onlineshop eines US-Herstellers für individuelle Tüten neu gestaltet und in WordPress umgesetzt: vollbreit, aufgeräumt und leicht zu bedienen, mit einem Designsystem für rund 30 Seiten.',
      description: [
        'Der Kunde stellt individuell bedruckte Kunststofftüten und Verpackungen in den USA her. Der Shop wirkte wie ein alter Katalog: eingerahmt, gedrängt und stark vergrößert. Ziel war ein modernes, vollbreites E-Commerce-Erlebnis, das auf dem Desktop großzügig und ausgewogen wirkt und sich leicht überblicken und bedienen lässt. Ich habe das Projekt allein von der Gestaltung bis zum Code umgesetzt.',
        'So bin ich vorgegangen: Zuerst habe ich schnelle Mockups der wichtigsten Seitentypen erstellt: Startseite, Kategorieseite, Produktseite, Angebots- und Promo-Landingpage, ein FAQ-Layout und das Mega-Menü. Daraus habe ich ein wiederverwendbares Designsystem entwickelt, damit rund 30 ähnliche Seiten einheitlich bleiben. Danach habe ich das Design in WordPress mit PHP und MySQL umgesetzt.',
        'Das Design setzt auf breite Inhaltsbereiche, viel Weißraum und größere, aber ausgewogene Produktbilder. Das Farbsystem ist streng: Rot nur für Handlungsaufforderungen, wichtige Hervorhebungen und Promo-Leisten; Schwarz für Text und Überschriften; Weiß und helles Grau für Hintergrund und Trennung. Navigation und Dropdowns bleiben neutral, damit die Seite aufgeräumt statt schwer wirkt.',
      ],
      role: 'Freiberuflicher Webdesigner und Entwickler',
      highlights: [
        'Startseite gestaltet: vollbreiter Hero mit klaren Handlungsaufforderungen, Einkauf nach Kategorie und Ladentyp, Bestseller, Eilproduktion, Vertrauensargumente, Kundenlogos und Kundenstimmen.',
        'Kurze Hauptnavigation (Home, Products, Resources, Contact, About, Get a Quote) und leichtes Mega-Menü nach Produktart, Einsatzzweck und beliebten Optionen geplant.',
        'Konversionsorientierte Produktseite gestaltet: größere, gut lesbare Schrift, klarere Buttons, wichtige Produktinfos zuerst und ein Bild, das die Seite nicht dominiert.',
        'Ruhiges Kategorie-Raster entworfen, das sich leicht filtern und durchstöbern lässt.',
        'FAQ-Bereiche auf Produkt- und Kategorieseiten ergänzt, strukturiert für KI-Suche, Google-Übersichten und Answer-Engine-Sichtbarkeit (AEO).',
        'Das Redesign in WordPress, PHP und MySQL umgesetzt.',
      ],
    },
  },
  {
    slug: 'delivery-service-redesign',
    year: '2018',
    stack: ['Next.js', 'Node.js', 'NestJS', 'MongoDB', 'Prisma'],
    cover: '/projects/delivery-service-redesign/thumbnail.webp',
    images: ['/projects/delivery-service-redesign/homepage.webp'],
    en: {
      title: 'Delivery service — Website redesign',
      category: 'Website redesign',
      summary:
        'I modernized and simplified the website of a medical delivery service and designed a self-service reservation and pre-order form, connected to the existing POS inventory.',
      description: [
        'The client runs a medical delivery service and wanted a modern, simpler website where customers can reserve and pre-order for delivery on their own, instead of going through a slow, manual process.',
        'The brief had three parts: a clean design with an easy ordering flow (the client pointed to a delivery website they liked for its simplicity), an interactive reservation and pre-order form for deliveries, and an integration with their existing point-of-sale (POS) system, so that the shop shows the current inventory. I designed the whole site around the client\'s existing logo and brand.',
        'The result is a light, simple layout: a clear hero with one main call to action, a three-step explanation for new customers (get verified, shop, receive delivery), a filterable product grid with prices and Buy Now buttons, and an online reservation form in the footer.',
      ],
      role: 'Freelance web designer and developer',
      highlights: [
        'Modernized and simplified the website, with a clean layout and clear calls to action.',
        'Designed an easy ordering flow: product grid with category filter, prices and Buy Now buttons.',
        'Designed an interactive reservation and pre-order form for deliveries.',
        'Integrated the website with the existing POS system, so products and stock come from the current inventory.',
        'Explained the process to new customers in three steps: get verified, shop, receive delivery.',
        'Built the whole design around the client\'s existing logo and brand colours.',
        'Built with Next.js, Node.js, NestJS, MongoDB and Prisma.',
      ],
    },
    de: {
      title: 'Lieferdienst — Website-Redesign',
      category: 'Website-Redesign',
      summary:
        'Ich habe die Website eines medizinischen Lieferdienstes modernisiert und vereinfacht und ein Self-Service-Formular für Reservierung und Vorbestellung gestaltet, angebunden an das bestehende Kassensystem (POS).',
      description: [
        'Der Kunde betreibt einen medizinischen Lieferdienst und wollte eine moderne, einfachere Website, auf der Kunden selbst reservieren und für die Lieferung vorbestellen können, statt einen langsamen, manuellen Ablauf zu durchlaufen.',
        'Die Aufgabe hatte drei Teile: ein klares Design mit einfachem Bestellablauf (der Kunde nannte eine Lieferwebsite, die ihm wegen ihrer Einfachheit gefällt), ein interaktives Formular für Reservierung und Vorbestellung von Lieferungen und die Anbindung an das bestehende Kassensystem (POS), damit der Shop den aktuellen Bestand anzeigt. Die gesamte Website habe ich um das vorhandene Logo und die Marke des Kunden herum gestaltet.',
        'Das Ergebnis ist ein leichtes, einfaches Layout: ein klarer Hero mit einer zentralen Handlungsaufforderung, eine Erklärung in drei Schritten für Neukunden (verifizieren, bestellen, Lieferung erhalten), ein filterbares Produktraster mit Preisen und „Buy Now“-Buttons sowie ein Online-Reservierungsformular im Footer.',
      ],
      role: 'Freiberuflicher Webdesigner und Entwickler',
      highlights: [
        'Website modernisiert und vereinfacht, mit klarem Layout und deutlichen Handlungsaufforderungen.',
        'Einfachen Bestellablauf gestaltet: Produktraster mit Kategoriefilter, Preisen und „Buy Now“-Buttons.',
        'Interaktives Formular für Reservierung und Vorbestellung von Lieferungen gestaltet.',
        'Die Website an das bestehende POS-System angebunden, damit Produkte und Bestand aus dem aktuellen Inventar kommen.',
        'Den Ablauf für Neukunden in drei Schritten erklärt: verifizieren, bestellen, Lieferung erhalten.',
        'Das gesamte Design um das vorhandene Logo und die Markenfarben des Kunden aufgebaut.',
        'Umgesetzt mit Next.js, Node.js, NestJS, MongoDB und Prisma.',
      ],
    },
  },
  {
    slug: 'smart-home-landing-page',
    year: '2018',
    stack: ['WordPress', 'PHP', 'MySQL'],
    cover: '/projects/smart-home-landing-page/thumbnail.webp',
    images: ['/projects/smart-home-landing-page/homepage.webp'],
    en: {
      title: 'Smart home business — Landing page',
      category: 'One-page website',
      summary:
        'I designed a modern one-page website that explains smart homes to homeowners and shows how voice control and smart devices save time and money.',
      description: [
        'The client sells and installs smart home devices and wiring. Their old website had been put together with a website builder, and they wanted a modern, visually appealing site that draws homeowners in and explains what a smart home is all about.',
        'The brief asked for a single landing page that gets across the idea of seamless voice control and smart devices taking everyday tasks away from the owner. It had to work well on iOS and Android devices, include interactive buttons and a client feedback section, and link to the business\'s Facebook and Instagram pages. The target group is homeowners who have seen ads for Google Home and Amazon Alexa and want to modernise their own home. The colours were left to me.',
        'I chose a bright, clean look: a blue and white palette, large photos of real homes, and dark photo sections that break up the page. The page tells one clear story from top to bottom: what smart devices do, how the process works, what the client offers, what customers say, and how to get in touch.',
      ],
      role: 'Freelance web designer and developer',
      highlights: [
        'Designed a one-page website with a clear flow: hero, about, process, services, testimonials, blog and contact.',
        'Explained the process in four simple steps: consultation, installation, finalisation and support.',
        'Showed the services in a slider, with voice control and home automation up front.',
        'Added a testimonial section for client feedback, plus a blog section.',
        'Created a contact section with a form and map, a newsletter sign-up, social media links and an Instagram feed.',
        'Added interactive buttons and designed the page for phones and tablets as well as desktop.',
        'Chose the colour palette and visual style myself.',
        'Built the site in WordPress, PHP and MySQL and launched it for the client.',
      ],
    },
    de: {
      title: 'Smart-Home-Unternehmen — Landingpage',
      category: 'Einseiten-Website',
      summary:
        'Ich habe eine moderne Einseiten-Website gestaltet, die Hausbesitzern erklärt, was ein Smart Home ist, und zeigt, wie Sprachsteuerung und smarte Geräte Zeit und Geld sparen.',
      description: [
        'Der Kunde verkauft und installiert Smart-Home-Geräte und Verkabelung. Die alte Website war mit einem Website-Baukasten erstellt worden. Gewünscht war eine moderne, optisch ansprechende Seite, die Hausbesitzer anzieht und erklärt, worum es bei einem Smart Home geht.',
        'Die Aufgabe war eine einzelne Landingpage, die die Idee nahtloser Sprachsteuerung und smarter Geräte vermittelt, die dem Besitzer alltägliche Aufgaben abnehmen. Sie musste auf iOS- und Android-Geräten gut funktionieren, interaktive Buttons und einen Bereich für Kundenfeedback enthalten und auf die Facebook- und Instagram-Seiten des Unternehmens verlinken. Zielgruppe sind Hausbesitzer, die Werbung für Google Home und Amazon Alexa gesehen haben und ihr eigenes Zuhause modernisieren möchten. Die Farben durfte ich frei wählen.',
        'Ich habe einen hellen, klaren Look gewählt: eine Palette aus Blau und Weiß, große Fotos echter Wohnräume und dunkle Fotobereiche, die die Seite gliedern. Die Seite erzählt von oben nach unten eine klare Geschichte: was smarte Geräte leisten, wie der Ablauf aussieht, was der Kunde anbietet, was Kunden sagen und wie man Kontakt aufnimmt.',
      ],
      role: 'Freiberuflicher Webdesigner und Entwickler',
      highlights: [
        'Einseiten-Website mit klarem Aufbau gestaltet: Hero, Über uns, Ablauf, Leistungen, Kundenstimmen, Blog und Kontakt.',
        'Den Ablauf in vier einfachen Schritten erklärt: Beratung, Installation, Fertigstellung und Support.',
        'Die Leistungen in einem Slider gezeigt, mit Sprachsteuerung und Hausautomation an erster Stelle.',
        'Bereich für Kundenfeedback und einen Blog-Bereich ergänzt.',
        'Kontaktbereich mit Formular und Karte, Newsletter-Anmeldung, Social-Media-Links und Instagram-Feed erstellt.',
        'Interaktive Buttons eingebaut und die Seite für Smartphones und Tablets ebenso wie für den Desktop gestaltet.',
        'Farbpalette und visuellen Stil selbst gewählt.',
        'Die Website mit WordPress, PHP und MySQL umgesetzt und für den Kunden live geschaltet.',
      ],
    },
  },
  {
    slug: 'lead-generation-website',
    year: '2026',
    stack: ['Vue.js', 'Laravel', 'MySQL'],
    cover: '/projects/lead-generation-website/thumbnail.webp',
    images: ['/projects/lead-generation-website/homepage.webp'],
    en: {
      title: 'Asphalt lead generation — Website redesign',
      category: 'Web application',
      summary:
        'I designed and built a complete website application for asphalt contractors, focused on one goal: turning visitors into calls and quote requests.',
      description: [
        'The client is a marketing company with nearly 15 years of experience that generates exclusive, high-quality leads for asphalt contractors. Their website is built for that one trade, so it had to show specialisation, credibility and trust straight away. The audience is results-driven contractors who are often frustrated with low-quality or shared leads.',
        'The brief asked for a complete redesign with clean, organised code that the client can deploy and edit on their own after handover. The site had to be modern, easy to scan and mobile-first, with prominent calls to action, tap-to-call and short lead forms. It also had to highlight what sets the client apart: the focus on the asphalt industry, hyper-local targeting and exclusive leads that are never shared. The brief called for a bold, industrial look in dark asphalt tones with a high-contrast accent colour taken from the client\'s logo.',
        'It was a complete website application, and I did both the design and the development: Home, How It Works, Services, Why Choose Us, Service Areas, a blog and a contact page, all running on Vue.js, Laravel and MySQL. The home page shows the approach. A full-width hero photo of road paving with a headline and one clear button leads straight into an about section with a short quote form right beside it, so visitors can get in touch without scrolling far. The rest of the page makes the offer easy to scan, and the blog section supports long-term SEO and authority.',
      ],
      role: 'Freelance web designer and developer',
      highlights: [
        'Designed and built the full site: Home, How It Works, Services, Why Choose Us, Service Areas, Blog and Contact.',
        'Built the front end with Vue.js and the back end with Laravel and MySQL.',
        'Implemented dynamic, location-based content and hyper-local targeting, so visitors see content for their own area.',
        'Made the site mobile-first, with tap-to-call and short lead forms placed throughout.',
        'Designed a conversion-focused home page with a clear call to action at the top and again in the about section.',
        'Placed a short quote form next to the about text so visitors can request a quote at once.',
        'Presented the services (residential, commercial and sealcoating leads) as three clear cards with photos.',
        'Added a row of key facts: years of experience, asphalt specialists, exclusive leads only and nationwide coverage.',
        'Embedded two videos to build trust and explain how the client works.',
        'Designed a blog section with a clean card layout to support SEO and authority building.',
        'Used a bold, industrial style with the accent colour taken from the client\'s logo.',
        'Delivered clean, organised code that the client can deploy and edit independently.',
      ],
    },
    de: {
      title: 'Asphalt-Leadgenerierung — Website-Redesign',
      category: 'Webanwendung',
      summary:
        'Ich habe eine vollständige Website-Anwendung für Asphaltbetriebe gestaltet und entwickelt, mit einem klaren Ziel: Besucher zu Anrufen und Angebotsanfragen zu machen.',
      description: [
        'Der Kunde ist ein Marketingunternehmen mit fast 15 Jahren Erfahrung, das exklusive, hochwertige Leads für Asphaltbetriebe erzeugt. Die Website richtet sich nur an dieses eine Gewerk und muss deshalb sofort Spezialisierung, Glaubwürdigkeit und Vertrauen zeigen. Die Zielgruppe sind ergebnisorientierte Unternehmer, die von minderwertigen oder geteilten Leads oft enttäuscht sind.',
        'Gewünscht war ein vollständiges Redesign mit sauberem, gut strukturiertem Code, den der Kunde nach der Übergabe selbst bereitstellen und bearbeiten kann. Die Seite musste modern, übersichtlich und Mobile-First sein, mit auffälligen Handlungsaufforderungen, Tap-to-Call und kurzen Anfrageformularen. Außerdem sollte sie hervorheben, was den Kunden unterscheidet: der Fokus auf die Asphaltbranche, hyperlokales Targeting und exklusive Leads, die nie geteilt werden. Der Look sollte kräftig und industriell sein, in dunklen Asphalttönen mit einer kontrastreichen Akzentfarbe aus dem Logo des Kunden.',
        'Es war eine vollständige Website-Anwendung, bei der ich Design und Entwicklung übernommen habe: Startseite, So funktioniert es, Leistungen, Warum wir, Einsatzgebiete, Blog und Kontaktseite, umgesetzt mit Vue.js, Laravel und MySQL. Die Startseite zeigt den Ansatz. Ein Hero-Foto in voller Breite mit Straßenbau, einer Überschrift und einem klaren Button führt direkt zum Über-uns-Bereich, neben dem ein kurzes Angebotsformular steht. So können Besucher Kontakt aufnehmen, ohne weit zu scrollen. Der Rest der Seite macht das Angebot schnell erfassbar, und der Blog-Bereich unterstützt SEO und den langfristigen Aufbau von Autorität.',
      ],
      role: 'Freiberuflicher Webdesigner und Entwickler',
      highlights: [
        'Die komplette Website gestaltet und entwickelt: Startseite, So funktioniert es, Leistungen, Warum wir, Einsatzgebiete, Blog und Kontakt.',
        'Das Frontend mit Vue.js und das Backend mit Laravel und MySQL umgesetzt.',
        'Dynamische, ortsbezogene Inhalte und hyperlokales Targeting umgesetzt, sodass Besucher Inhalte für ihre eigene Region sehen.',
        'Die Seite Mobile-First aufgebaut, mit Tap-to-Call und kurzen Anfrageformularen an mehreren Stellen.',
        'Eine auf Conversion ausgerichtete Startseite gestaltet, mit klarer Handlungsaufforderung oben und im Über-uns-Bereich.',
        'Ein kurzes Angebotsformular neben den Über-uns-Text gesetzt, damit Besucher sofort anfragen können.',
        'Die Leistungen (Leads für Privat, Gewerbe und Versiegelung) als drei klare Karten mit Fotos dargestellt.',
        'Eine Zeile mit Kernfakten ergänzt: Jahre Erfahrung, Asphalt-Spezialisten, ausschließlich exklusive Leads und bundesweite Abdeckung.',
        'Zwei Videos eingebunden, die Vertrauen aufbauen und die Arbeitsweise des Kunden erklären.',
        'Einen Blog-Bereich mit übersichtlichem Kartenlayout für SEO und Autoritätsaufbau gestaltet.',
        'Einen kräftigen, industriellen Stil mit der Akzentfarbe aus dem Logo des Kunden umgesetzt.',
        'Sauberen, gut strukturierten Code geliefert, den der Kunde selbstständig bereitstellen und bearbeiten kann.',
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
  fullSite: string;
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
    fullSite: 'The full website',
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
    fullSite: 'Die gesamte Website',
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
