import { marqueeItems } from '../data'

export default function Marquee() {
  return (
    <div className="marquee" aria-label="Teknologi yang digunakan">
      <div className="marquee__track">
        {[0, 1].map((group) => (
          <ul
            className="marquee__group"
            key={group}
            aria-hidden={group === 1 ? 'true' : undefined}
          >
            {marqueeItems.map((item) => (
              <li key={item}>
                {item}
                <span aria-hidden="true">✳</span>
              </li>
            ))}
          </ul>
        ))}
      </div>
    </div>
  )
}