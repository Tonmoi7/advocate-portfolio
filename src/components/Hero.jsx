export default function Hero() {

  return (
    <section id="home" className="hero-section section">

      <div className="container hero-grid">

        <div className="hero-copy">

          <div className="hero-kicker">
            <span></span>

            <p>
              Hello, This is Attorney Deepraj K.
            </p>
          </div>

          <h1>
            Dedicated to Justice and Legal Excellence.
          </h1>

          <p className="hero-description">
            An early-career Advocate enrolled with the
            Bar Council of India, beginning my legal
            practice with a commitment to diligent
            research, clear counsel, and ethical
            representation for individuals and families.
          </p>

          <div className="hero-buttons">

            <a href="#about" className="button button-outline">
              About Me
            </a>

            <a href="#contact" className="button button-primary">
              Contact Me
            </a>

          </div>

        </div>

        <div className="hero-image-wrap">

          <div className="framed-image">

            <img
              src={`${import.meta.env.BASE_URL}images/first-image.png`}
              alt="Advocate portrait"
              loading="eager"
            />

          </div>

        </div>

      </div>

    </section>
  );
}