import React, { useRef, useState } from "react";
import emailjs from "@emailjs/browser";
import { socialLinks } from "../constants";

const Contact = () => {
  const formRef = useRef();
  const [form, setForm] = useState({ name: "", email: "", message: "" });
  const [loading, setLoading] = useState(false);

  const handleChange = (e) => {
    const { name, value } = e.target;
    setForm((prev) => ({ ...prev, [name]: value }));
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    setLoading(true);

    emailjs
      .send("service_56wedsu", "template_kaczewo", {
        from_name: form.name,
        to_name: "Jayesh",
        from_email: form.email,
        to_email: "jayesh.singh431@gmail.com",
        message: form.message,
      }, "PbNignAPHj6UstvQ7")
      .then(() => {
        setLoading(false);
        alert("Thank you — I will get back to you as soon as possible.");
        setForm({ name: "", email: "", message: "" });
      })
      .catch((error) => {
        setLoading(false);
        console.error(error);
        alert("Something went wrong. Please email me directly.");
      });
  };

  return (
    <section id="contact">
      <div className="contact-glow" aria-hidden />
      <div className="container">
        <div className="contact-inner">
          <div className="section-label reveal">Get in touch</div>
          <h2 className="section-title reveal reveal-d1">
            Let&apos;s build something
            <br />
            <em>beautiful</em> together.
          </h2>
          <p className="contact-desc reveal reveal-d2">
            I&apos;m open to full-stack, backend, and engineering roles. Whether you have a
            role in mind or just want to say hi — my inbox is always open.
          </p>
          <div className="contact-links-row reveal reveal-d2">
            {socialLinks.map((link) => (
              <a
                key={link.label}
                href={link.href}
                className="contact-chip"
                {...(link.href.startsWith("http")
                  ? { target: "_blank", rel: "noopener noreferrer" }
                  : {})}
              >
                {link.label}
              </a>
            ))}
          </div>
          <form
            ref={formRef}
            className="contact-form reveal reveal-d3"
            onSubmit={handleSubmit}
          >
            <div className="form-row">
              <div className="form-group">
                <label htmlFor="name">Your name</label>
                <input
                  id="name"
                  type="text"
                  name="name"
                  value={form.name}
                  onChange={handleChange}
                  placeholder="John Doe"
                  required
                />
              </div>
              <div className="form-group">
                <label htmlFor="email">Email address</label>
                <input
                  id="email"
                  type="email"
                  name="email"
                  value={form.email}
                  onChange={handleChange}
                  placeholder="john@example.com"
                  required
                />
              </div>
            </div>
            <div className="form-group">
              <label htmlFor="message">Message</label>
              <textarea
                id="message"
                name="message"
                rows={5}
                value={form.message}
                onChange={handleChange}
                placeholder="Tell me about your project..."
                required
              />
            </div>
            <button type="submit" className="form-submit" disabled={loading}>
              {loading ? "Sending…" : "Send Message ↗"}
            </button>
          </form>
        </div>
      </div>
    </section>
  );
};

export default Contact;
