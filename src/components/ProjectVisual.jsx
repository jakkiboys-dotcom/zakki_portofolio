export default function ProjectVisual({ name }) {
  if (name === 'pintar') return <Pintar />
  if (name === 'warung') return <Warung />
  if (name === 'kopi') return <Kopi />
  return <Kasa />
}

function Kasa() {
  return (
    <div className="viz viz--kasa" aria-hidden="true">
      <div className="viz__chrome">
        <span className="viz__dots">
          <i />
          <i />
          <i />
        </span>
        <span className="viz__url">kasa.app</span>
      </div>

      <div className="kasa">
        <div className="kasa__head">
          <span className="kasa__mark" />
          <span className="kasa__title">Katalog</span>
          <span className="kasa__pill">12 item</span>
        </div>

        <div className="kasa__grid">
          <div className="kasa__card">
            <span className="kasa__photo kasa__photo--a" />
            <div className="kasa__meta">
              <strong>Kemeja batik</strong>
              <span>Rp 185.000</span>
            </div>
          </div>
          <div className="kasa__card">
            <span className="kasa__photo kasa__photo--b" />
            <div className="kasa__meta">
              <strong>Kain sutra</strong>
              <span>Rp 240.000</span>
            </div>
          </div>
          <div className="kasa__card">
            <span className="kasa__photo kasa__photo--c" />
            <div className="kasa__meta">
              <strong>Sepatu cantik</strong>
              <span>Rp 95.000</span>
            </div>
          </div>
        </div>
      </div>
    </div>
  )
}

function Pintar() {
  return (
    <div className="viz viz--pintar" aria-hidden="true">
      <div className="viz__chrome">
        <span className="viz__dots">
          <i />
          <i />
          <i />
        </span>
        <span className="viz__url">pintar.app/dashboard</span>
      </div>

      <div className="pintar">
        <div className="pintar__side">
          <span className="pintar__logo" />
          <i />
          <i />
          <i />
          <i />
        </div>

        <div className="pintar__main">
          <div className="pintar__head">
            <strong>Proyek</strong>
            <span>Desember 2026</span>
          </div>

          <div className="pintar__stats">
            <div className="pintar__stat">
              <small>Tugas</small>
              <strong>24</strong>
            </div>
            <div className="pintar__stat">
              <small>Selesai</small>
              <strong>18</strong>
            </div>
            <div className="pintar__stat pintar__stat--accent">
              <small>Berjalan</small>
              <strong>6</strong>
            </div>
          </div>

          <div className="pintar__rows">
            <div className="pintar__row">
              <span />
              <i className="pintar__bar" style={{ '--w': '72%' }} />
              <b>72%</b>
            </div>
            <div className="pintar__row">
              <span />
              <i className="pintar__bar" style={{ '--w': '45%' }} />
              <b>45%</b>
            </div>
            <div className="pintar__row pintar__row--active">
              <span />
              <i className="pintar__bar" style={{ '--w': '90%' }} />
              <b>90%</b>
            </div>
          </div>
        </div>
      </div>
    </div>
  )
}

function Warung() {
  return (
    <div className="viz viz--warung" aria-hidden="true">
      <div className="viz__chrome">
        <span className="viz__dots">
          <i />
          <i />
          <i />
        </span>
        <span className="viz__url">warungkita.id</span>
      </div>

      <div className="warung">
        <div className="warung__head">
          <span className="warung__logo">Warung Kita</span>
          <span>Menu harian</span>
        </div>

        <ul className="warung__list">
          <li>
            <span>Nasi ayam geprek</span>
            <i />
            <span>35.000</span>
          </li>
          <li className="is-active">
            <span>Sate ayam</span>
            <i />
            <span>28.000</span>
          </li>
          <li>
            <span>Es teh</span>
            <i />
            <span>8.000</span>
          </li>
        </ul>

        <div className="warung__cta">Pesan sekarang</div>
      </div>
    </div>
  )
}

function Kopi() {
  return (
    <div className="viz viz--kopi" aria-hidden="true">
      <div className="kopi">
        <div className="kopi__top">
          <span>Roastery</span>
          <span>Jakarta</span>
        </div>

        <div className="kopi__center">
          <span className="kopi__circle" />
          <span className="kopi__eyebrow">Kopi spesialitas</span>
          <p className="kopi__name">Nusa</p>
        </div>

        <div className="kopi__bottom">
          <span>Single origin</span>
          <span>2024</span>
        </div>
      </div>
    </div>
  )
}