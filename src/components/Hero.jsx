export default function Hero() {

  return (
    <section id="home" className="hero-section section">

      <div className="container hero-grid">

        <div className="hero-copy">

          <div className="hero-kicker">
            <span></span>

            <p>
              Hello, I am Advocate Deepraj Konwar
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
              src="https://lh3.googleusercontent.com/aida/ALJJyrCYaHRSWM0xGeUqZSjhk9MSIOgEbDFdiNuOuI0_cK6zhO6d6DPz01GZco5aSZ4ght7WSjEqC6KoGQCkeCB4sI9grWedEsQLgS3OYSivxH70gsdwZzBDFIlARM6zZBRPqerxdKc3LsqfGxkOK6HqspHHHWsQYePEWwDinsy6xoZOgO_Fq2Hnf3z4zpqmwZ0Lk5mBW5IFFbbpuQukXyOe5_qbUk95lgXNgQZ6eAy4m8ix8tgVynWqQfTx2BlyKN2dDS8w"
              alt="Advocate portrait"
            />

          </div>

        </div>

      </div>

    </section>
  );
}