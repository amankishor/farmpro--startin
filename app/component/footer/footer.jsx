"use client";

import Image from "next/image";
import Link from "next/link";
import { useState } from "react";
import { contactEmail, officeAddress, officeMapUrl } from "../../contact-details";
import { Icon } from "../home/icons";
import "./footer.css";

const quickLinks = ["Home", "About Us", "Innovation", "Sustainability", "Contact Us"];

const socialMarks = [
  ["LinkedIn", "in"],
  ["X", "𝕏"],
  ["YouTube", "▶"],
  ["Facebook", "f"],
  ["Instagram", "◎"],
];

function ContactIcon({ kind }) {
  const paths = {
    pin: "M20 10c0 5-8 11-8 11S4 15 4 10a8 8 0 1 1 16 0ZM12 7a3 3 0 1 0 0 6 3 3 0 0 0 0-6Z",
    mail: "M3 5h18v14H3zM3 6l9 7 9-7",
    phone: "m6 3 4 4-2 3c1.4 2.7 3.3 4.6 6 6l3-2 4 4-2 3C10 21 3 14 3 5Z",
  };

  return (
    <svg viewBox="0 0 24 24" width="23" height="23" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
      <path d={paths[kind]} />
    </svg>
  );
}

export default function Footer() {
  const [notice, setNotice] = useState("");

  return (
    <footer className="farmpro-footer" aria-label="FarmPro footer">
      <div className="farmpro-footer-body">
        <div className="farmpro-footer-columns">
          <div className="farmpro-footer-brand">
            <Link href="/" aria-label="FarmPro home" prefetch={false}>
              <Image src="/farmpro-header-footer-logo-transparent.png" alt="FarmPro — Rooted in Trust" width={2138} height={736} sizes="(max-width: 620px) 250px, 280px" className="farmpro-footer-logo" />
            </Link>
            <p>
              Connecting global agrochemical capabilities with India’s immense growth potential.
              Building a sustainable and prosperous future for farmers, together.
            </p>
            <ul className="farmpro-footer-socials" aria-label="Social platforms">
              {socialMarks.map(([name, mark]) => (
                <li key={name}><span className="sr-only">{name}</span><span aria-hidden="true">{mark}</span></li>
              ))}
            </ul>
          </div>

          <nav className="farmpro-footer-column" aria-label="Footer quick links">
            <h2>Quick Links</h2>
            <ul className="farmpro-footer-links">
              {quickLinks.map((label) => (
                <li key={label}>
                  <span aria-hidden="true">›</span>
                  <Link href={label === "Contact Us" ? "/#contact" : "/"} prefetch={false}>{label}</Link>
                </li>
              ))}
            </ul>
          </nav>

          <div id="contact" className="farmpro-footer-column">
            <h2>Contact Us</h2>
            <address className="farmpro-footer-contact">
              <div><ContactIcon kind="pin" /><a href={officeMapUrl} target="_blank" rel="noopener noreferrer">{officeAddress}</a></div>
              <div><ContactIcon kind="mail" /><a href={`mailto:${contactEmail}`}>{contactEmail}</a></div>
              <div><ContactIcon kind="phone" /><a href="tel:+919696171705">+91 9696171705</a></div>
              <div><Icon name="globe" size={23} /><span>www.farmproagri.com</span></div>
            </address>
          </div>

          <div className="farmpro-footer-column">
            <h2>Stay Connected</h2>
            <p>Get the latest updates on our products, innovations and agri-insights.</p>
            <form
              className="farmpro-footer-subscribe"
              autoComplete="off"
              onSubmit={(event) => {
                event.preventDefault();
                setNotice("Email updates are unavailable in this preview.");
              }}
            >
              <ContactIcon kind="mail" />
              <label className="sr-only" htmlFor="footer-email">Your email address</label>
              <input id="footer-email" name="farmpro_updates_address" type="email" autoComplete="off" placeholder="Your email address" required />
              <button type="submit" aria-label="Subscribe to updates">→</button>
            </form>
            {notice && <p role="status" className="farmpro-footer-notice">{notice}</p>}
          </div>
        </div>
        <div className="farmpro-footer-field" aria-hidden="true"><div /></div>
      </div>

      <div className="farmpro-footer-legal">
        <div className="farmpro-footer-legal-inner">
          <p>© 2026 FarmPro Agritech Pvt. Ltd. All Rights Reserved.</p>
          <ul aria-label="Legal and site information">
            <li>Privacy Policy</li>
            <li>Terms &amp; Conditions</li>
            <li>Sitemap</li>
          </ul>
        </div>
      </div>
    </footer>
  );
}
