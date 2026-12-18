import { useState } from "react";

import {
  Scale,
  Menu,
  X
} from "lucide-react";

export default function Navbar() {

  const [menuOpen, setMenuOpen] = useState(false);

  const links = [
    ["Home", "#home"],
    ["About", "#about"],
    ["Practice Areas", "#practice-areas"],
    ["Contact", "#contact"]
  ];

  return (
    <header className="site-header">

      <div className="container nav-inner">

        <a href="#home" className="brand">
          <Scale className="brand-icon" size={25} />

          <span>Adv. Deepraj K.</span>
        </a>

        <nav className="desktop-nav">

          {links.map(([name, link]) => (
            <a href={link} key={link}>
              {name}
            </a>
          ))}

        </nav>

        <div className="nav-actions">

          <a
            href="#contact"
            className="button button-primary nav-cta"
          >
            Contact Me
          </a>

          <button
            className="menu-toggle"
            onClick={() => setMenuOpen(!menuOpen)}
            aria-label="Toggle navigation"
            aria-expanded={menuOpen}
            aria-controls="mobile-navigation"
          >
            {menuOpen ? <X /> : <Menu />}
          </button>

        </div>

      </div>

      {menuOpen && (
        <nav className="mobile-nav" id="mobile-navigation">

          {links.map(([name, link]) => (
            <a
              href={link}
              key={link}
              onClick={() => setMenuOpen(false)}
            >
              {name}
            </a>
          ))}

          <a
            href="#contact"
            className="button button-primary"
            onClick={() => setMenuOpen(false)}
          >
            Contact Me
          </a>

        </nav>
      )}

    </header>
  );
}