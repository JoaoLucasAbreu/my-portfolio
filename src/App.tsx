import type { Arc, Marker } from 'cobe'
import { useCallback, useEffect, useMemo, useState } from 'react'
import Globe from './components/Globe'
import StackTree from './components/StackTree'
import { STACK_NAMES } from './components/stackData'
import { CONTENT, EUROPE_OPS, GREETINGS, HOME, LANGS, LINKS, SPOKEN, TRIPS, type Lang } from './i18n'

const AQUA: [number, number, number] = [0.24, 0.93, 0.8]
const WHITE: [number, number, number] = [0.92, 0.98, 0.96]

const pathOf = (l: Lang) => LANGS.find((x) => x.id === l)!.path

/** Where the site is served from: "/" or e.g. "/my-portfolio/" on GitHub Pages */
const BASE = import.meta.env.BASE_URL

/** Language from the first path segment after BASE: /pt-br, /en, /es, /jp */
function langFromPath(): Lang | null {
  const path = window.location.pathname
  const rest = path.startsWith(BASE) ? path.slice(BASE.length) : path.replace(/^\//, '')
  const seg = rest.split('/')[0]?.toLowerCase() ?? ''
  return LANGS.find((l) => l.path === seg)?.id ?? null
}

/** Used when the URL has no language, e.g. "/": English is the default. */
const DEFAULT_LANG: Lang = 'en'
const fallbackLang = (): Lang => DEFAULT_LANG

function initialLang(): Lang {
  return langFromPath() ?? fallbackLang()
}

function urlFor(l: Lang) {
  return `${BASE}${pathOf(l)}${window.location.search}${window.location.hash}`
}

/* ---------- small hooks ---------- */

function useReveal(dep: unknown) {
  useEffect(() => {
    const els = document.querySelectorAll<HTMLElement>('.reveal:not([data-in])')
    const io = new IntersectionObserver(
      (entries) =>
        entries.forEach((e) => {
          if (e.isIntersecting) {
            e.target.setAttribute('data-in', '')
            io.unobserve(e.target)
          }
        }),
      { threshold: 0.12, rootMargin: '0px 0px -40px 0px' },
    )
    els.forEach((el) => io.observe(el))
    return () => io.disconnect()
  }, [dep])
}

function useCursorGlow() {
  useEffect(() => {
    let raf = 0
    const onMove = (e: PointerEvent) => {
      cancelAnimationFrame(raf)
      raf = requestAnimationFrame(() => {
        document.documentElement.style.setProperty('--mx', `${e.clientX}px`)
        document.documentElement.style.setProperty('--my', `${e.clientY}px`)
      })
    }
    window.addEventListener('pointermove', onMove)
    return () => window.removeEventListener('pointermove', onMove)
  }, [])
}

/** Spotlight + tilt that follows the pointer inside a card. */
function onCardMove(e: React.PointerEvent<HTMLElement>) {
  const r = e.currentTarget.getBoundingClientRect()
  const x = (e.clientX - r.left) / r.width
  const y = (e.clientY - r.top) / r.height
  e.currentTarget.style.setProperty('--cx', `${x * 100}%`)
  e.currentTarget.style.setProperty('--cy', `${y * 100}%`)
  e.currentTarget.style.setProperty('--rx', `${(0.5 - y) * 6}deg`)
  e.currentTarget.style.setProperty('--ry', `${(x - 0.5) * 6}deg`)
}
function onCardLeave(e: React.PointerEvent<HTMLElement>) {
  e.currentTarget.style.setProperty('--rx', '0deg')
  e.currentTarget.style.setProperty('--ry', '0deg')
}

/* ---------- pieces ---------- */

function LangSwitch({ lang, setLang }: { lang: Lang; setLang: (l: Lang) => void }) {
  const idx = LANGS.findIndex((l) => l.id === lang)
  return (
    <div className="lang-switch" role="radiogroup" aria-label="Language" style={{ '--i': idx, '--n': LANGS.length } as React.CSSProperties}>
      <span className="lang-switch__pill" aria-hidden="true" />
      {LANGS.map((l) => (
        <a
          key={l.id}
          href={`/${l.path}`}
          hrefLang={l.locale}
          role="radio"
          aria-checked={l.id === lang}
          title={l.full}
          className={l.id === lang ? 'is-active' : ''}
          onClick={(e) => {
            if (e.metaKey || e.ctrlKey || e.shiftKey || e.button !== 0) return
            e.preventDefault()
            setLang(l.id)
          }}
        >
          {l.label}
        </a>
      ))}
    </div>
  )
}

function Greeting() {
  const [i, setI] = useState(0)
  useEffect(() => {
    const id = setInterval(() => setI((n) => (n + 1) % GREETINGS.length), 2400)
    return () => clearInterval(id)
  }, [])
  const g = GREETINGS[i]
  return (
    <span className="greeting" aria-live="polite">
      <span key={i} lang={g.lang} className="greeting__word">
        {g.text}
      </span>
    </span>
  )
}

function SectionHead({ kicker, title, accent }: { kicker: string; title: string; accent: string }) {
  return (
    <header className="section-head reveal">
      <span className="kicker">{kicker}</span>
      <h2>
        {title} <em>{accent}</em>
      </h2>
    </header>
  )
}

function Icon({ name }: { name: 'arrow' | 'mail' | 'linkedin' | 'github' | 'copy' | 'sound' | 'pin' }) {
  const paths: Record<string, React.ReactNode> = {
    arrow: <path d="M5 12h14M13 6l6 6-6 6" />,
    mail: (
      <>
        <rect x="3" y="5" width="18" height="14" rx="2" />
        <path d="m3 7 9 6 9-6" />
      </>
    ),
    linkedin: (
      <>
        <rect x="3" y="3" width="18" height="18" rx="3" />
        <path d="M8 10v7M8 7v.01M12 17v-4a2 2 0 0 1 4 0v4M12 10v7" />
      </>
    ),
    github: <path d="M9 19c-4 1.5-4-2-6-2.5m12 5v-3.5c0-1 .1-1.4-.5-2 2.8-.3 5.5-1.4 5.5-6a4.6 4.6 0 0 0-1.3-3.2 4.2 4.2 0 0 0-.1-3.2s-1.1-.3-3.5 1.3a12.3 12.3 0 0 0-6.2 0C6.5 2.8 5.4 3.1 5.4 3.1a4.2 4.2 0 0 0-.1 3.2A4.6 4.6 0 0 0 4 9.5c0 4.6 2.7 5.7 5.5 6-.6.6-.6 1.2-.5 2V21" />,
    copy: (
      <>
        <rect x="9" y="9" width="11" height="11" rx="2" />
        <path d="M5 15V5a2 2 0 0 1 2-2h8" />
      </>
    ),
    sound: <path d="M11 5 6 9H3v6h3l5 4V5Zm4.5 3.5a5 5 0 0 1 0 7M18.5 6a8.5 8.5 0 0 1 0 12" />,
    pin: (
      <>
        <path d="M12 21s-7-6.2-7-11.5a7 7 0 0 1 14 0C19 14.8 12 21 12 21Z" />
        <circle cx="12" cy="9.5" r="2.5" />
      </>
    ),
  }
  return (
    <svg className="icon" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
      {paths[name]}
    </svg>
  )
}

/* ---------- app ---------- */

export default function App() {
  const [lang, setLangState] = useState<Lang>(initialLang)
  const t = CONTENT[lang]
  const locale = LANGS.find((l) => l.id === lang)!.locale

  const setLang = useCallback((l: Lang) => {
    setLangState(l)
    if (langFromPath() !== l) window.history.pushState(null, '', urlFor(l))
  }, [])

  /* Keep the URL in step with the language, and follow back/forward. */
  useEffect(() => {
    if (langFromPath() === null) window.history.replaceState(null, '', urlFor(lang))
    const onPop = () => setLangState(langFromPath() ?? fallbackLang())
    window.addEventListener('popstate', onPop)
    return () => window.removeEventListener('popstate', onPop)
    // run once: lang here is the initial language
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [])

  useEffect(() => {
    document.documentElement.lang = locale
  }, [locale])

  useReveal(lang)
  useCursorGlow()

  /* hero globe: home, LATAM on-site, events & work trips, operations in Europe */
  const heroMarkers = useMemo<Marker[]>(
    () => [
      { location: HOME, size: 0.09, color: AQUA },
      ...SPOKEN[2].places.filter((p) => !EUROPE_OPS.some((e) => e.name === p.name)).map((p) => ({ location: p.loc, size: 0.05 })),
      ...TRIPS.map((p) => ({ location: p.loc, size: 0.05, color: WHITE })),
      ...EUROPE_OPS.map((p) => ({ location: p.loc, size: 0.05, color: AQUA })),
    ],
    [],
  )
  const heroArcs = useMemo<Arc[]>(
    () => [
      ...SPOKEN[2].places.filter((p) => !EUROPE_OPS.some((e) => e.name === p.name)).map((p) => ({ from: HOME, to: p.loc })),
      ...TRIPS.map((p) => ({ from: HOME, to: p.loc, color: WHITE })),
      ...EUROPE_OPS.map((p) => ({ from: HOME, to: p.loc, color: AQUA })),
    ],
    [],
  )
  const [photoOk, setPhotoOk] = useState(true)

  /* languages section */
  const [active, setActive] = useState(0)
  const [speaking, setSpeaking] = useState(false)
  const [speechMsg, setSpeechMsg] = useState('')
  const spoken = SPOKEN[active]
  const langMarkers = useMemo<Marker[]>(
    () => [
      { location: HOME, size: 0.06, color: AQUA },
      ...spoken.places.map((p) => ({ location: p.loc, size: 0.08 })),
    ],
    [spoken],
  )
  const langArcs = useMemo<Arc[]>(
    () => spoken.places.filter((p) => p.loc !== HOME && p.name !== 'São Paulo').map((p) => ({ from: HOME, to: p.loc })),
    [spoken],
  )

  const speak = () => {
    setSpeechMsg('')
    if (!('speechSynthesis' in window)) {
      setSpeechMsg(t.langs.noSpeech)
      return
    }
    const synth = window.speechSynthesis
    synth.cancel()
    const u = new SpeechSynthesisUtterance(spoken.phrase)
    u.lang = spoken.speech
    const voice = synth.getVoices().find((v) => v.lang.replace('_', '-').startsWith(spoken.speech.slice(0, 2)))
    if (voice) u.voice = voice
    u.rate = 0.95
    u.onstart = () => setSpeaking(true)
    u.onend = () => setSpeaking(false)
    u.onerror = () => {
      setSpeaking(false)
      setSpeechMsg(t.langs.noSpeech)
    }
    synth.speak(u)
  }

  const selectLanguage = (i: number) => {
    window.speechSynthesis?.cancel()
    setSpeaking(false)
    setSpeechMsg('')
    setActive(i)
  }

  /* experience */
  const [job, setJob] = useState(0)
  const jobItem = t.exp.items[job]

  /* contact */
  const [copied, setCopied] = useState(false)
  const copyEmail = async () => {
    try {
      await navigator.clipboard.writeText(LINKS.email)
      setCopied(true)
      setTimeout(() => setCopied(false), 1800)
    } catch {
      window.location.href = `mailto:${LINKS.email}`
    }
  }

  return (
    <>
      <div className="bg" aria-hidden="true">
        <div className="bg__blob bg__blob--a" />
        <div className="bg__blob bg__blob--b" />
        <div className="bg__blob bg__blob--c" />
        <div className="bg__grid" />
        <div className="bg__grain" />
      </div>
      <div className="cursor-glow" aria-hidden="true" />

      <nav className="nav">
        <a href="#top" className="nav__logo" aria-label="João Lucas">
          <span>JL</span>
          <i />
        </a>
        <div className="nav__links">
          <a href="#about">{t.nav.about}</a>
          <a href="#languages">{t.nav.languages}</a>
          <a href="#experience">{t.nav.experience}</a>
          <a href="#projects">{t.nav.projects}</a>
          <a href="#skills">{t.nav.skills}</a>
          <a href="#contact">{t.nav.contact}</a>
        </div>
        <LangSwitch lang={lang} setLang={setLang} />
      </nav>

      <main id="top">
        {/* HERO */}
        <section className="hero">
          <div className="hero__text">
            <p className="hero__status reveal">
              <span className="dot" /> {t.hero.role}
            </p>
            <h1 className="hero__title reveal">
              <Greeting />
              <span className="hero__suffix">{t.hero.greetingSuffix}</span>
              <span className="hero__name">{t.hero.name}</span>
            </h1>
            <p className="hero__intro reveal">{t.hero.intro}</p>
            <div className="hero__ctas reveal">
              <a href="#contact" className="btn btn--primary">
                {t.hero.ctaPrimary} <Icon name="arrow" />
              </a>
              <a href={LINKS.linkedin} className="btn btn--ghost" target="_blank" rel="noreferrer">
                <Icon name="linkedin" /> LinkedIn
              </a>
            </div>
            <div className="hero__meta reveal">
              <span>
                <Icon name="pin" /> {t.hero.location}
              </span>
              <span className="hero__meta-next">· {t.hero.availability}</span>
            </div>
          </div>

          <div className="hero__globe reveal">
            <div className="globe-wrap">
              <Globe markers={heroMarkers} arcs={heroArcs} start={[-12, -62]} />
            </div>
            <ul className="globe-legend">
              <li>
                <i className="is-home" /> São Paulo
              </li>
              <li>
                <i className="is-latam" /> {t.hero.legendLatam}
              </li>
              <li>
                <i className="is-events" /> {t.hero.legendEvents}
              </li>
              <li>
                <i className="is-next" /> {t.hero.legendEurope}
              </li>
            </ul>
            <p className="globe-hint">{t.hero.globeHint}</p>
          </div>
        </section>

        <section className="stats">
          {t.stats.map((s, i) => (
            <div className="stat reveal" key={i} style={{ '--d': `${i * 80}ms` } as React.CSSProperties}>
              <strong>{s.value}</strong>
              <span>{s.label}</span>
            </div>
          ))}
        </section>

        {/* ABOUT */}
        <section id="about" className="section about">
          <div className="about__photo reveal">
            <div className="photo-frame">
              <div className="photo-frame__inner">
                {photoOk ? (
                  <img src={LINKS.photo} alt={t.about.photoAlt} onError={() => setPhotoOk(false)} />
                ) : (
                  <div className="photo-fallback" title={t.about.photoHint}>
                    <span>JL</span>
                    <small>{t.about.photoHint}</small>
                  </div>
                )}
              </div>
            </div>
            {t.about.badges.map((b, i) => (
              <span key={b} className={`about__badge about__badge--${i}`}>
                {b}
              </span>
            ))}
          </div>
          <div className="about__text">
            <SectionHead kicker={t.about.kicker} title={t.about.title} accent={t.about.titleAccent} />
            {t.about.paragraphs.map((p, i) => (
              <p key={i} className="about__p reveal" style={{ '--d': `${i * 80}ms` } as React.CSSProperties}>
                {p}
              </p>
            ))}
            <div className="about__edu reveal">
              <span className="kicker">{t.edu.title}</span>
              {t.edu.items.map((e) => (
                <div key={e.title} className="edu">
                  <strong>{e.title}</strong>
                  <span>
                    {e.place} · {e.year}
                  </span>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* LANGUAGES */}
        <section id="languages" className="section">
          <SectionHead kicker={t.langs.kicker} title={t.langs.title} accent={t.langs.titleAccent} />
          <p className="section-sub reveal">{t.langs.subtitle}</p>

          <div className="langs">
            <div className="langs__list">
              {SPOKEN.map((s, i) => (
                <button
                  key={s.code}
                  className={`lang-card reveal ${i === active ? 'is-active' : ''}`}
                  style={{ '--pct': `${s.pct}%`, '--d': `${i * 70}ms` } as React.CSSProperties}
                  onClick={() => selectLanguage(i)}
                  onPointerMove={onCardMove}
                  aria-pressed={i === active}
                >
                  <span className="lang-card__code" lang={s.speech}>
                    {s.code}
                  </span>
                  <span className="lang-card__body">
                    <span className="lang-card__name">
                      {t.langs.names[i]}
                      {t.langs.names[i] !== s.native && <small lang={s.speech}>{s.native}</small>}
                    </span>
                    <span className="lang-card__level">{t.langs.levels[i]}</span>
                    <span className="meter">
                      <span />
                    </span>
                  </span>
                </button>
              ))}
            </div>

            <div className="langs__stage reveal">
              <div className="langs__globe">
                <Globe markers={langMarkers} arcs={langArcs} focus={spoken.focus} />
              </div>
              <div className="langs__panel" key={active}>
                <blockquote lang={spoken.speech} className={spoken.code === '日本語' ? 'is-jp' : ''}>
                  “{spoken.phrase}”
                </blockquote>
                <p className="langs__note">{t.langs.notes[active]}</p>
                {spoken.places.length > 0 && (
                  <div className="langs__places">
                    <span className="kicker">{t.langs.places}</span>
                    {spoken.places.map((p) => (
                      <span key={p.name} className="chip">
                        <Icon name="pin" /> {p.name}
                      </span>
                    ))}
                  </div>
                )}
                <button className={`btn btn--sound ${speaking ? 'is-speaking' : ''}`} onClick={speak}>
                  <span className="bars" aria-hidden="true">
                    <i />
                    <i />
                    <i />
                    <i />
                  </span>
                  <Icon name="sound" /> {speaking ? t.langs.listening : t.langs.listen}
                </button>
                {speechMsg && <p className="langs__warn">{speechMsg}</p>}
              </div>
            </div>
          </div>
        </section>

        {/* EXPERIENCE */}
        <section id="experience" className="section">
          <SectionHead kicker={t.exp.kicker} title={t.exp.title} accent={t.exp.titleAccent} />
          <div className="exp reveal">
            <div className="exp__tabs" role="tablist">
              {t.exp.items.map((it, i) => (
                <button key={i} role="tab" aria-selected={i === job} className={i === job ? 'is-active' : ''} onClick={() => setJob(i)}>
                  <span className="exp__tab-role">{it.role}</span>
                  <span className="exp__tab-meta">
                    {it.company} · {it.period}
                  </span>
                </button>
              ))}
            </div>
            <article className="exp__panel" role="tabpanel" key={`${lang}-${job}`}>
              <header>
                <span className="kicker">{jobItem.period}</span>
                <h3>
                  {jobItem.role} <em>@ {jobItem.company}</em>
                </h3>
                <p>{jobItem.summary}</p>
              </header>
              <ul>
                {jobItem.bullets.map((b, i) => (
                  <li key={i} style={{ '--d': `${i * 60}ms` } as React.CSSProperties}>
                    {b}
                  </li>
                ))}
              </ul>
              <div className="tags">
                {jobItem.tags.map((tag) => (
                  <span key={tag} className="chip">
                    {tag}
                  </span>
                ))}
              </div>
            </article>
          </div>
        </section>

        {/* PROJECTS */}
        <section id="projects" className="section">
          <SectionHead kicker={t.projects.kicker} title={t.projects.title} accent={t.projects.titleAccent} />
          <div className="projects">
            {t.projects.items.map((p, i) => (
              <article
                key={i}
                className="project reveal"
                style={{ '--d': `${(i % 3) * 80}ms` } as React.CSSProperties}
                onPointerMove={onCardMove}
                onPointerLeave={onCardLeave}
              >
                <span className="project__num">{String(i + 1).padStart(2, '0')}</span>
                <h3>{p.title}</h3>
                <p>{p.text}</p>
                <div className="tags">
                  {p.tags.map((tag) => (
                    <span key={tag} className="chip">
                      {tag}
                    </span>
                  ))}
                </div>
              </article>
            ))}
          </div>
        </section>

        {/* STACK */}
        <section id="skills" className="section">
          <SectionHead kicker={t.stack.kicker} title={t.stack.title} accent={t.stack.titleAccent} />
        </section>
        <div className="marquee" aria-hidden="true">
          <div className="marquee__track">
            {[...STACK_NAMES, ...STACK_NAMES].map((s, i) => (
              <span key={i}>{s}</span>
            ))}
          </div>
          <div className="marquee__track marquee__track--rev">
            {[...STACK_NAMES.slice().reverse(), ...STACK_NAMES.slice().reverse()].map((s, i) => (
              <span key={i}>{s}</span>
            ))}
          </div>
        </div>
        <section className="section section--tight">
          <StackTree root={t.stack.root} hint={t.stack.hint} branches={t.stack.branches} />
        </section>

        {/* CONTACT */}
        <section id="contact" className="section contact">
          <span className="kicker reveal">{t.contact.kicker}</span>
          <h2 className="contact__title reveal">
            {t.contact.title}
            <br />
            <em>{t.contact.titleAccent}</em>
          </h2>
          <p className="contact__text reveal">{t.contact.text}</p>

          <div className="contact__actions reveal">
            <a className="btn btn--primary btn--big" href={`mailto:${LINKS.email}`}>
              <Icon name="mail" /> {t.contact.email}
            </a>
            <button className="btn btn--ghost" onClick={copyEmail}>
              <Icon name="copy" /> {copied ? t.contact.copied : t.contact.copy}
            </button>
            <a className="btn btn--ghost" href={LINKS.linkedin} target="_blank" rel="noreferrer">
              <Icon name="linkedin" /> LinkedIn
            </a>
            {LINKS.github && (
              <a className="btn btn--ghost" href={LINKS.github} target="_blank" rel="noreferrer">
                <Icon name="github" /> GitHub
              </a>
            )}
          </div>
        </section>
      </main>

      <footer className="footer">
        <span>
          © {new Date().getFullYear()} · {t.contact.footer}
        </span>
        <span className="footer__langs">Português · English · Español · 日本語</span>
      </footer>
    </>
  )
}
