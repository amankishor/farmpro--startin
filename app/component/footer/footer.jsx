"use client";

import Image from "next/image";
import Link from "next/link";
import { contactEmail, contactPhone, contactPhoneHref, officeAddress, officeMapUrl } from "../../contact-details";
import { Icon } from "../home/icons";
import "./footer.css";

const quickLinks = [
  { label: "Home", href: "/" },
  { label: "About FarmPro", href: "/about" },
  { label: "Management", href: "/management" },
  { label: "Our Philosophy", href: "/#our-philosophy" },
  { label: "Let’s Connect", href: "/contact" },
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
  return (
    <footer className="farmpro-footer" aria-label="FarmPro footer">
      <div className="farmpro-footer-body">
        <div className="farmpro-footer-columns">
          <div className="farmpro-footer-brand">
            <Link href="/" aria-label="FarmPro home" prefetch={false}>
              <Image src="/farmpro-brand-logo.webp" alt="FarmPro — Rooted in Trust" width={1000} height={344} sizes="(max-width: 620px) 250px, 280px" className="farmpro-footer-logo" />
            </Link>
            <p>
              Connecting global agrochemical capabilities with India’s immense growth potential.
              Building a sustainable and prosperous future for farmers together.
            </p>
          </div>

          <nav className="farmpro-footer-column" aria-label="Footer quick links">
            <h2>Quick Links</h2>
            <ul className="farmpro-footer-links">
              {quickLinks.map(({ label, href }) => (
                <li key={label}>
                  <span aria-hidden="true">›</span>
                  <Link href={href} prefetch={false}>{label}</Link>
                </li>
              ))}
            </ul>
          </nav>

          <div id="contact" className="farmpro-footer-column">
            <h2>Let&rsquo;s Connect</h2>
            <address className="farmpro-footer-contact">
              <div><ContactIcon kind="pin" /><a href={officeMapUrl} target="_blank" rel="noopener noreferrer">{officeAddress}</a></div>
              <div><ContactIcon kind="mail" /><a href={`mailto:${contactEmail}`}>{contactEmail}</a></div>
              <div><ContactIcon kind="phone" /><a href={contactPhoneHref}>{contactPhone}</a></div>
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
                const address = new FormData(event.currentTarget).get("farmpro_updates_address");
                const subject = encodeURIComponent("FarmPro email updates");
                const body = encodeURIComponent(`I would like to receive FarmPro updates at ${address}.`);
                window.location.href = `mailto:${contactEmail}?subject=${subject}&body=${body}`;
              }}
            >
              <ContactIcon kind="mail" />
              <label className="sr-only" htmlFor="footer-email">Your email address</label>
              <input id="footer-email" name="farmpro_updates_address" type="email" autoComplete="off" placeholder="Your email address" required />
              <button type="submit" aria-label="Open email to request updates">→</button>
            </form>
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
