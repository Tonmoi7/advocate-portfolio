const milestones = [
  {
    date: "[20XX – 20XX]",
    title: "Legal Education",
    text: "Studied foundational jurisprudence, constitutional law, civil and criminal procedure at [Name of Law School / University], actively participating in moot court exercises and legal aid clinics."
  },
  {
    date: "[Year of Graduation]",
    title: "Law Degree",
    text: "Awarded the [LL.B. / B.A. LL.B.] degree from [University Name], completing internships in district courts and legal chambers."
  },
  {
    date: "[Enrollment Year]",
    title: "Bar Council Enrollment",
    text: "Enrolled as an Advocate with the Bar Council of [State Name] and qualified the All India Bar Examination (AIBE)."
  },
  {
    date: "Present",
    title: "Beginning of Legal Practice",
    text: "Commenced practice in [City, State], handling legal drafting, client consultations, and appearances before District Courts, Family Courts, and Consumer Commissions."
  }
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