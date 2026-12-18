import {
  Scale,
  Gavel,
  House,
  ShieldCheck
} from "lucide-react";

const areas = [
  {
    icon: Scale,
    title: "Civil Law",
    text: "Assistance with civil suits."
  },
  {
    icon: Gavel,
    title: "Criminal Law",
    text: "Support with bail applications, quashing petitions, and related matters."
  },
  {
    icon: House,
    title: "Property Law",
    text: "Title verification, property dispute advisory, partition matters, and landlord-tenant agreements."
  },
  {
    icon: ShieldCheck,
    title: "Consumer Law",
    text: "Filing and representing consumer complaints regarding deficiency in service, unfair trade practices, and product claims."
  },
];

export default function PracticeAreas() {

  return (
    <section id="practice-areas" className="section section-white">

      <div className="container">

        <div className="section-intro practice-intro">

          <span className="eyebrow">
            Practice Areas
          </span>

          <h2>
            Focused Areas of Legal Assistance
          </h2>

          <p>
            Providing attentive consultation, drafting,
            and representation across foundational areas of law.
          </p>

        </div>

        <div className="practice-grid">

          {areas.map((area, index) => {

            const Icon = area.icon;

            return (
              <article className="practice-card" key={area.title}>

                <div className="practice-icon">
                  <Icon size={24} />
                </div>

                <h3>{area.title}</h3>

                <p>{area.text}</p>

              </article>
            );

          })}

        </div>

      </div>

    </section>
  );
}