import { services, skillGroups } from '../data'

export default function About() {
  return (
    <section className="section about" id="tentang">
      <div className="container">
        <div className="section__head" data-reveal>
          <div>
            <p className="label">02 — Tentang</p>
            <h2>Saya membangun web yang enak dipakai, bukan hanya terlihat bagus.</h2>
          </div>
          <p className="section__intro">
            Web developer berbasis Jakarta. Saya mulai dari halaman sederhana dan
            sekarang membangun aplikasi web yang lebih kompleks dengan React dan
            Next.js.
          </p>
        </div>

        <div className="about__grid">
          <div className="about__lead" data-reveal>
            <p>
              Saya Zakki, web developer yang suka pekerjaan butuh dua hal sekaligus:
              memahami kebutuhan pengguna dan merapikan teknisnya.
            </p>
            <p>
              Hasilnya bukan hanya situs yang terlihat bagus, tapi juga cepat, mudah
              dipakai, dan mudah dipelihara. Saya bekerja dekat dengan klien dari
              tahap ide sampai rilis, lalu tetap terbuka untuk perbaikan.
            </p>
          </div>

          <dl className="facts" data-reveal>
            <div>
              <dt>Lokasi</dt>
              <dd>Jakarta, Indonesia</dd>
            </div>
            <div>
              <dt>Pengalaman</dt>
              <dd>4+ tahun</dd>
            </div>
            <div>
              <dt>Fokus</dt>
              <dd>Front-end &amp; UI</dd>
            </div>
            <div>
              <dt>Bahasa</dt>
              <dd>Indonesia &amp; English</dd>
            </div>
          </dl>
        </div>

        <div className="services" data-reveal>
          {services.map((service, index) => (
            <article className="service" key={service.title}>
              <span className="service__num">0{index + 1}</span>
              <h3>{service.title}</h3>
              <p>{service.text}</p>
            </article>
          ))}
        </div>

        <div className="stack" data-reveal>
          <p className="stack__label">Stack yang sering dipakai</p>
          <div className="stack__groups">
            {skillGroups.map((group) => (
              <div key={group.title}>
                <h3>{group.title}</h3>
                <ul>
                  {group.items.map((item) => (
                    <li key={item}>{item}</li>
                  ))}
                </ul>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  )
}