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
  {
    slug: 'consulting-company-website',
    year: '2020',
    stack: ['React', 'Express.js', 'MongoDB'],
    cover: '/projects/consulting-company-website/thumbnail.webp',
    images: ['/projects/consulting-company-website/homepage.webp'],
    en: {
      title: 'Management consulting — Corporate website',
      category: 'Corporate website',
      summary:
        'I designed a modern, professional website for an international HR and management consulting company that serves both employers and job candidates.',
      description: [
        'The client is a management and HR consulting company that offers executive search, selection and management services to organisations, and career coaching to candidates. It works with its own team in its local markets and with a partner network in many more countries. The brief was a modern, professional web design that reflects this and speaks to two very different audiences.',
        'I built the site around that split. The home page opens with a bold headline and a single call to action, then asks visitors straight away what they need, with separate paths for organisations and for candidates. A short, friendly introduction explains the two main services, and a world map shows the local presence and the global reach of the partner network.',
        'The look is clean and confident: plenty of white space, large uppercase headings, and a warm red-to-orange accent colour used for buttons, shapes and highlights so the eye always finds the next step.',
      ],
      role: 'Freelance web designer and developer',
      highlights: [
        'Built the front end with React and the back end with Express.js and MongoDB.',
        'Designed the home page with a clear message and one call to action at the top.',
        'Created separate paths for employers and candidates so each visitor finds their route quickly.',
        'Showed local presence and global reach with a world map and a grid of partner countries.',
        'Added a testimonial slider and an industries slider with a highlighted active item.',
        'Placed prominent "get in touch" and "join" calls to action to drive enquiries.',
        'Chose a modern, professional style with a consistent red-to-orange accent.',
      ],
    },
    de: {
      title: 'Unternehmensberatung — Unternehmenswebsite',
      category: 'Unternehmenswebsite',
      summary:
        'Ich habe eine moderne, professionelle Website für ein internationales Personal- und Managementberatungsunternehmen gestaltet, das Arbeitgeber und Bewerber gleichermaßen anspricht.',
      description: [
        'Der Kunde ist ein Management- und Personalberatungsunternehmen, das Organisationen Executive Search, Personalauswahl und Managementleistungen anbietet und Kandidaten Karrierecoaching. Es arbeitet mit einem eigenen Team in den lokalen Märkten und mit einem Partnernetzwerk in vielen weiteren Ländern. Gewünscht war ein modernes, professionelles Webdesign, das dies widerspiegelt und zwei sehr unterschiedliche Zielgruppen anspricht.',
        'Die Seite habe ich um genau diese Trennung herum aufgebaut. Die Startseite beginnt mit einer kräftigen Überschrift und einer einzigen Handlungsaufforderung und fragt Besucher dann direkt, was sie brauchen, mit getrennten Wegen für Organisationen und für Kandidaten. Eine kurze, freundliche Einleitung erklärt die beiden Hauptleistungen, und eine Weltkarte zeigt die lokale Präsenz und die globale Reichweite des Partnernetzwerks.',
        'Der Look ist klar und selbstbewusst: viel Weißraum, große Überschriften in Versalien und eine warme Akzentfarbe von Rot bis Orange für Buttons, Formen und Hervorhebungen, damit das Auge immer den nächsten Schritt findet.',
      ],
      role: 'Freiberuflicher Webdesigner und Entwickler',
      highlights: [
        'Das Frontend mit React und das Backend mit Express.js und MongoDB umgesetzt.',
        'Die Startseite mit klarer Botschaft und einer Handlungsaufforderung ganz oben gestaltet.',
        'Getrennte Wege für Arbeitgeber und Kandidaten geschaffen, damit jeder Besucher schnell seinen Weg findet.',
        'Lokale Präsenz und globale Reichweite mit einer Weltkarte und einem Raster der Partnerländer gezeigt.',
        'Einen Slider für Kundenstimmen und einen Branchen-Slider mit hervorgehobenem aktiven Element ergänzt.',
        'Auffällige Handlungsaufforderungen wie „Kontakt aufnehmen“ und „Beitreten“ platziert, um Anfragen zu fördern.',
        'Einen modernen, professionellen Stil mit durchgängiger Akzentfarbe von Rot bis Orange gewählt.',
      ],
    },
  },
  {
    slug: 'retail-kiosk-website',
    year: '2018',
    stack: ['WordPress'],
    cover: '/projects/retail-kiosk-website/thumbnail.webp',
    images: ['/projects/retail-kiosk-website/homepage.webp'],
    en: {
      title: 'Automated retail kiosks — Business website',
      category: 'Business website',
      summary:
        'I designed and built a responsive WordPress website for a start-up that places automated retail kiosks in airports and hotels, so travellers can buy products and have them delivered home.',
      description: [
        'The client is a new business that puts automated kiosks into places like airports and hotels. Travellers buy quality products at the kiosk, and the goods are sent straight to their home address. The goal of the site was to build brand awareness, advertise the new service and win over brand owners and manufacturers who want to sell through the kiosks.',
        'The brief was clear that the site had to show its audience, Chinese travellers, right away, use the colours of the supplied logo (green) and work on every screen size. It needed a home page, a How It Works page, an About section with news and the company story, and a contact page.',
        'I put the kiosk in the hero, with Chinese-language content on its screens, so visitors understand the idea in seconds. A green circle carries the headline, and a short introduction sums up the service. Below it, a green band lists the five reasons for sellers to join, a "Getting started" box shows the seller conditions in a short checklist, and a photo section with a clear "Get in touch" button leads to the contact details.',
      ],
      role: 'Freelance web designer and developer',
      highlights: [
        'Designed and built the full site on WordPress: Home, How It Works, About (news and company story) and Contact.',
        'Made the site fully responsive for phones, tablets and desktop.',
        'Showed the target audience clearly, with the kiosk and Chinese-language screens in the hero.',
        'Built the colour scheme and layout around the green of the supplied logo.',
        'Listed five clear reasons for sellers to join in a bold green band.',
        'Added a "Getting started" checklist that tells sellers at a glance whether they qualify.',
        'Placed "Get in touch" calls to action and a clear contact section.',
      ],
    },
    de: {
      title: 'Automatisierte Verkaufsautomaten — Unternehmenswebsite',
      category: 'Unternehmenswebsite',
      summary:
        'Ich habe eine responsive WordPress-Website für ein Start-up gestaltet und entwickelt, das automatisierte Verkaufskioske an Flughäfen und in Hotels aufstellt, an denen Reisende Produkte kaufen und sich nach Hause liefern lassen.',
      description: [
        'Der Kunde ist ein junges Unternehmen, das automatisierte Kioske an Orten wie Flughäfen und Hotels aufstellt. Reisende kaufen am Kiosk hochwertige Produkte, und die Ware wird direkt an die Heimatadresse geschickt. Ziel der Website war, die Marke bekannter zu machen, den neuen Service zu bewerben und Markeninhaber und Hersteller zu gewinnen, die über die Kioske verkaufen möchten.',
        'Die Vorgabe war klar: Die Seite musste ihre Zielgruppe, chinesische Reisende, sofort sichtbar machen, die Farben des gelieferten Logos (Grün) verwenden und auf jeder Bildschirmgröße funktionieren. Gebraucht wurden eine Startseite, eine Seite „So funktioniert es“, ein Bereich „Über uns“ mit News und Unternehmensgeschichte sowie eine Kontaktseite.',
        'Im Hero zeige ich den Kiosk mit chinesischsprachigen Inhalten auf den Bildschirmen, damit Besucher die Idee in Sekunden verstehen. Ein grüner Kreis trägt die Überschrift, und eine kurze Einleitung fasst den Service zusammen. Darunter listet ein grünes Band fünf Gründe für Verkäufer, ein Kasten „Erste Schritte“ nennt die Voraussetzungen als kurze Checkliste, und ein Fotobereich mit klarem Button „Kontakt aufnehmen“ führt zu den Kontaktdaten.',
      ],
      role: 'Freiberuflicher Webdesigner und Entwickler',
      highlights: [
        'Die komplette Website mit WordPress gestaltet und entwickelt: Startseite, So funktioniert es, Über uns (News und Unternehmensgeschichte) und Kontakt.',
        'Die Seite vollständig responsiv für Smartphone, Tablet und Desktop umgesetzt.',
        'Die Zielgruppe klar gezeigt, mit dem Kiosk und chinesischsprachigen Bildschirmen im Hero.',
        'Farbschema und Layout auf das Grün des gelieferten Logos abgestimmt.',
        'Fünf klare Gründe für Verkäufer in einem kräftigen grünen Band aufgelistet.',
        'Eine Checkliste „Erste Schritte“ ergänzt, an der Verkäufer auf einen Blick sehen, ob sie infrage kommen.',
        'Handlungsaufforderungen „Kontakt aufnehmen“ und einen klaren Kontaktbereich platziert.',
      ],
    },
  },
  {
    slug: 'helpdesk-ticketing-platform',
    year: '2018',
    stack: ['Next.js', 'NestJS', 'Prisma', 'PostgreSQL'],
    cover: '/projects/helpdesk-ticketing-platform/thumbnail.webp',
    images: ['/projects/helpdesk-ticketing-platform/homepage.webp'],
    en: {
      title: 'Helpdesk ticketing platform — SaaS web application',
      category: 'SaaS web application',
      summary:
        'I designed and built a helpdesk ticketing platform for small businesses, turning a mid-fidelity prototype into a finished, full-fidelity product.',
      description: [
        'The client was launching a helpdesk ticketing platform for small business owners, in the same space as tools like Zendesk, Freshdesk and HappyFox. They already had a mid-fidelity prototype and needed someone to turn it into the real product, with a clean interface and a working back end.',
        'The work centred on four key screens: the main dashboard, the list of all tickets, the view of a single ticket and the contacts page. I chose the colour palette and typography myself and designed them as a calm, easy-to-scan interface: a dark side navigation, a bright blue for main actions, a soft green for the "New ticket" button, and plenty of white space around the data.',
        'The contacts page in the picture shows how it works in practice. Each contact has a profile with their details and company, a list of their tickets with state, group, agent and priority, a notes tab, and tags and quick actions at the top. I then built the platform behind the design, with a Next.js front end and a NestJS API on top of PostgreSQL, accessed through Prisma.',
      ],
      role: 'Freelance web designer and full-stack developer',
      highlights: [
        'Turned a mid-fidelity prototype into a full-fidelity design for the dashboard, all tickets, single ticket and contacts screens.',
        'Chose the colours and typography for a clean, modern SaaS look aimed at small business owners.',
        'Designed a dark side navigation with clear sections for tickets, contacts, settings and billing.',
        'Built a contact profile with ticket history, notes, tags and quick actions such as a new ticket or a note.',
        'Showed ticket state, group, agent and priority in a table that is easy to scan.',
        'Built the front end with Next.js and the back end with NestJS.',
        'Used Prisma and PostgreSQL for the data layer.',
      ],
    },
    de: {
      title: 'Helpdesk-Ticketsystem — SaaS-Webanwendung',
      category: 'SaaS-Webanwendung',
      summary:
        'Ich habe ein Helpdesk-Ticketsystem für kleine Unternehmen gestaltet und entwickelt und dabei einen Prototyp mittlerer Detailtiefe in ein fertiges Produkt mit voller Detailtreue verwandelt.',
      description: [
        'Der Kunde wollte ein Helpdesk-Ticketsystem für Inhaber kleiner Unternehmen auf den Markt bringen, im selben Bereich wie Tools wie Zendesk, Freshdesk und HappyFox. Es gab bereits einen Prototyp mittlerer Detailtiefe, und es fehlte jemand, der daraus das echte Produkt macht, mit einer klaren Oberfläche und einem funktionierenden Backend.',
        'Im Mittelpunkt standen vier zentrale Ansichten: das Haupt-Dashboard, die Liste aller Tickets, die Ansicht eines einzelnen Tickets und die Kontaktseite. Farbpalette und Typografie habe ich selbst gewählt und als ruhige, leicht erfassbare Oberfläche gestaltet: eine dunkle Seitennavigation, ein helles Blau für Hauptaktionen, ein sanftes Grün für den Button „Neues Ticket“ und viel Weißraum um die Daten.',
        'Die Kontaktseite im Bild zeigt, wie das in der Praxis aussieht. Jeder Kontakt hat ein Profil mit seinen Daten und dem Unternehmen, eine Liste seiner Tickets mit Status, Gruppe, Bearbeiter und Priorität, einen Tab für Notizen sowie Tags und Schnellaktionen am oberen Rand. Anschließend habe ich die Plattform hinter dem Design gebaut, mit einem Next.js-Frontend und einer NestJS-API auf PostgreSQL, angebunden über Prisma.',
      ],
      role: 'Freiberuflicher Webdesigner und Full-Stack-Entwickler',
      highlights: [
        'Einen Prototyp mittlerer Detailtiefe in ein vollständiges Design für Dashboard, alle Tickets, einzelnes Ticket und Kontakte überführt.',
        'Farben und Typografie für einen klaren, modernen SaaS-Look für Inhaber kleiner Unternehmen gewählt.',
        'Eine dunkle Seitennavigation mit klaren Bereichen für Tickets, Kontakte, Einstellungen und Abrechnung gestaltet.',
        'Ein Kontaktprofil mit Ticketverlauf, Notizen, Tags und Schnellaktionen wie neuem Ticket oder Notiz umgesetzt.',
        'Ticketstatus, Gruppe, Bearbeiter und Priorität in einer übersichtlichen Tabelle dargestellt.',
        'Das Frontend mit Next.js und das Backend mit NestJS gebaut.',
        'Prisma und PostgreSQL für die Datenschicht eingesetzt.',
      ],
    },
  },
  {
    slug: 'custom-furniture-website',
    year: '2018',
    stack: ['PHP', 'Laravel', 'MySQL'],
    cover: '/projects/custom-furniture-website/thumbnail.webp',
    images: ['/projects/custom-furniture-website/homepage.webp'],
    en: {
      title: 'Custom furniture workshop — Business website',
      category: 'Business website',
      summary:
        'I designed and built a simple, clean website for a custom furniture, architectural millwork and kitchen cabinetry workshop.',
      description: [
        'The client runs a custom workshop that makes furniture, architectural millwork and kitchen cabinetry. Their customers range from homeowners to hotels and restaurants, and from interior designers and architects to contractors. They wanted a website that is simple and clean and lets the quality of the work speak for itself.',
        'The brief called for a site of five or more pages, designed and coded from scratch, with a calm look based on a site the client liked. I kept the layout light and let large photos carry the page: a full-width hero with a kitchen they built, a short "Who we are" introduction, and a "Benefits" section that lists the main services, such as upholstery and re-upholstery, made-to-order sofas, chairs and stools, and seating for restaurants, bars and banquets.',
        'A muted plum accent ties the page together. A "What we do" band explains the markets they serve and leads to a "Request a free design consultation" button. Below it, a photo gallery shows finished pieces, and cards for wood, metal and brass describe the materials. A closing quote about quality and a dark footer with clear contact links finish the page.',
      ],
      role: 'Freelance web designer and developer',
      highlights: [
        'Designed and built the whole site with PHP, Laravel and MySQL, so the client can manage it themselves.',
        'Kept the design simple and clean, with large photos and plenty of white space.',
        'Structured the site around the client\'s markets: residential, commercial, hospitality, designers, architects and contractors.',
        'Added a photo gallery of finished pieces with a "View more" button.',
        'Presented wood, metal and brass as clear material cards.',
        'Placed a "Request a free design consultation" button to bring in enquiries.',
        'Built a clear navigation and footer with links to all main pages.',
      ],
    },
    de: {
      title: 'Werkstatt für Sondermöbel — Unternehmenswebsite',
      category: 'Unternehmenswebsite',
      summary:
        'Ich habe eine schlichte, klare Website für eine Werkstatt für maßgefertigte Möbel, Innenausbau und Küchenschränke gestaltet und entwickelt.',
      description: [
        'Der Kunde betreibt eine Werkstatt, die Möbel, Innenausbau und Küchenschränke nach Maß fertigt. Zu den Kunden zählen Privatleute ebenso wie Hotels und Restaurants, Innenarchitekten, Architekten und Bauunternehmer. Gewünscht war eine schlichte, klare Website, bei der die Qualität der Arbeit für sich spricht.',
        'Die Vorgabe waren fünf oder mehr Seiten, von Grund auf gestaltet und programmiert, mit einem ruhigen Look nach dem Vorbild einer Website, die dem Kunden gefällt. Ich habe das Layout leicht gehalten und große Fotos wirken lassen: ein Hero in voller Breite mit einer selbst gebauten Küche, eine kurze Einleitung „Wer wir sind“ und ein Bereich „Vorteile“, der die wichtigsten Leistungen auflistet, etwa Polsterei und Neupolsterung, Sofas, Stühle und Hocker nach Maß sowie Sitzmöbel für Restaurants, Bars und Bankette.',
        'Ein gedämpfter Beerenton verbindet die Seite. Ein Band „Was wir tun“ erklärt die bedienten Märkte und führt zu einem Button „Kostenlose Designberatung anfragen“. Darunter zeigt eine Fotogalerie fertige Stücke, und Karten für Holz, Metall und Messing beschreiben die Materialien. Ein Schlusszitat über Qualität und ein dunkler Footer mit klaren Kontaktlinks runden die Seite ab.',
      ],
      role: 'Freiberuflicher Webdesigner und Entwickler',
      highlights: [
        'Die gesamte Website mit PHP, Laravel und MySQL gestaltet und gebaut, sodass der Kunde sie selbst pflegen kann.',
        'Das Design schlicht und klar gehalten, mit großen Fotos und viel Weißraum.',
        'Die Struktur an den Märkten des Kunden ausgerichtet: Privat, Gewerbe, Gastronomie und Hotellerie, Designer, Architekten und Bauunternehmer.',
        'Eine Fotogalerie fertiger Stücke mit Button „Mehr anzeigen“ ergänzt.',
        'Holz, Metall und Messing als übersichtliche Materialkarten dargestellt.',
        'Einen Button „Kostenlose Designberatung anfragen“ platziert, um Anfragen zu gewinnen.',
        'Eine klare Navigation und einen Footer mit Links zu allen Hauptseiten gebaut.',
      ],
    },
  },
  {
    slug: 'agriculture-webshop',
    year: '2018',
    stack: ['PHP', 'Laravel', 'MySQL'],
    cover: '/projects/agriculture-webshop/thumbnail.webp',
    images: ['/projects/agriculture-webshop/homepage.webp'],
    en: {
      title: 'Agriculture webshop — Redesign',
      category: 'E-commerce',
      summary:
        'I redesigned and rebuilt a webshop for animal-health and crop products, with a modern look made to sell more and win new customers.',
      description: [
        'The client is a chemical company that develops and produces liquids, including cleaning products and products for animal and crop health. Each area has its own webshop. They had just redesigned their main company website and wanted the agriculture webshop to get the same modern, professional look, in matching colours, with the goal of selling more and attracting new clients.',
        'I redesigned the shop as five clear pages and built it with Laravel, PHP and MySQL. The home page opens with a large farm photo and a single "Shop now" button, then introduces the company and shows what it sells in four rounded green tiles: cattle, pig, poultry and crop products. A tabbed product slider lets visitors browse by animal or crop, and a best-selling section highlights the products that sell most.',
        'Natural green and a bright orange for buttons keep the page fresh and make the next step obvious. A circular diagram explains the company\'s approach to animal health, and a footer with a newsletter sign-up, shop links and accepted payment methods completes the shop. The header carries search, account, wishlist, login, checkout and a basket counter, plus a language switch.',
      ],
      role: 'Freelance web designer and developer',
      highlights: [
        'Redesigned the webshop with a modern, professional look that matches the client\'s main website.',
        'Built the shop with Laravel, PHP and MySQL.',
        'Organised the products by category (cattle, pig, poultry and crop) with tabs and a slider.',
        'Added a best-selling section and clear "Shop now" buttons to drive sales.',
        'Put search, account, wishlist, basket and a language switch in the header.',
        'Explained the company\'s approach with an easy-to-read circular diagram.',
        'Added a newsletter sign-up and accepted payment methods in the footer.',
      ],
    },
    de: {
      title: 'Agrar-Webshop — Redesign',
      category: 'E-Commerce',
      summary:
        'Ich habe einen Webshop für Tiergesundheits- und Pflanzenprodukte neu gestaltet und gebaut, mit einem modernen Look, der mehr verkaufen und neue Kunden gewinnen soll.',
      description: [
        'Der Kunde ist ein Chemieunternehmen, das Flüssigkeiten entwickelt und herstellt, darunter Reinigungsprodukte und Produkte für die Gesundheit von Tieren und Pflanzen. Jeder Bereich hat einen eigenen Webshop. Die Hauptwebsite war gerade neu gestaltet worden, und der Agrar-Webshop sollte denselben modernen, professionellen Look in passenden Farben bekommen, mit dem Ziel, mehr zu verkaufen und neue Kunden zu gewinnen.',
        'Ich habe den Shop als fünf klare Seiten neu gestaltet und mit Laravel, PHP und MySQL gebaut. Die Startseite beginnt mit einem großen Foto vom Hof und einem einzigen Button „Jetzt einkaufen“, stellt dann das Unternehmen vor und zeigt in vier runden grünen Kacheln, was verkauft wird: Rinder-, Schweine-, Geflügel- und Pflanzenprodukte. Ein Produktslider mit Tabs lässt Besucher nach Tier oder Kultur stöbern, und ein Bereich „Bestseller“ hebt die meistverkauften Produkte hervor.',
        'Naturgrün und ein leuchtendes Orange für Buttons halten die Seite frisch und machen den nächsten Schritt klar. Ein kreisförmiges Diagramm erklärt den Ansatz des Unternehmens bei der Tiergesundheit, und ein Footer mit Newsletter-Anmeldung, Shop-Links und akzeptierten Zahlungsarten rundet den Shop ab. Im Header sitzen Suche, Konto, Wunschliste, Login, Kasse und ein Warenkorbzähler, dazu ein Sprachumschalter.',
      ],
      role: 'Freiberuflicher Webdesigner und Entwickler',
      highlights: [
        'Den Webshop mit einem modernen, professionellen Look neu gestaltet, passend zur Hauptwebsite des Kunden.',
        'Den Shop mit Laravel, PHP und MySQL gebaut.',
        'Die Produkte nach Kategorie (Rind, Schwein, Geflügel und Pflanzen) mit Tabs und Slider geordnet.',
        'Einen Bereich „Bestseller“ und klare Buttons „Jetzt einkaufen“ ergänzt, um den Verkauf zu fördern.',
        'Suche, Konto, Wunschliste, Warenkorb und einen Sprachumschalter in den Header gesetzt.',
        'Den Ansatz des Unternehmens mit einem leicht lesbaren Kreisdiagramm erklärt.',
        'Newsletter-Anmeldung und akzeptierte Zahlungsarten im Footer ergänzt.',
      ],
    },
  },
  {
    slug: 'mining-company-website',
    year: '2019',
    stack: ['React', 'Express.js', 'MongoDB'],
    cover: '/projects/mining-company-website/thumbnail.webp',
    images: ['/projects/mining-company-website/homepage.webp'],
    en: {
      title: 'Copper mining company — Investor website',
      category: 'Corporate website',
      summary:
        'I designed and built a website for a copper-focused mining company that is looking for financing and for partners among small mines.',
      description: [
        'The client is a mining company that wants to buy neglected, under-capitalised copper operations and turn them into professional ones. To do that, it needs to reach investment companies and mining professionals. The site had to give the key facts about the property they are raising money for, introduce the owners and management, present the current opportunities and the value they add, and offer a clear way to get in touch.',
        'I designed it as a four-page site with a serious, industrial look: dark photography from real mining work, strong black and white contrast, and a single red-orange accent that guides the eye to the calls to action. The opening section explains the business model in one sentence and a short list of targets, followed by three opportunity cards that set out the base case and two growth cases, so an investor can compare them at a glance.',
        'A "Our solution" section shows the value-add idea as a simple equation of icons, a team section introduces the management, and a news and events section keeps the site current. The site is built with React on the front end and Express.js and MongoDB behind it, so the client can update opportunities and events without a developer.',
      ],
      role: 'Freelance web designer and developer',
      highlights: [
        'Designed and built a four-page investor website: Home, About, Current Opportunities and Contact.',
        'Explained the business model and targets in a short, scannable opening section.',
        'Set out three investment cases as side-by-side cards so they are easy to compare.',
        'Showed the value-add proposition as a simple icon equation.',
        'Added a management team section and a news and events area.',
        'Added a newsletter sign-up and clear "Contact us" and "Get more info" buttons.',
        'Built the front end with React and the back end with Express.js and MongoDB.',
      ],
    },
    de: {
      title: 'Kupferbergbau-Unternehmen — Investoren-Website',
      category: 'Unternehmenswebsite',
      summary:
        'Ich habe eine Website für ein auf Kupfer spezialisiertes Bergbauunternehmen gestaltet und gebaut, das Finanzierung und Partner unter kleinen Minen sucht.',
      description: [
        'Der Kunde ist ein Bergbauunternehmen, das vernachlässigte, unterfinanzierte Kupferbetriebe übernehmen und in professionelle Betriebe verwandeln will. Dafür muss es Investmentgesellschaften und Bergbaufachleute erreichen. Die Seite sollte die wichtigsten Fakten zum Objekt zeigen, für das Kapital gesucht wird, die Eigentümer und das Management vorstellen, die aktuellen Chancen und den geschaffenen Mehrwert darstellen und einen klaren Weg zur Kontaktaufnahme bieten.',
        'Ich habe sie als vierseitige Website mit ernstem, industriellem Look gestaltet: dunkle Fotografie aus echter Bergbauarbeit, starke Schwarz-Weiß-Kontraste und ein einziger rot-oranger Akzent, der den Blick zu den Handlungsaufforderungen führt. Der Einstieg erklärt das Geschäftsmodell in einem Satz und einer kurzen Zielliste, danach stellen drei Chancenkarten den Basisfall und zwei Wachstumsfälle dar, sodass Investoren sie auf einen Blick vergleichen können.',
        'Ein Bereich „Unsere Lösung“ zeigt die Mehrwert-Idee als einfache Gleichung aus Icons, ein Teambereich stellt das Management vor, und ein Bereich für News und Events hält die Seite aktuell. Die Seite ist mit React im Frontend und Express.js und MongoDB dahinter gebaut, sodass der Kunde Chancen und Events ohne Entwickler pflegen kann.',
      ],
      role: 'Freiberuflicher Webdesigner und Entwickler',
      highlights: [
        'Eine vierseitige Investoren-Website gestaltet und gebaut: Startseite, Über uns, Aktuelle Chancen und Kontakt.',
        'Das Geschäftsmodell und die Ziele in einem kurzen, gut überfliegbaren Einstieg erklärt.',
        'Drei Investitionsfälle als nebeneinander stehende Karten dargestellt, damit sie leicht vergleichbar sind.',
        'Das Mehrwert-Angebot als einfache Icon-Gleichung gezeigt.',
        'Einen Bereich für das Management-Team sowie News und Events ergänzt.',
        'Eine Newsletter-Anmeldung und klare Buttons „Kontakt“ und „Mehr Infos“ ergänzt.',
        'Das Frontend mit React und das Backend mit Express.js und MongoDB gebaut.',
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
