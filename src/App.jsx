import { useState } from "react";

import Navbar from "./components/Navbar";
import Hero from "./components/Hero";
import About from "./components/About";
import PracticeAreas from "./components/PracticeAreas";
import Journey from "./components/Journey";
import Contact from "./components/Contact";
import Footer from "./components/Footer";

import { X } from "lucide-react";

import "./App.css";

const policies = {
  privacy: {
    title: "Privacy Policy",
    body: "Information submitted through the contact form is used solely to respond to consultation inquiries and is never shared with third parties for marketing purposes."
  },

  disclaimer: {
    title: "Bar Council Disclaimer",
    body: "This portfolio website is solely for informational purposes and should not be construed as legal advice or an invitation to form an advocate-client relationship."
  }
};

function WhyWorkWithMe() {
  const values = [
    {
      icon: "✓",
      title: "Professional Commitment",
      text: "Punctual filings, disciplined follow-ups, and consistent attention to court schedules."
    },
    {
      icon: "♙",
      title: "Client-Focused Approach",
      text: "Taking time to understand your situation thoroughly so legal steps align with your needs."
    },
    {
      icon: "⬡",
      title: "Ethical Legal Practice",
      text: "Strict adherence to Bar Council of India standards, confidentiality, and integrity."
    },
    {
      icon: "✉",
      title: "Honest Communication",
      text: "Plain-language explanations of legal options and transparent fee discussions."
    },
    {
      icon: "▤",
      title: "Dedicated Legal Research",
      text: "Careful study of applicable statutes, recent precedents, and documentation."
    }
  ];

  return (
    <section className="section section-white">
      <div className="container why-grid">

        <div className="section-heading">
          <span className="eyebrow">Why Work With Me</span>

          <h2>Values That Guide Every Case</h2>

          <p>
            As a practising advocate building my career,
            I dedicate personal attention and thorough
            preparation to every client matter.
          </p>
        </div>

        <div className="values-list">
          {values.map((item, index) => (
            <div className="value-card" key={index}>
              <span className="value-icon">{item.icon}</span>

              <div>
                <h3>{item.title}</h3>
                <p>{item.text}</p>
              </div>
            </div>
          ))}
        </div>

      </div>
    </section>
  );
}

export default function App() {
  const [policy, setPolicy] = useState(null);

  return (
    <>
      <Navbar />

      <main>
        <Hero />

        <About />

        <PracticeAreas />

        <Journey />

        <WhyWorkWithMe />

        <Contact />
      </main>

      <Footer onOpenPolicy={setPolicy} />

      {policy && (
        <div
          className="modal-backdrop"
          onClick={() => setPolicy(null)}
        >
          <div
            className="policy-modal"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="modal-heading">

              <h2>{policies[policy].title}</h2>

              <button
                className="icon-button"
                onClick={() => setPolicy(null)}
                aria-label="Close policy dialog"
              >
                <X size={22} />
              </button>

            </div>

            <p>{policies[policy].body}</p>
          </div>
        </div>
      )}
    </>
  );
}