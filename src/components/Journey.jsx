const milestones = [
  {
    title: "Legal Education",
    text: "Studied foundational jurisprudence, constitutional law, civil and criminal procedure."
  },
];

export default function Journey() {

  return (
    <section id="journey" className="section section-muted">

      <div className="container journey-container">

        <div className="section-heading">

          <span className="eyebrow">
            My Journey
          </span>

          <h2>
            Academic & Professional Milestones
          </h2>

        </div>

        <ol className="timeline">

          {milestones.map((item, index) => (

            <li className="timeline-item" key={index}>

              <span className={`timeline-dot ${index === 3 ? "current" : ""}`}></span>

              <div className="timeline-card">

                <span className="mono-text">
                  {item.date}
                </span>

                <h3>{item.title}</h3>

                <p>{item.text}</p>

              </div>

            </li>

          ))}

        </ol>

      </div>

    </section>
  );
}