import { business, nav, photoCredits } from './content'
import { Arrow } from './Icons'

export default function Closing() {
  const year = new Date().getFullYear()

  return (
    <footer className="closing" id="contact">
      <div className="wrap">
        <h2 className="close__h">Glass and aluminium, made to your opening.</h2>
        <p className="close__line">
          Bring the size, or ask us to measure. Windows, doors, partitions, rails and mirrors.
        </p>
        <div className="close__action">
          <a className="btn btn--primary" href="#visit">
            Request a quote <Arrow />
          </a>
          <a className="close__tel" href={business.phones[0].href}>
            or call {business.phones[0].label}
          </a>
        </div>
      </div>

      <div className="wrap foot">
        <div className="foot__cols">
          <div className="foot__col">
            <h3>Visit</h3>
            <p>
              <a href={business.maps} target="_blank" rel="noreferrer">
                {business.address.line1}
                <br />
                {business.address.line2}
              </a>
            </p>
            <p>{business.address.landmark}</p>
          </div>

          <div className="foot__col">
            <h3>Call</h3>
            {business.phones.map((phone) => (
              <a key={phone.href} href={phone.href}>
                {phone.label}
              </a>
            ))}
            <a href={`mailto:${business.email}`}>{business.email}</a>
          </div>

          <div className="foot__col">
            <h3>Pages</h3>
            <nav aria-label="Footer">
              {nav.map((item) => (
                <a key={item.href} href={item.href}>
                  {item.label}
                </a>
              ))}
            </nav>
          </div>
        </div>

        <div className="foot__name">
          <span className="foot__name-en">
            {business.nameEn} · {business.tradeEn}
          </span>
          <span className="foot__name-bn" lang="bn">
            {business.nameBn}
          </span>
        </div>

        <div className="legal">
          <span>
            © {year} {business.nameEn}
          </span>
          <details>
            <summary>Photographs via Wikimedia Commons</summary>
            <ul>
              {photoCredits.map((credit) => (
                <li key={credit.source}>
                  <a href={credit.source} target="_blank" rel="noreferrer">
                    {credit.subject}
                  </a>{' '}
                  by {credit.author},{' '}
                  <a href={credit.licenceUrl} target="_blank" rel="noreferrer">
                    {credit.licence}
                  </a>
                </li>
              ))}
            </ul>
            <p>Resized and cropped to fit this page.</p>
          </details>
        </div>
      </div>
    </footer>
  )
}
