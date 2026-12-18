import { useState } from "react";

import {
  Phone,
  Mail,
  MapPin,
  MessageCircle
} from "lucide-react";

export default function Contact() {

  const [form, setForm] = useState({
    name: "",
    email: "",
    phone: "",
    message: ""
  });

  const [feedback, setFeedback] = useState("");

  const handleChange = (e) => {

    setForm({
      ...form,
      [e.target.name]: e.target.value
    });

  };

  const handleSubmit = (e) => {

    e.preventDefault();

    const subject = encodeURIComponent(
      `Consultation inquiry from ${form.name}`
    );

    const body = encodeURIComponent(
      `Name: ${form.name}\nEmail: ${form.email}\nPhone: ${form.phone}\n\nMessage: ${form.message}`
    );

    setFeedback("Opening your email application...");

    window.location.href =
      `mailto:advocate.name@yourdomain.in?subject=${subject}&body=${body}`;

  };

  return (
    <section id="contact" className="section section-muted">

      <div className="container contact-grid">

        <div className="contact-info">

          <div className="section-heading">

            <span className="eyebrow">
              Contact Me
            </span>

            <h2>
              Schedule a Consultation
            </h2>

            <p>
              Reach out to discuss your legal query
              or arrange an appointment at my chamber.
            </p>

          </div>

          <div className="contact-details">

            <div className="contact-detail">

              <Phone />

              <div>
                <span>Phone</span>
                <a href="tel:+919800000000">
                  +91 [98XXX XXXXX]
                </a>
              </div>

            </div>

            <div className="contact-detail">

              <Mail />

              <div>
                <span>Email</span>
                <a href="mailto:advocate.name@yourdomain.in">
                  advocate.name@yourdomain.in
                </a>
              </div>

            </div>

            <div className="contact-detail">

              <MapPin />

              <div>
                <span>Office Address</span>

                <p>
                  [Chamber / Office No., Building Name,
                  Near District Court, City, State – PIN Code]
                </p>
              </div>

            </div>

          </div>

          <a
            href="https://wa.me/919800000000"
            target="_blank"
            rel="noopener noreferrer"
            className="button button-whatsapp"
          >
            <MessageCircle size={19} />
            Chat on WhatsApp
          </a>

        </div>

        <form
          className="contact-form"
          onSubmit={handleSubmit}
        >

          <label>
            Name

            <input
              type="text"
              name="name"
              value={form.name}
              onChange={handleChange}
              placeholder="Enter your full name"
              required
            />
          </label>

          <div className="form-row">

            <label>
              Email

              <input
                type="email"
                name="email"
                value={form.email}
                onChange={handleChange}
                placeholder="yourname@domain.in"
                required
              />
            </label>

            <label>
              Phone Number

              <input
                type="tel"
                name="phone"
                value={form.phone}
                onChange={handleChange}
                placeholder="+91 98XXX XXXXX"
                required
              />
            </label>

          </div>

          <label>
            Message

            <textarea
              name="message"
              rows="4"
              value={form.message}
              onChange={handleChange}
              placeholder="Briefly describe your legal query"
              required
            />
          </label>

          <div className="form-bottom">

            <button
              type="submit"
              className="button button-primary"
            >
              Send Message
            </button>

            {feedback && (
              <p className="form-feedback">
                {feedback}
              </p>
            )}

          </div>

        </form>

      </div>

    </section>
  );
}