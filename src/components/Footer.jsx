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

              <span>Adv. Deepraj Konwar</span>

            </div>

            <p>
              Advocate enrolled with the Bar Council
              of India. Dedicated to ethical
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

              <a href="tel:+91 9678854557">
                +91 9678854557
              </a>

              <a href="mailto:advocate.name@yourdomain.in">
                advocate.name@yourdomain.in
              </a>

              <span>Guwahati, Assam, India</span>

            </div>

          </div>

        </div>

        <div className="footer-bottom">

          <p>
            © 2026 Adv. Deepraj Konwar. All rights reserved.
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