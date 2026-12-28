export type Lang = 'en' | 'de';

export interface Job {
  role: string;
  company: string;
  /** Optional link shown on the company line (e.g. a GitHub repo). */
  href?: string;
  dates: string;
  location: string;
  stack: string;
  bullets: string[];
}

export interface School {
  degree: string;
  school: string;
  dates: string;
  location: string;
}

export interface Content {
  subtitle: string;
  intro: string;
  availability: string;
  downloadCv: string;
  email: string;
  experienceTitle: string;
  systemsTitle: string;
  educationTitle: string;
  contactTitle: string;
  contactBody: string;
  footer: string;
  jobs: Job[];
  systems: Job[];
  education: School[];
}

export const content: Record<Lang, Content> = {
  en: {
    subtitle: 'IT Support · System Administration · Full-Stack Developer',
    intro:
      'IT professional with over three years of experience in production environments. I resolve escalated incidents as 2nd-level support, build and maintain full-stack web applications, and I am training for system administration with a Windows Server homelab and the Cisco Networking Academy.',
    availability:
      'Available immediately — on-site, hybrid or remote across Germany & the EU',
    downloadCv: 'Download CV ↓',
    email: 'Email',
    experienceTitle: 'Experience',
    systemsTitle: 'Systems & networking',
    educationTitle: 'Education',
    contactTitle: "Let's talk.",
    contactBody:
      'Open to IT support, application support, system administration and software development roles at German and European companies — on-site, hybrid or remote.',
    footer: '© 2026 MD Zillur Rahman · Dortmund, Germany',
    jobs: [
      {
        role: 'Software Engineer with 2nd-level support',
        company: 'Lingoking GmbH',
        dates: 'Feb 2024 – Sep 2026',
        location: 'Munich (remote)',
        stack:
          'PHP · Symfony · API Platform · PostgreSQL · TypeScript · Vue.js · NEOS · Docker · GitLab · Sentry · Stripe',
        bullets: [
          'Owned 2nd-level technical support: diagnosed and resolved production incidents escalated from first-level support, using PHP logs, Sentry, database queries and browser network analysis.',
          'Fixed invoice and translation downloads that broke after the Symfony 4 → 7.4 upgrade, and duplicate Stripe charges at checkout (order flow rebuilt around a pending order, webhook and idempotency).',
          'Resolved permission errors (access checks in the backend, secured links) and performance problems under load (missing database indexes, N+1 queries).',
          'Contributed to rebuilding the customer-facing and internal applications from scratch, replacing a legacy system with a Symfony/API Platform backend and a Vue.js frontend.',
          'Delivered full-stack features end to end in an engineering team of 7–15 people.',
        ],
      },
      {
        role: 'Software Engineer',
        company: 'Faaren GmbH',
        dates: 'Sep 2023 – Nov 2023',
        location: 'Würzburg (remote)',
        stack: 'PHP · Laravel · MySQL · TypeScript · Vue.js · Docker · Stripe',
        bullets: [
          'Backend team member on the car-subscription platform.',
          'Implemented and integrated UI features in close collaboration with the frontend team.',
        ],
      },
      {
        role: 'Software Engineer',
        company: 'Modoplus GmbH',
        dates: 'Sep 2022 – May 2023',
        location: 'Hamburg (remote)',
        stack:
          'TypeScript · NestJS · tRPC · Next.js · React · Mongoose · Prisma · Zod · Mapbox · Google Cloud · Stripe',
        bullets: [
          'Integrated a secure Stripe payment gateway, enabling online payments in the application for the first time.',
          'Built an advanced search feature with the product owner, improving usability and customer satisfaction.',
          'Implemented complex data-analysis and aggregation features.',
          'Optimised REST APIs with NestJS and adopted tRPC for type-safe, faster client–server communication.',
          'Conducted code reviews and peer reviews to keep code quality high.',
        ],
      },
      {
        role: 'Frontend Software Engineer',
        company: 'Desseinlab',
        dates: 'Jan 2020 – Jun 2021',
        location: 'London, UK',
        stack:
          'TypeScript · JavaScript · React · Vue.js · PHP · Laravel · Express · MySQL · MongoDB',
        bullets: [
          'Improved user experience and engagement by building intuitive graphical interfaces.',
          'Worked across the MERN stack and a range of other technologies.',
          'Streamlined development through code refactoring and thorough documentation.',
        ],
      },
    ],
    systems: [
      {
        role: 'Windows Server homelab',
        company: 'github.com/zillur-rgb/homelab',
        href: 'https://github.com/zillur-rgb/homelab',
        dates: 'Since Dec 2026',
        location: 'Self-directed',
        stack: 'Windows Server 2025 · Windows 11 · VMware Fusion · DHCP · DNS · Active Directory (in progress)',
        bullets: [
          'Installed and configured Windows Server 2025 in VMware Fusion (updates, activation, server name, snapshots).',
          'Built an isolated lab network (192.168.10.0/24) with a static IP for the server.',
          'Set up DHCP and DNS on the server (address scope, forward and reverse zones, A and PTR records) and tested them with a Windows 11 client.',
          'Practised troubleshooting: found and fixed a stopped DHCP service and a wrong DNS server with ipconfig, ping and nslookup.',
          'Fixed the virtual lab network on macOS from the terminal after the VMware interface would not save its settings.',
          'In progress: Active Directory (domain, OUs, users and groups). Next: Group Policy and PowerShell automation.',
        ],
      },
      {
        role: 'Network Technician',
        company: 'Cisco Networking Academy',
        dates: '2026 – present',
        location: 'Online',
        stack: 'TCP/IP · IPv4/IPv6 · Subnetting · DHCP · Device configuration',
        bullets: [
          'Networking Basics: course content completed.',
          'Networking Devices and Initial Configuration: in progress.',
        ],
      },
    ],
    education: [
      {
        degree: 'B.A. in Business Informatics (not completed)',
        school: 'Fachhochschule Südwestfalen',
        dates: '2021 – 2022',
        location: 'Soest, Germany',
      },
      {
        degree: 'B.Sc. in Computer Science & Engineering',
        school: 'North East University Bangladesh',
        dates: '2015 – 2019',
        location: 'Sylhet, Bangladesh',
      },
    ],
  },
  de: {
    subtitle: 'IT-Support · Systemadministration · Full-Stack-Entwickler',
    intro:
      'IT-Fachkraft mit über drei Jahren Erfahrung in Produktivumgebungen. Ich löse eskalierte Störungen im 2nd-Level-Support, entwickle und betreue Full-Stack-Webanwendungen und bilde mich mit einem Windows-Server-Homelab und der Cisco Networking Academy zur Systemadministration weiter.',
    availability:
      'Ab sofort verfügbar — vor Ort, hybrid oder remote in Deutschland & der EU',
    downloadCv: 'Lebenslauf ↓',
    email: 'E-Mail',
    experienceTitle: 'Berufserfahrung',
    systemsTitle: 'Systeme & Netzwerk',
    educationTitle: 'Ausbildung',
    contactTitle: 'Lassen Sie uns sprechen.',
    contactBody:
      'Offen für Stellen im IT-Support, Application Support, in der Systemadministration und in der Softwareentwicklung bei deutschen und europäischen Unternehmen — vor Ort, hybrid oder remote.',
    footer: '© 2026 MD Zillur Rahman · Dortmund, Deutschland',
    jobs: [
      {
        role: 'Softwareentwickler mit 2nd-Level-Support',
        company: 'Lingoking GmbH',
        dates: 'Feb. 2024 – Sep. 2026',
        location: 'München (remote)',
        stack:
          'PHP · Symfony · API Platform · PostgreSQL · TypeScript · Vue.js · NEOS · Docker · GitLab · Sentry · Stripe',
        bullets: [
          'Verantwortung für den 2nd-Level-Technical-Support: Diagnose und Lösung von Produktionsstörungen, die vom First-Level-Support eskaliert wurden, mit PHP-Logs, Sentry, Datenbankabfragen und Browser-Netzwerkanalyse.',
          'Nach dem Upgrade von Symfony 4 auf 7.4 defekte Downloads von Rechnungen und Übersetzungen behoben sowie doppelte Stripe-Abbuchungen im Checkout (Bestellablauf auf ausstehende Bestellung, Webhook und Idempotenz umgestellt).',
          'Berechtigungsfehler behoben (Zugriffsprüfung im Backend, abgesicherte Links) und Performance-Probleme unter Last beseitigt (fehlende Datenbank-Indizes, N+1-Abfragen).',
          'Mitwirkung am Neubau der Kunden- und der internen Anwendung von Grund auf: Ablösung eines Legacy-Systems durch ein Symfony-/API-Platform-Backend und ein Vue.js-Frontend.',
          'Umsetzung von Full-Stack-Features end-to-end in einem Engineering-Team mit 7–15 Personen.',
        ],
      },
      {
        role: 'Softwareentwickler',
        company: 'Faaren GmbH',
        dates: 'Sep. 2023 – Nov. 2023',
        location: 'Würzburg (remote)',
        stack: 'PHP · Laravel · MySQL · TypeScript · Vue.js · Docker · Stripe',
        bullets: [
          'Mitglied des Backend-Teams der Auto-Abo-Plattform.',
          'Implementierung und Integration von UI-Features in enger Zusammenarbeit mit dem Frontend-Team.',
        ],
      },
      {
        role: 'Softwareentwickler',
        company: 'Modoplus GmbH',
        dates: 'Sep. 2022 – Mai 2023',
        location: 'Hamburg (remote)',
        stack:
          'TypeScript · NestJS · tRPC · Next.js · React · Mongoose · Prisma · Zod · Mapbox · Google Cloud · Stripe',
        bullets: [
          'Integration eines sicheren Stripe-Payment-Gateways — erstmals Online-Zahlungen in der Anwendung ermöglicht.',
          'Entwicklung einer erweiterten Suchfunktion gemeinsam mit dem Product Owner — für bessere Usability und Kundenzufriedenheit.',
          'Implementierung komplexer Datenanalyse- und Aggregationsfunktionen.',
          'Optimierung von REST-APIs mit NestJS und Einführung von tRPC für typsichere, schnellere Client-Server-Kommunikation.',
          'Code-Reviews und Peer-Reviews zur Sicherung der Codequalität.',
        ],
      },
      {
        role: 'Frontend-Softwareentwickler',
        company: 'Desseinlab',
        dates: 'Jan. 2020 – Juni 2021',
        location: 'London, Großbritannien',
        stack:
          'TypeScript · JavaScript · React · Vue.js · PHP · Laravel · Express · MySQL · MongoDB',
        bullets: [
          'Verbesserung von User Experience und Engagement durch intuitive grafische Oberflächen.',
          'Arbeit mit dem MERN-Stack und weiteren Technologien.',
          'Effizientere Entwicklung durch Code-Refactoring und gründliche Dokumentation.',
        ],
      },
    ],
    systems: [
      {
        role: 'Windows-Server-Homelab',
        company: 'github.com/zillur-rgb/homelab',
        href: 'https://github.com/zillur-rgb/homelab',
        dates: 'seit Dez. 2026',
        location: 'Eigenständig',
        stack: 'Windows Server 2025 · Windows 11 · VMware Fusion · DHCP · DNS · Active Directory (in Arbeit)',
        bullets: [
          'Installation und Grundkonfiguration von Windows Server 2025 in VMware Fusion (Updates, Aktivierung, Servername, Snapshots).',
          'Aufbau eines isolierten Labornetzes (192.168.10.0/24) mit statischer IP für den Server.',
          'DHCP und DNS auf dem Server eingerichtet (Adressbereich, Forward- und Reverse-Zone, A- und PTR-Einträge) und mit einem Windows-11-Client getestet.',
          'Fehlersuche geübt: gestoppten DHCP-Dienst und falschen DNS-Server mit ipconfig, ping und nslookup erkannt und behoben.',
          'Das virtuelle Labornetz unter macOS per Terminal repariert, nachdem die VMware-Oberfläche die Einstellungen nicht speicherte.',
          'In Arbeit: Active Directory (Domäne, OUs, Benutzer und Gruppen). Als Nächstes: Gruppenrichtlinien und PowerShell-Automatisierung.',
        ],
      },
      {
        role: 'Network Technician',
        company: 'Cisco Networking Academy',
        dates: '2026 – heute',
        location: 'Online',
        stack: 'TCP/IP · IPv4/IPv6 · Subnetting · DHCP · Gerätekonfiguration',
        bullets: [
          'Networking Basics: Kursinhalte abgeschlossen.',
          'Networking Devices and Initial Configuration: in Arbeit.',
        ],
      },
    ],
    education: [
      {
        degree: 'B.A. Wirtschaftsinformatik (ohne Abschluss)',
        school: 'Fachhochschule Südwestfalen',
        dates: '2021 – 2022',
        location: 'Soest, Deutschland',
      },
      {
        degree: 'B.Sc. Informatik & Ingenieurwesen',
        school: 'North East University Bangladesh',
        dates: '2015 – 2019',
        location: 'Sylhet, Bangladesch',
      },
    ],
  },
};
