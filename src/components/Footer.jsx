import { Scale } from "lucide-react";

export default function Footer({ onOpenPolicy }) {

  const links = [
    ["Home", "#home"],
    ["About", "#about"],
    ["Practice Areas", "#practice-areas"],
    ["Contact", "#contact"]
  ];

  return (
    <footer className="site-footer">

      <div className="container">

        <div className="footer-grid">

          <div className="footer-about">

            <div className="footer-brand">

              <Scale size={24} />

              <span>Adv. [Your Name]</span>

            </div>

            <p>
              Advocate enrolled with the Bar Council
              of [State Name]. Dedicated to ethical
              and client-focused legal practice.
            </p>

          </div>

          <div>

            <h3>Quick Navigation</h3>

            <nav className="footer-links">

              {links.map(([name, link]) => (
                <a href={link} key={link}>
                  {name}
                </a>
              ))}

            </nav>

          </div>

          <div>

            <h3>Contact Information</h3>

            <div className="footer-contact">

              <a href="tel:+919800000000">
                +91 [98XXX XXXXX]
              </a>

              <a href="mailto:advocate.name@yourdomain.in">
                advocate.name@yourdomain.in
              </a>

              <span>[City, State, India]</span>

            </div>

          </div>

        </div>

        <div className="footer-bottom">

          <p>
            © 2026 Adv. [Your Name]. All rights reserved.
          </p>

          <div>

            <button onClick={() => onOpenPolicy("privacy")}>
              Privacy Policy
            </button>

            <button onClick={() => onOpenPolicy("disclaimer")}>
              Disclaimer
            </button>

          </div>

        </div>

      </div>

    </footer>
  );
}