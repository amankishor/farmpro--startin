"use client";

import Image from "next/image";
import Link from "next/link";
import { useId, useState } from "react";

const navigation = [
  { href: "/about", label: "About FarmPro" },
  { href: "/management", label: "Management" },
  { href: "/contact", label: "Let’s Connect" },
];

function LaunchNotice() {
  return <p className="farmpro-launch">Website <strong>Under Development</strong></p>;
}

export default function Header() {
  const mobileId = useId();
  const [menu, setMenu] = useState(false);

  return (
    <header className="farmpro-header">
      <style>{`
        .farmpro-header { position: sticky; top: 0; z-index: 30; background: #fafaf6; color: #173d30; border-bottom: 1px solid #e5e8dd; }
        .farmpro-header-inner { width: min(1280px, calc(100% - 48px)); min-height: 80px; margin-inline: auto; display: flex; align-items: center; gap: 24px; }
        .farmpro-header-brand { flex: 0 0 auto; }
        .farmpro-header-brand img { display: block; width: 234px; height: 80px; object-fit: contain; }
        .farmpro-desktop-group { display: flex; align-items: center; margin-left: 142px; }
        .farmpro-header-nav { display: flex; align-items: center; gap: 24px; }
        .farmpro-header-nav a { color: inherit; font-size: .9375rem; font-weight: 650; text-decoration: none; text-transform: uppercase; white-space: nowrap; }
        .farmpro-header-nav a { position: relative; }
        .farmpro-header-nav a:is(:hover, :focus-visible)::after { content: ""; position: absolute; left: 0; right: 0; bottom: -5px; height: 1px; background: linear-gradient(90deg, #198342 70%, #ff8d0a 70%); }
        @font-face {
          font-family: "FarmPro Courgette";
          src: url("/fonts/courgette-latin.woff2") format("woff2");
          font-style: italic;
          font-display: swap;
        }
        .farmpro-launch { margin: 0; color: #176044; text-align: center; font: italic clamp(1rem, 1.45cqw, 1.5rem)/1.2 "FarmPro Courgette", cursive; text-transform: uppercase; }
        .farmpro-desktop-group a { font-size: .84375rem; }
        .farmpro-header-inner > .farmpro-launch { flex-shrink: 0; margin-left: auto; font-size: 1.25rem; }
        .farmpro-launch strong { color: #b74d0b; }
        .farmpro-launch::after { content: ""; display: block; width: 62%; height: 2px; margin: 5px auto 0; background: linear-gradient(90deg, #198342 70%, #ff8d0a 70%); }
        .farmpro-mobile-toggle, .farmpro-mobile-nav { display: none; }
        @media (max-width: 1150px) {
          .farmpro-header-inner { width: 88%; min-height: 74px; gap: 10px; justify-content: space-between; }
          .farmpro-header-brand img { width: clamp(100px, 30cqw, 200px); height: 74px; }
          .farmpro-desktop-group, .farmpro-header-inner > .farmpro-launch { display: none; }
          .farmpro-mobile-toggle { display: block; flex: 0 0 44px; height: 44px; color: inherit; font-size: 24px; cursor: pointer; }
          .farmpro-mobile-nav { display: grid; justify-items: start; gap: 16px; padding: 16px 4% 20px; }
        }
      `}</style>
      <div className="farmpro-header-inner">
        <Link className="farmpro-header-brand" href="/" prefetch={false} aria-label="FarmPro home">
          <Image src="/farmpro-header-footer-logo-transparent.png" alt="FarmPro – Rooted in Trust" width={260} height={89} />
        </Link>
        <div className="farmpro-desktop-group">
          <nav className="farmpro-header-nav" aria-label="Main navigation">
            {navigation.map(({ href, label }) => <Link key={href} href={href}>{label}</Link>)}
          </nav>
        </div>
        <LaunchNotice />
        <button
          type="button"
          className="farmpro-mobile-toggle"
          aria-expanded={menu}
          aria-controls={mobileId}
          aria-label={menu ? "Close menu" : "Open menu"}
          onClick={() => setMenu((current) => !current)}
        >
          {menu ? "×" : "☰"}
        </button>
      </div>
      {menu && (
        <nav id={mobileId} className="farmpro-header-nav farmpro-mobile-nav" aria-label="Mobile navigation">
          <LaunchNotice />
          {navigation.map(({ href, label }) => (
            <Link key={href} href={href} onClick={() => setMenu(false)}>{label}</Link>
          ))}
        </nav>
      )}
    </header>
  );
}
