import { useEffect, useRef, useState } from 'react'
import { filters, projects, profile } from '../data'
import ProjectVisual from './ProjectVisual'

function Arrow() {
  return (
    <svg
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

export default function Work() {
  const [filter, setFilter] = useState('Semua')
  const [active, setActive] = useState(null)
  const dialogRef = useRef(null)
  const openerRef = useRef(null)

  useEffect(() => {
    const dialog = dialogRef.current
    if (!dialog) return

    if (active && !dialog.open) {
      dialog.showModal()
      dialog.querySelector('.project-dialog__close')?.focus()
    }
    if (!active && dialog.open) {
      dialog.close()
      const opener = openerRef.current
      window.setTimeout(() => opener?.focus?.(), 0)
    }
  }, [active])

  const openProject = (project, event) => {
    openerRef.current = event.currentTarget
    setActive(project)
  }

  const closeDialog = () => setActive(null)

  const list = filter === 'Semua' ? projects : projects.filter((project) => project.category === filter)

  return (
    <section className="section work" id="kerja">
      <div className="container">
        <div className="section__head" data-reveal>
          <div>
            <p className="label">01 — Kerja</p>
            <h2>Beberapa hasil yang saya buat.</h2>
          </div>
          <p className="section__intro">
            Proyek aplikasi, dashboard, dan landing page yang saya susun dari
            struktur informasi sampai tampilan akhirnya.
          </p>
        </div>

        <div className="filters" role="group" aria-label="Filter proyek">
          {filters.map((item) => (
            <button
              key={item}
              type="button"
              className={`filter${filter === item ? ' is-active' : ''}`}
              aria-pressed={filter === item}
              onClick={() => setFilter(item)}
            >
              {item}
            </button>
          ))}
        </div>

        <div className="projects">
          {list.map((project, index) => (
            <article
              className="project"
              key={project.id}
              style={{ '--i': index }}
            >
              <button
                type="button"
                className="project__trigger"
                onClick={(event) => openProject(project, event)}
                aria-label={`Lihat detail proyek ${project.title}`}
              >
                <div className="project__visual">
                  <ProjectVisual name={project.visual} />
                </div>
                <div className="project__body">
                  <div className="project__meta">
                    <span>{project.category}</span>
                    <span>{project.year}</span>
                  </div>
                  <h3 className="project__title">{project.title}</h3>
                  <p className="project__summary">{project.summary}</p>
                  <div className="project__tags">
                    {project.stack.map((tech) => (
                      <span key={tech}>{tech}</span>
                    ))}
                  </div>
                  <span className="project__cta">
                    Lihat detail
                    <Arrow />
                  </span>
                </div>
              </button>
            </article>
          ))}
        </div>
      </div>

      <dialog
        ref={dialogRef}
        className="project-dialog"
        aria-labelledby="project-dialog-title"
        onClick={(event) => {
          if (event.target === event.currentTarget) closeDialog()
        }}
        onCancel={(event) => {
          event.preventDefault()
          closeDialog()
        }}
      >
        {active && (
          <div className="project-dialog__panel">
            <button
              type="button"
              className="project-dialog__close"
              onClick={closeDialog}
              aria-label="Tutup detail proyek"
            >
              ×
            </button>

            <div className="project-dialog__media">
              <ProjectVisual name={active.visual} />
            </div>

            <div className="project-dialog__body">
              <div className="project-dialog__meta">
                <span>{active.category}</span>
                <span>{active.year}</span>
              </div>

              <h2 id="project-dialog-title">{active.title}</h2>
              <p>{active.description}</p>

              <h3>Yang saya kelola</h3>
              <ul className="checklist">
                {active.highlights.map((item) => (
                  <li key={item}>{item}</li>
                ))}
              </ul>

              <div className="project-dialog__stack">
                <span>Stack</span>
                {active.stack.map((tech) => (
                  <span key={tech}>{tech}</span>
                ))}
              </div>

              <div className="project-dialog__actions">
                <a
                  className="btn btn--solid"
                  href={`mailto:${profile.email}?subject=${encodeURIComponent(
                    `Proyek: ${active.title}`,
                  )}`}
                >
                  Bicarakan proyek serupa
                  <Arrow />
                </a>
              </div>
            </div>
          </div>
        )}
      </dialog>
    </section>
  )
}