export default function Work() {
  return (
    <section className="section section--dark" id="work">
      <div className="wrap">
        <div className="sec-head sec-head--dark work__head">
          <h2>The work</h2>
          <p className="lead">
            Doors, partitions and rails leave the workshop finished and go into the opening they were
            measured for.
          </p>
        </div>

        <div className="trio">
          {/* stand-in: replace with a photograph of a fitting by our team */}
          <figure className="trio__a">
            <img
              src="/img/photo-f197524639.jpg"
              srcSet="/img/photo-f197524639-960.jpg 960w, /img/photo-f197524639.jpg 1280w"
              sizes="(max-width: 1023px) 100vw, 40vw"
              width="1280"
              height="853"
              alt="A fitter easing a glass panel into an aluminium frame"
              loading="lazy"
              decoding="async"
            />
          </figure>

          {/* stand-in: replace with a photograph of a glass partition we built */}
          <figure className="trio__b">
            <img
              src="/img/photo-f30558375.jpg"
              srcSet="/img/photo-f30558375-960.jpg 960w, /img/photo-f30558375.jpg 1280w"
              sizes="(max-width: 1023px) 100vw, 32vw"
              width="1280"
              height="985"
              alt="Frameless glass panels dividing a bright office"
              loading="lazy"
              decoding="async"
            />
          </figure>

          {/* stand-in: replace with a photograph of a glass facade we set */}
          <figure className="trio__c">
            <img
              src="/img/photo-f61879170.jpg"
              srcSet="/img/photo-f61879170-960.jpg 960w, /img/photo-f61879170.jpg 1280w"
              sizes="(max-width: 1023px) 100vw, 23vw"
              width="1280"
              height="853"
              alt="Two glass office towers converging against a bright sky"
              loading="lazy"
              decoding="async"
            />
          </figure>
        </div>

        <p className="work__note">
          The photographs on this page are for illustration. They are not our own projects.
        </p>
      </div>
    </section>
  )
}
