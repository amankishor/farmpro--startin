"use client";

import Image from "next/image";
import Link from "next/link";
import { useId, useState } from "react";

const navigation = [
  { href: "/", label: "Home" },
  { href: "/about", label: "About FarmPro" },
  { href: "/management", label: "Management" },
  { href: "/contact", label: "Let’s Connect" },
];

function LaunchNotice() {
  return (
    <div className="farmpro-launch">
      <Image
        className="farmpro-company-wordmark"
        src="/farmpro-company-wordmark.webp"
        alt="FarmPro Agritech Private Limited"
        width={1100}
        height={47}
        sizes="(max-width: 620px) 86vw, 365px"
      />
      <p>Website <strong>Under Development</strong></p>
    </div>
  );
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
        .farmpro-desktop-group { display: flex; align-items: center; margin-left: clamp(45px, 6.5cqw, 90px); }
        .farmpro-header-nav { display: flex; align-items: center; gap: 24px; }
        .farmpro-header-nav a { color: inherit; font-size: .9375rem; font-weight: 650; text-decoration: none; text-transform: uppercase; white-space: nowrap; }
        .farmpro-header-nav a { position: relative; }
        .farmpro-header-nav a:is(:hover, :focus-visible)::after { content: ""; position: absolute; left: 0; right: 0; bottom: -5px; height: 1px; background: linear-gradient(90deg, #198342 70%, #ff8d0a 70%); }
        .farmpro-launch { display: grid; justify-items: center; gap: 12px; width: min(365px, 86%); color: #176044; text-align: center; }
        .farmpro-company-wordmark { display: block; width: 100%; height: auto; }
        .farmpro-launch p { margin: 0; font-size: .75rem; font-weight: 700; line-height: 1.2; text-transform: uppercase; }
        .farmpro-desktop-group a { font-size: .84375rem; }
        .farmpro-header-inner > .farmpro-launch { position: relative; align-self: stretch; flex-shrink: 0; width: clamp(255px, 27cqw, 365px); margin-left: auto; margin-right: 10px; }
        .farmpro-header-inner > .farmpro-launch .farmpro-company-wordmark { position: absolute; top: 50%; transform: translateY(-50%); }
        .farmpro-header-inner > .farmpro-launch p { position: absolute; bottom: 5px; }
        .farmpro-launch strong { color: #b74d0b; font-weight: inherit; }
        .farmpro-mobile-toggle, .farmpro-mobile-nav { display: none; }
        @media (min-width: 761px) and (max-width: 1150px) {
          .farmpro-header-inner { width: calc(100% - 24px); gap: clamp(12px, 2cqw, 22px); }
          .farmpro-header-brand img { width: clamp(145px, 18cqw, 208px); height: 80px; }
          .farmpro-desktop-group { margin-left: auto; }
          .farmpro-desktop-group .farmpro-header-nav { gap: clamp(9px, 1.4cqw, 18px); }
          .farmpro-desktop-group a { font-size: clamp(.7rem, 1.18cqw, .84375rem); }
          .farmpro-header-inner > .farmpro-launch { width: clamp(195px, 25cqw, 285px); margin-inline: auto 0; }
          .farmpro-header-inner > .farmpro-launch p { font-size: .6875rem; }
        }
        @media (max-width: 760px) {
          .farmpro-header-inner { width: 88%; min-height: 74px; gap: 10px; justify-content: space-between; }
          .farmpro-header-brand img { width: clamp(100px, 30cqw, 200px); height: 74px; }
          .farmpro-desktop-group, .farmpro-header-inner > .farmpro-launch { display: none; }
          .farmpro-mobile-toggle { display: block; flex: 0 0 44px; height: 44px; color: inherit; font-size: 24px; cursor: pointer; }
          .farmpro-mobile-nav { display: grid; justify-items: start; gap: 16px; padding: 16px 4% 20px; }
        }
      `}</style>
      <div className="farmpro-header-inner">
        <Link className="farmpro-header-brand" href="/" prefetch={false} aria-label="FarmPro home">
          <Image src="/farmpro-brand-logo.webp" alt="FarmPro – Rooted in Trust" width={260} height={89} />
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
