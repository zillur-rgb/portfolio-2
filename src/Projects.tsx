import type { CSSProperties, ReactNode } from 'react';
import { useEffect, useRef, useState } from 'react';
import type { Lang } from './data';
import { projects, projectsUi, type Project } from './projects';
import { Link } from './router';
import './projects.css';

const EMAIL = 'zillurdeu@gmail.com';

const styles = {
  page: {
    minHeight: '100vh',
    background: 'var(--bg)',
    color: 'var(--ink)',
    transition: 'background 0.3s ease, color 0.3s ease',
    fontFamily: "'Archivo', sans-serif",
    fontSize: 16,
    lineHeight: 1.6,
  },
  main: {
    maxWidth: 880,
    margin: '0 auto',
    padding: '32px 28px 96px 28px',
    display: 'flex',
    flexDirection: 'column',
    gap: 48,
  },
  topBar: {
    display: 'flex',
    alignItems: 'center',
    justifyContent: 'space-between',
    gap: 16,
  },
  h1: {
    margin: 0,
    fontFamily: "'Newsreader', serif",
    fontWeight: 500,
    fontSize: 42,
    lineHeight: 1.12,
    letterSpacing: '-0.01em',
    textWrap: 'balance',
  },
  lead: {
    margin: 0,
    fontFamily: "'Newsreader', serif",
    fontSize: 22,
    lineHeight: 1.5,
    color: 'var(--body)',
    textWrap: 'pretty',
    maxWidth: 680,
  },
  h2: {
    margin: 0,
    fontSize: 13,
    fontWeight: 600,
    letterSpacing: '0.14em',
    textTransform: 'uppercase',
    color: 'var(--muted)',
    borderBottom: '1px solid var(--line)',
    paddingBottom: 14,
  },
  btnPrimary: {
    display: 'inline-flex',
    alignItems: 'center',
    gap: 8,
    background: 'var(--accent)',
    color: 'var(--on-accent)',
    textDecoration: 'none',
    fontWeight: 500,
    fontSize: 15,
    padding: '11px 20px',
    borderRadius: 999,
  },
  btnOutline: {
    color: 'var(--ink)',
    textDecoration: 'none',
    fontSize: 15,
    fontWeight: 500,
    padding: '11px 16px',
    borderRadius: 999,
    border: '1px solid var(--border)',
  },
  meta: {
    margin: 0,
    fontFamily: 'var(--mono)',
    fontSize: 12.5,
    color: 'var(--faint)',
    display: 'flex',
    alignItems: 'center',
    flexWrap: 'wrap',
    gap: 10,
  },
  chips: { display: 'flex', flexWrap: 'wrap', gap: 8 },
} satisfies Record<string, CSSProperties>;

/* ---------- shared settings (same localStorage keys as the home page) ---------- */

function useSettings() {
  const [lang, setLang] = useState<Lang>(() => {
    const saved = localStorage.getItem('lang');
    if (saved === 'en' || saved === 'de') return saved;
    return navigator.language.toLowerCase().startsWith('de') ? 'de' : 'en';
  });
  const [theme, setTheme] = useState<'light' | 'dark'>(() => {
    const saved = localStorage.getItem('theme');
    if (saved === 'light' || saved === 'dark') return saved;
    return window.matchMedia('(prefers-color-scheme: dark)').matches
      ? 'dark'
      : 'light';
  });

  useEffect(() => {
    localStorage.setItem('lang', lang);
    document.documentElement.lang = lang;
  }, [lang]);

  useEffect(() => {
    localStorage.setItem('theme', theme);
    document.documentElement.dataset.theme = theme;
  }, [theme]);

  return { lang, setLang, theme, setTheme };
}

function usePageTitle(title: string) {
  useEffect(() => {
    const previous = document.title;
    document.title = title;
    return () => {
      document.title = previous;
    };
  }, [title]);
}

function useReveal<T extends HTMLElement>() {
  const ref = useRef<T | null>(null);
  const [shown, setShown] = useState(false);

  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) {
      setShown(true);
      return;
    }
    const obs = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setShown(true);
          obs.disconnect();
        }
      },
      { threshold: 0.08 },
    );
    obs.observe(el);
    return () => obs.disconnect();
  }, []);

  return { ref, className: shown ? 'reveal shown' : 'reveal' };
}

function Reveal({ children }: { children: ReactNode }) {
  const r = useReveal<HTMLDivElement>();
  return (
    <div ref={r.ref} className={r.className}>
      {children}
    </div>
  );
}

/* ---------- header controls ---------- */

function Controls({
  lang,
  setLang,
  theme,
  setTheme,
}: ReturnType<typeof useSettings>) {
  return (
    <div style={{ display: 'flex', alignItems: 'center', gap: 10 }}>
      <button
        onClick={() => setTheme(theme === 'dark' ? 'light' : 'dark')}
        aria-label="Toggle dark mode"
        className="theme-btn"
        style={{
          width: 34,
          height: 34,
          borderRadius: '50%',
          border: '1px solid var(--border)',
          background: 'transparent',
          color: 'var(--muted)',
          cursor: 'pointer',
          fontSize: 15,
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'center',
          padding: 0,
        }}
      >
        {theme === 'dark' ? '☀' : '☾'}
      </button>
      <div
        style={{
          display: 'flex',
          border: '1px solid var(--border)',
          borderRadius: 999,
          padding: 3,
          gap: 2,
        }}
        role="group"
        aria-label="Language"
      >
        {(['en', 'de'] as const).map((l) => (
          <button
            key={l}
            onClick={() => setLang(l)}
            aria-pressed={lang === l}
            style={{
              border: 'none',
              cursor: 'pointer',
              fontFamily: 'inherit',
              fontSize: 13,
              fontWeight: 600,
              letterSpacing: '0.04em',
              padding: '5px 12px',
              borderRadius: 999,
              background: lang === l ? 'var(--ink)' : 'transparent',
              color: lang === l ? 'var(--bg)' : 'var(--muted)',
            }}
          >
            {l.toUpperCase()}
          </button>
        ))}
      </div>
    </div>
  );
}

/* ---------- browser-frame screenshot ---------- */

function Shot({
  src,
  alt,
  url,
  crop,
  placeholder,
}: {
  src?: string;
  alt: string;
  url?: string;
  crop?: boolean;
  placeholder?: string;
}) {
  const [failed, setFailed] = useState(false);
  const hasImage = Boolean(src) && !failed;

  // No image and nothing to show in its place: render nothing.
  if (!hasImage && !placeholder) return null;

  return (
    <div className={crop ? 'shot crop' : 'shot'}>
      <div className="shot-bar" aria-hidden="true">
        <i />
        <i />
        <i />
        {url && <span className="shot-url">{url}</span>}
      </div>
      {hasImage ? (
        <img
          src={src}
          alt={alt}
          loading="lazy"
          onError={() => setFailed(true)}
        />
      ) : (
        <div className="shot-ph">{placeholder}</div>
      )}
    </div>
  );
}

function hostOf(url?: string): string | undefined {
  if (!url) return undefined;
  try {
    return new URL(url).host;
  } catch {
    return undefined;
  }
}

/* ---------- list page: /projects ---------- */

function ProjectCard({ project, lang }: { project: Project; lang: Lang }) {
  const t = project[lang];
  const ui = projectsUi[lang];

  return (
    <Link
      to={`/projects/${project.slug}`}
      className="proj-card"
      aria-label={`${ui.viewProject}: ${t.title}`}
    >
      <Shot
        src={project.cover ?? project.images?.[0]}
        alt={t.title}
        url={hostOf(project.liveUrl)}
        crop
        placeholder={project.sample ? ui.noScreenshot : undefined}
      />
      <div
        style={{
          padding: '22px 24px 24px',
          display: 'flex',
          flexDirection: 'column',
          gap: 12,
        }}
      >
        <p style={styles.meta}>
          <span>{t.category}</span>
          <span aria-hidden="true">·</span>
          <span>{project.year}</span>
          {project.sample && <span className="badge-sample">{ui.sample}</span>}
        </p>
        <h2
          style={{
            margin: 0,
            fontFamily: "'Newsreader', serif",
            fontSize: 28,
            fontWeight: 500,
            lineHeight: 1.2,
          }}
        >
          {t.title}
        </h2>
        <p
          style={{
            margin: 0,
            fontSize: 16,
            color: 'var(--body)',
            textWrap: 'pretty',
          }}
        >
          {t.summary}
        </p>
        {project.stack.length > 0 && (
          <div style={styles.chips}>
            {project.stack.map((s) => (
              <span key={s} className="chip">
                {s}
              </span>
            ))}
          </div>
        )}
        <span
          style={{
            marginTop: 4,
            fontSize: 15,
            fontWeight: 600,
            color: 'var(--accent)',
          }}
        >
          {ui.viewProject} <span className="arrow">→</span>
        </span>
      </div>
    </Link>
  );
}

export function ProjectsPage() {
  const settings = useSettings();
  const { lang } = settings;
  const ui = projectsUi[lang];
  usePageTitle(`${ui.pageTitle} — MD Zillur Rahman`);

  return (
    <div style={styles.page}>
      <main style={styles.main}>
        <div style={styles.topBar}>
          <Link to="/" className="proj-back">
            ← {ui.home}
          </Link>
          <Controls {...settings} />
        </div>

        <header
          className="rise"
          style={{ display: 'flex', flexDirection: 'column', gap: 16 }}
        >
          <h1 style={styles.h1}>{ui.pageTitle}</h1>
          <p style={styles.lead}>{ui.intro}</p>
        </header>

        <section
          style={{ display: 'flex', flexDirection: 'column', gap: 28 }}
          aria-label={ui.pageTitle}
        >
          {projects.length === 0 && (
            <p style={{ color: 'var(--muted)' }}>{ui.empty}</p>
          )}
          {projects.map((p) => (
            <Reveal key={p.slug}>
              <ProjectCard project={p} lang={lang} />
            </Reveal>
          ))}
        </section>

        <Cta lang={lang} />
      </main>
    </div>
  );
}

function Cta({ lang }: { lang: Lang }) {
  const ui = projectsUi[lang];
  return (
    <section
      style={{
        display: 'flex',
        flexDirection: 'column',
        gap: 14,
        borderTop: '1px solid var(--line)',
        paddingTop: 40,
      }}
    >
      <h2
        style={{
          margin: 0,
          fontFamily: "'Newsreader', serif",
          fontSize: 30,
          fontWeight: 500,
        }}
      >
        {ui.ctaTitle}
      </h2>
      <p style={{ margin: 0, color: 'var(--body)', maxWidth: 480 }}>
        {ui.ctaBody}
      </p>
      <div style={{ paddingTop: 4 }}>
        <a
          className="btn-primary"
          href={`mailto:${EMAIL}`}
          style={styles.btnPrimary}
        >
          {EMAIL}
        </a>
      </div>
    </section>
  );
}

/* ---------- detail page: /projects/<slug> ---------- */

export function ProjectDetailPage({ slug }: { slug: string }) {
  const settings = useSettings();
  const { lang } = settings;
  const ui = projectsUi[lang];

  const index = projects.findIndex((p) => p.slug === slug);
  const project = index >= 0 ? projects[index] : undefined;
  const t = project?.[lang];

  usePageTitle(
    t ? `${t.title} — MD Zillur Rahman` : `${ui.notFoundTitle} — MD Zillur Rahman`,
  );

  if (!project || !t) {
    return (
      <div style={styles.page}>
        <main style={styles.main}>
          <div style={styles.topBar}>
            <Link to="/projects" className="proj-back">
              ← {ui.allProjects}
            </Link>
            <Controls {...settings} />
          </div>
          <h1 style={styles.h1}>{ui.notFoundTitle}</h1>
          <p style={styles.lead}>{ui.notFoundBody}</p>
        </main>
      </div>
    );
  }

  const next = projects.length > 1 ? projects[(index + 1) % projects.length] : undefined;
  const images = project.images?.length
    ? project.images
    : project.cover
      ? [project.cover]
      : [];
  const [mainImage, ...moreImages] = images;
  // Short teaser under the title, only if the cover differs from the full screenshot
  const teaser = project.cover && project.cover !== mainImage ? project.cover : undefined;
  const host = hostOf(project.liveUrl);

  return (
    <div style={styles.page}>
      <main style={styles.main}>
        <div style={styles.topBar}>
          <Link to="/projects" className="proj-back">
            ← {ui.allProjects}
          </Link>
          <Controls {...settings} />
        </div>

        <header
          className="rise"
          style={{ display: 'flex', flexDirection: 'column', gap: 18 }}
        >
          <p style={styles.meta}>
            <span>{t.category}</span>
            <span aria-hidden="true">·</span>
            <span>{project.year}</span>
            {project.sample && (
              <span className="badge-sample">{ui.sample}</span>
            )}
          </p>
          <h1 style={styles.h1}>{t.title}</h1>
          <p style={styles.lead}>{t.summary}</p>
          {(project.liveUrl || project.repoUrl) && (
            <div
              style={{
                display: 'flex',
                flexWrap: 'wrap',
                alignItems: 'center',
                gap: 12,
                paddingTop: 4,
              }}
            >
              {project.liveUrl && (
                <a
                  className="btn-primary"
                  href={project.liveUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  style={styles.btnPrimary}
                >
                  {ui.visitSite}
                </a>
              )}
              {project.repoUrl && (
                <a
                  className="btn-outline"
                  href={project.repoUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  style={styles.btnOutline}
                >
                  {ui.viewCode}
                </a>
              )}
            </div>
          )}
        </header>

        {teaser && (
          <Reveal>
            <Shot src={teaser} alt={t.title} url={host} crop />
          </Reveal>
        )}

        <section style={{ display: 'flex', flexDirection: 'column', gap: 20 }}>
          <h2 style={styles.h2}>{ui.about}</h2>
          {t.description.map((para) => (
            <p
              key={para}
              style={{
                margin: 0,
                fontSize: 17,
                color: 'var(--body)',
                maxWidth: 680,
                textWrap: 'pretty',
              }}
            >
              {para}
            </p>
          ))}
        </section>

        {t.highlights.length > 0 && (
          <section
            style={{ display: 'flex', flexDirection: 'column', gap: 20 }}
          >
            <h2 style={styles.h2}>{ui.whatIDid}</h2>
            <ul
              style={{
                margin: 0,
                padding: '0 0 0 18px',
                display: 'flex',
                flexDirection: 'column',
                gap: 8,
                fontSize: 16.5,
                color: 'var(--body)',
                maxWidth: 680,
              }}
            >
              {t.highlights.map((h) => (
                <li key={h} style={{ textWrap: 'pretty' }}>
                  {h}
                </li>
              ))}
            </ul>
          </section>
        )}

        <dl className="facts">
          <dt>{ui.role}</dt>
          <dd>{t.role}</dd>
          <dt>{ui.year}</dt>
          <dd>{project.year}</dd>
          {project.stack.length > 0 && (
            <>
              <dt>{ui.stack}</dt>
              <dd>
                <div style={styles.chips}>
                  {project.stack.map((s) => (
                    <span key={s} className="chip">
                      {s}
                    </span>
                  ))}
                </div>
              </dd>
            </>
          )}
        </dl>

        {(images.length > 0 || project.sample) && (
          <section
            style={{ display: 'flex', flexDirection: 'column', gap: 24 }}
          >
            <h2 style={styles.h2}>{ui.fullSite}</h2>
            <Reveal>
              <Shot
                src={mainImage}
                alt={t.title}
                url={host}
                placeholder={project.sample ? ui.noScreenshot : undefined}
              />
            </Reveal>
            {moreImages.map((src, i) => (
              <Reveal key={src}>
                <Shot src={src} alt={`${t.title} ${i + 2}`} url={host} />
              </Reveal>
            ))}
          </section>
        )}

        {next && (
          <Link to={`/projects/${next.slug}`} className="proj-next">
            <span style={{ ...styles.meta, color: 'var(--muted)' }}>
              {ui.next}
            </span>
            <span
              style={{
                fontFamily: "'Newsreader', serif",
                fontSize: 26,
                fontWeight: 500,
              }}
            >
              {next[lang].title} <span className="arrow">→</span>
            </span>
          </Link>
        )}

        <Cta lang={lang} />
      </main>
    </div>
  );
}
