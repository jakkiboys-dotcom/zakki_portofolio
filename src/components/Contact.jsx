import { useState } from 'react'
import { profile } from '../data'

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

export default function Contact() {
  const [status, setStatus] = useState('')

  const handleSubmit = (event) => {
    event.preventDefault()
    const form = event.currentTarget
    const data = new FormData(form)
    const name = String(data.get('name') || '').trim()
    const email = String(data.get('email') || '').trim()
    const message = String(data.get('message') || '').trim()

    if (!name || !email || !message) {
      setStatus('Lengkapi semua bagian sebelum mengirim.')
      return
    }

    const subject = encodeURIComponent(`Proyek dari ${name}`)
    const body = encodeURIComponent(
      `Nama: ${name}\nEmail: ${email}\n\n${message}`,
    )

    window.location.href = `mailto:${profile.email}?subject=${subject}&body=${body}`
    setStatus('Aplikasi email Anda akan terbuka dengan isian yang sudah siap.')
  }

  return (
    <section className="section contact" id="kontak">
      <div className="container">
        <div className="contact__grid">
          <div data-reveal>
            <p className="label label--light">03 — Kontak</p>
            <h2>Mari bicara tentang proyek Anda.</h2>
            <p className="contact__text">
              Ceritakan kebutuhan Anda — mulai dari ide, target, atau batasan yang
              sudah ada. Saya akan membantu menilai apa yang bisa dibangun dan
              bagaimana langkah terbaiknya.
            </p>

            <a className="contact__email" href={`mailto:${profile.email}`}>
              {profile.email}
              <Arrow />
            </a>
            <p className="contact__note">
              Saya biasanya membalas dalam 1–2 hari kerja.
            </p>
          </div>

          <form
            className="contact__form"
            onSubmit={handleSubmit}
            data-reveal
            noValidate
          >
            <div className="field">
              <label htmlFor="name">Nama</label>
              <input id="name" name="name" type="text" autoComplete="name" required />
            </div>

            <div className="field">
              <label htmlFor="email">Email</label>
              <input
                id="email"
                name="email"
                type="email"
                autoComplete="email"
                required
              />
            </div>

            <div className="field">
              <label htmlFor="message">Pesan</label>
              <textarea
                id="message"
                name="message"
                rows="4"
                placeholder="Tentang proyek, target, dan batasan waktu…"
                required
              />
            </div>

            <button type="submit" className="btn">
              Kirim lewat email
              <Arrow />
            </button>

            <p className="form__status" role="status" aria-live="polite">
              {status}
            </p>
            <p className="contact__hint">
              Form ini membuka aplikasi email Anda dengan isian yang sudah siap.
            </p>
          </form>
        </div>
      </div>
    </section>
  )
}