import { groups } from './content'
import { Arrow } from './Icons'

interface ServicesProps {
  onPick: (name: string) => void
}

export default function Services({ onPick }: ServicesProps) {
  return (
    <section className="section" id="services">
      <div className="wrap">
        <div className="sec-head">
          <h2>What we make</h2>
          <p className="lead">
            Glass and Thai aluminium, cut and assembled in the workshop and fitted to the opening you
            give us.
          </p>
        </div>

        {/* stand-in: replace with a photograph of a profile being cut at the workshop */}
        <figure className="band-photo">
          <img
            src="/img/photo-f146616327.jpg"
            srcSet="/img/photo-f146616327-960.jpg 960w, /img/photo-f146616327.jpg 1280w"
            sizes="(max-width: 1279px) 100vw, 1280px"
            width="1280"
            height="853"
            alt="A mitre saw cutting an aluminium profile on the bench, the blade guard orange"
            loading="lazy"
            decoding="async"
          />
        </figure>

        <div className="groups">
          {groups.map((group) => (
            <div className="group" key={group.id} id={group.id}>
              <div className="group__label">
                <span className="label">{group.title}</span>
                <span className="bn" lang="bn">
                  {group.titleBn}
                </span>
              </div>
              <ul className="rows">
                {group.items.map((item) => (
                  <li className="row" key={item.name}>
                    <a href="#visit" onClick={() => onPick(item.name)}>
                      <span className="row__body">
                        <span className="row__name">{item.name}</span>
                        <span className="row__desc">{item.desc}</span>
                      </span>
                      <Arrow className="row__arrow" />
                    </a>
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}
