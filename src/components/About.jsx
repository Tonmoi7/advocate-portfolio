import {
  GraduationCap,
  BadgeCheck
} from "lucide-react";

export default function About() {

  return (
    <section id="about" className="section section-muted">

      <div className="container about-grid">

        <div className="about-intro-row">

          <div className="about-photo framed-photo">

            <img
              src={`${import.meta.env.BASE_URL}images/second-image.png`}
              alt="Advocate in legal study"
              loading="lazy"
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
              I am Deepraj K., an advocate practicing at the
              Gauhati High Court. I approach every matter with
              fresh energy, careful preparation, and respect
              for the rule of law.
            </p>

          </div>

        </div>

        <div className="about-details-grid">

          <article className="info-card qualification-card">

            <div className="info-card-heading">

              <GraduationCap size={22} />

              <h3>Educational Qualifications</h3>

            </div>

            <p className="qualification-degree">B.Sc., LL.B.</p>


          </article>

          <article className="info-card philosophy-card">

            <div className="info-card-heading">
              <BadgeCheck size={22} />
              <h3>Approach & Interests</h3>
            </div>

            <p>
              I believe effective advocacy begins with thorough
              research and honest advice. My professional
              interests include criminal, civil, commercial,
              and constitutional litigation, property due
              diligence, consumer protection, and precise
              legal drafting.
            </p>

          </article>

        </div>

      </div>

    </section>
  );
}