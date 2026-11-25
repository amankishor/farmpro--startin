"use client";

import { useState } from "react";
import { Icon } from "../home/icons";
import { contactEmail, officeAddress, officeMapUrl } from "../../contact-details";
import "./contact.css";

const contactDetails = [
  {
    icon: "pin",
    label: "Office Address",
    value: officeAddress,
    href: officeMapUrl,
    external: true,
  },
  { icon: "mail", label: "Email Us", value: contactEmail, href: `mailto:${contactEmail}` },
  { icon: "phone", label: "Call Us", value: "+91 9696171705", href: "tel:+919696171705" },
];

function Field({ children, icon, label, required }) {
  return (
    <label className="farmpro-contact-field">
      <span>{label}{required && <b aria-hidden="true"> *</b>}</span>
      <span className="farmpro-contact-input">
        <Icon name={icon} size={18} />
        {children}
      </span>
    </label>
  );
}

export default function Contact() {
  const [draftUrl, setDraftUrl] = useState("");

  function submit(event) {
    event.preventDefault();
    const fields = new FormData(event.currentTarget);
    const name = String(fields.get("fullName")).trim();
    const email = String(fields.get("email")).trim();
    const phone = String(fields.get("phone")).trim();
    const message = String(fields.get("message")).trim();
    const lines = [`Full Name: ${name}`, `Email Address: ${email}`];
    if (phone) lines.push(`Phone Number: ${phone}`);
    lines.push("", "Message:", message);
    const subject = encodeURIComponent("FarmPro Website Enquiry");
    const body = encodeURIComponent(lines.join("\r\n"));
    const url = `mailto:${contactEmail}?subject=${subject}&body=${body}`;

    setDraftUrl(url);
    window.location.href = url;
  }

  return (
    <main id="main-content" className="farmpro-contact">
      <section className="farmpro-contact-hero" aria-labelledby="farmpro-contact-title">
        <div className="farmpro-contact-hero-photo" aria-hidden="true" />
        <div className="farmpro-contact-wrap farmpro-contact-hero-inner">
          <p className="farmpro-contact-eyebrow">Contact Us</p>
          <h1 id="farmpro-contact-title">Get in Touch with <strong>FarmPro</strong></h1>
          <p>Have a question, business enquiry or partnership proposal?<br />We’re here to help.</p>
        </div>
      </section>

      <section className="farmpro-contact-main" aria-labelledby="farmpro-contact-heading">
        <div className="farmpro-contact-plant" aria-hidden="true" />
        <div className="farmpro-contact-wrap farmpro-contact-grid">
          <div className="farmpro-contact-intro">
            <p className="farmpro-contact-eyebrow">Let’s Connect</p>
            <h2 id="farmpro-contact-heading">Growing Together,<br />Through Collaboration</h2>
            <p>At FarmPro, we believe in building meaningful, long-term relationships through trust, innovation and global partnerships for a stronger, more sustainable agricultural future.</p>
            <address className="farmpro-contact-details">
              {contactDetails.map(({ icon, label, value, href, external }) => {
                const details = (
                  <>
                    <span className="farmpro-contact-detail-icon"><Icon name={icon} size={24} /></span>
                    <span><strong>{label}</strong><span>{value}</span></span>
                    {href && <span aria-hidden="true" className="farmpro-contact-detail-arrow">
                      <svg viewBox="0 0 18 18" width="16" height="16" fill="none">
                        <path d="M3 9h12m-4-4 4 4-4 4" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round" />
                      </svg>
                    </span>}
                  </>
                );
                return href ? (
                  <a
                    key={label}
                    href={href}
                    target={external ? "_blank" : undefined}
                    rel={external ? "noopener noreferrer" : undefined}
                    className="farmpro-contact-detail"
                  >
                    {details}
                  </a>
                ) : (
                  <div key={label} className="farmpro-contact-detail">{details}</div>
                );
              })}
            </address>
          </div>

          <div className="farmpro-contact-card">
            <div className="farmpro-contact-card-head">
              <span><Icon name="mail" size={27} /></span>
              <div>
                <h2>Send Us a Message</h2>
                <p>Fill out the form to open an email draft with your details.</p>
              </div>
            </div>
            <form className="farmpro-contact-form" onSubmit={submit}>
              <div className="farmpro-contact-form-grid">
                <Field icon="people" label="Full Name" required>
                  <input name="fullName" placeholder="Enter your full name" autoComplete="name" required />
                </Field>
                <Field icon="mail" label="Email Address" required>
                  <input type="email" name="email" placeholder="you@example.com" autoComplete="email" required />
                </Field>
                <Field icon="phone" label="Phone Number (Optional)">
                  <input type="tel" name="phone" placeholder="Your contact number" autoComplete="tel" />
                </Field>
              </div>
              <Field icon="mail" label="Your Message" required>
                <textarea name="message" placeholder="Tell us how we can help you..." rows={4} required />
              </Field>
              <button type="submit" className="farmpro-contact-submit">
                <span><Icon name="send" size={19} /> Send Enquiry</span>
                <span aria-hidden="true">→</span>
              </button>
              {draftUrl && (
                <div className="farmpro-contact-feedback">
                  <p role="status">Review your draft in your email app and select Send.</p>
                  <a href={draftUrl}>Open the email draft again</a>
                </div>
              )}
            </form>
          </div>
        </div>
      </section>

    </main>
  );
}
