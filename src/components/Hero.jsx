import { profile } from '../data'

function Arrow() {
  return (
    <svg
      className="btn__icon"
      viewBox="0 0 16 16"
      aria-hidden="true"
      fill="none"
      stroke="currentColor"
      strokeWidth="1.5"
      strokeLinecap="round"
      strokeLinejoin="round"
    >
      <path d="M2 8h11M9 3.5 13.5 8 9 12.5" />
    </svg>
  )
}

export default function Hero() {
  return (
    <section className="hero" id="top">
      <div className="container hero__grid">
        <div className="hero__content">
          <p className="hero__kicker">
            <span className="status-dot" aria-hidden="true" />
            Web developer · Jakarta
          </p>

          <h1 className="hero__title">
            <span className="hero__name">Zakki</span>
            <span className="hero__role">
              web <em>developer</em>
            </span>
          </h1>

          <p className="hero__lead">
            Saya merancang dan membangun situs serta aplikasi web yang cepat, rapi,
            dan enak dipakai — dari landing page sampai alat kerja internal yang
            dipakai tiap hari.
          </p>

          <div className="hero__actions">
            <a className="btn btn--solid" href="#kerja">
              Lihat proyek
              <Arrow />
            </a>
            <a className="btn btn--ghost" href="#kontak">
              Mari berdiskusi
            </a>
          </div>

          <ul className="hero__meta">
            <li>{profile.location}</li>
            <li>Remote-friendly</li>
            <li>Since 2022</li>
          </ul>
        </div>

        <aside className="hero-card" aria-label="Profil singkat">
          <div className="hero-card__top">
            <span className="hero-card__status">
              <span className="status-dot" aria-hidden="true" />
              Buka proyek baru
            </span>
            <span className="hero-card__year">2026</span>
          </div>

          <p className="hero-card__title">
            Web yang <em>ringan</em>, cepat, dan benar-benar mudah dipakai.
          </p>
          <p className="hero-card__body">
            Fokus saya: front-end yang rapi dengan antarmuka yang terasa halus —
            dari struktur informasi sampai animasi terakhir.
          </p>

          <ul className="hero-card__stack">
            <li>React</li>
            <li>Next.js</li>
            <li>TypeScript</li>
          </ul>

          <div className="hero-card__foot">
            <span>Zakki</span>
            <span>Front-end</span>
          </div>

          <span className="hero-card__mark" aria-hidden="true">
            Z
          </span>
        </aside>
      </div>
    </section>
  )
}