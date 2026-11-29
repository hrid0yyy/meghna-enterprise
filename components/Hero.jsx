import { business } from './content.js'
import { Arrow } from './Icons.jsx'

export default function Hero() {
  return (
    <section className="hero" id="top" data-enter>
      <div className="hero__in">
        <div className="hero__text">
          <h1>
            <span className="hero__line">Glass and </span>
            <span className="hero__line">aluminium, </span>
            <span className="hero__line">fitted in Dhaka</span>
          </h1>

          <div className="hero__foot">
            <p className="hero__lead hero__line">
              Windows, doors, partitions and railings in glass and Thai aluminium. We cut and assemble
              them in Shahjadpur, then fit them on site.
            </p>

            <div className="hero__actions hero__line">
              <a className="btn btn--primary" href="#visit">
                Request a quote <Arrow />
              </a>
              <a className="btn btn--secondary" href={business.phones[0].href}>
                Call {business.phones[0].label}
              </a>
            </div>
          </div>
        </div>

        <div className="hero__media">
          {/* stand-in: replace with a photograph of the Shahjadpur workshop */}
          <img
            src="/img/photo-f197018742.jpg"
            srcSet="/img/photo-f197018742-960.jpg 960w, /img/photo-f197018742.jpg 1280w"
            sizes="(max-width: 1023px) 100vw, 40vw"
            width="1280"
            height="1910"
            alt="Sheets of frosted glass standing on edge in the workshop, their cut edges catching the light"
            fetchPriority="high"
            decoding="async"
          />
          <div className="hero__card">
            <p className="label">Glass supply</p>
            <p>Clear, tinted, tempered and laminated, wholesale and retail.</p>
          </div>
        </div>
      </div>
    </section>
  )
}
