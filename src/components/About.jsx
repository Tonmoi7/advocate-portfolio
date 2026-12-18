import {
  GraduationCap,
  BadgeCheck
} from "lucide-react";

export default function About() {

  return (
    <section id="about" className="section section-muted">

      <div className="container about-grid">

        <div className="about-photo framed-photo">

          <img
            src="https://lh3.googleusercontent.com/aida/ALJJyrAuBGR3_iU_fOqAJO7aFovnoARK27we5q9gx8nfTuIx7c-XaRVTQDFrBDttkOBP3juv0BKdUh5DGMNPqUTsljamDVUINhbBZrhpzPySvaeUEwRHX_OscDkswmFZnLGH6w4dYemYoP--bwgag-CNCEeBS2uKLT1QxZ6ZTmvd7z3CmN6tBtyEAZhhsXm4yvToI3T_S-PyojKkh2rrBPN-42-lxbhLPKGOdZFzHA8ZozhihZfEjymwDTV_rYrEV37m_Q"
            alt="Advocate in legal study"
          />

        </div>

        <div className="about-content">

          <div className="section-heading">

            <span className="eyebrow">
              About Me
            </span>

            <h2>
              A Principled Start in Legal Practice
            </h2>

          </div>

          <p className="lead-copy">
            I am Deepraj Konwar, an Advocate practicing
            in Guwahati High Court. Having recently stepped
            into the legal profession, I approach every
            matter with fresh energy, careful preparation,
            and respect for the rule of law.
          </p>

          <div className="qualification-grid">

            <div className="info-card">

              <div className="info-card-heading">

                <GraduationCap size={22} />

                <h3>Educational Qualifications</h3>

              </div>

              <p>
                LL.B. / B.Sc LL.B. — Gauhati University, 2025
              </p>

              <p>
                B.Sc (Statistics) — Gauhati University, 2022
              </p>

            </div>

            <div className="info-card">

              <div className="info-card-heading">

                <BadgeCheck size={22} />

                <h3>Bar Council Enrollment</h3>

              </div>

              <p>
                Enrolled with Bar Council of India
              </p>

              <p className="mono-text">
                Enrollment No: India/XXXX/202X
              </p>

            </div>

          </div>

          <div className="info-card philosophy-card">

            <h3>Legal Philosophy & Interests</h3>

            <p>
              I believe effective advocacy begins with
              thorough research and honest advice.
              My professional interests include civil
              litigation, family and matrimonial mediation,
              property due diligence, consumer protection,
              and precise legal drafting.
            </p>

          </div>

        </div>

      </div>

    </section>
  );
}