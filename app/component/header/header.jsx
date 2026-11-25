"use client";

import Image from "next/image";
import Link from "next/link";
import { useEffect, useId, useRef, useState } from "react";
import { gsap } from "gsap";

const launchLines = [
  ["intro", "Get Ready!"],
  ["headline", "Launching Soon"],
  ["date", "1st January 2027"],
];

function LaunchAnnouncement() {
  const announcement = useRef(null);

  useEffect(() => {
    const motion = gsap.matchMedia();
    motion.add("(prefers-reduced-motion: no-preference)", () => {
      const badge = announcement.current;
      const targets = badge.querySelectorAll("[data-launch-typing]");
      const timeline = gsap.timeline();
      gsap.set(badge, { "--launch-line-progress": 0 });
      targets.forEach((target, index) => {
        const text = launchLines[index][1];
        const progress = { letters: 0 };
        target.textContent = "";
        timeline.to(progress, {
          letters: text.length,
          duration: text.length * 0.035,
          ease: "none",
          snap: { letters: 1 },
          onUpdate: () => {
            target.textContent = text.slice(0, progress.letters);
          },
        });
      });
      timeline.to(badge, {
        "--launch-line-progress": 1,
        duration: 0.22,
        ease: "power2.out",
      });
      return () => {
        targets.forEach((target, index) => {
          target.textContent = launchLines[index][1];
        });
      };
    });
    return () => motion.revert();
  }, []);

  return (
    <div className="farmpro-launch" ref={announcement}>
      <span className="sr-only">Get Ready! Launching Soon, 1st January 2027.</span>
      {launchLines.map(([kind, text]) => (
        <span key={kind} className={`farmpro-launch-line farmpro-launch-${kind}`} aria-hidden="true">
          <span className="farmpro-launch-measure">{text}</span>
          <span data-launch-typing>{text}</span>
        </span>
      ))}
    </div>
  );
}

export default function Header() {
  const mobileId = useId();
  const [menu, setMenu] = useState(false);
  const closeMenu = () => setMenu(false);

  return (
    <header className="farmpro-header">
      <style>{`
        .farmpro-header { position: sticky; top: 0; z-index: 30; height: 89px; background: #fafaf6; color: #000; border-bottom: 1px solid #e5e8dd; }
        .farmpro-header-inner { width: min(1280px, 88%); height: 100%; margin-inline: auto; display: flex; align-items: center; justify-content: space-between; gap: 20px; }
        .farmpro-header-brand { flex: 0 0 260px; }
        .farmpro-header-brand a { position: absolute; top: 50%; left: clamp(2px, 2vw, 26px); transform: translateY(-50%); }
        .farmpro-header-brand img { width: 260px; height: 89px; object-fit: contain; }
        .farmpro-desktop-nav { position: absolute; top: 0; left: 36.5%; display: flex; align-items: center; height: 100%; transform: translateX(-50%); }
        .farmpro-header a { text-decoration: none; }
        .farmpro-desktop-nav > a { font-size: 12px; font-weight: 600; white-space: nowrap; position: relative; }
        .farmpro-desktop-nav > a::after {
          position: absolute;
          inset: auto 0 -7px;
          height: 2px;
          border-radius: 2px;
          background: linear-gradient(90deg, #198342 70%, #ff8d0a 70%);
          content: "";
          opacity: 0;
        }
        .farmpro-desktop-nav > a:is(:hover, :focus-visible)::after { opacity: 1; }
        @font-face {
          font-family: "FarmPro Courgette";
          src: url("/fonts/courgette-latin.woff2") format("woff2");
          font-style: italic;
          font-weight: 400;
          font-display: swap;
        }
        .farmpro-launch {
          display: grid;
          justify-items: center;
          width: max-content;
          color: #176044;
          font-family: "FarmPro Courgette", "Z003", "Brush Script MT", cursive;
          font-style: italic;
          line-height: 1;
          transform: rotate(-7deg);
        }
        .farmpro-launch::after {
          width: 62%;
          height: 2px;
          margin-top: 5px;
          border-radius: 2px;
          background: linear-gradient(90deg, #198342 70%, #ff8d0a 70%);
          transform: scaleX(var(--launch-line-progress, 1));
          transform-origin: left;
          content: "";
        }
        .farmpro-desktop-nav .farmpro-launch {
          position: absolute;
          left: calc(100% + clamp(24px, 4vw, 65px));
        }
        .farmpro-launch-line {
          position: relative;
          white-space: pre;
        }
        .farmpro-launch-measure { visibility: hidden; }
        .farmpro-launch-line [data-launch-typing] {
          position: absolute;
          inset: 0;
        }
        .farmpro-launch-intro {
          justify-self: start;
          font-size: clamp(13px, 1.4vw, 18px);
        }
        .farmpro-launch-headline {
          margin-left: .35em;
          color: #e86e13;
          font-size: clamp(20px, 2.1vw, 29px);
          font-weight: 800;
        }
        .farmpro-launch-date {
          margin-top: 3px;
          font-size: clamp(12px, 1.25vw, 16px);
        }
        .farmpro-header-contact { display: inline-flex; align-items: center; gap: 28px; position: relative; top: -3px; min-height: 48px; padding: 11px 19px; border: 1px solid #dce7df; border-radius: 12px; background: #fff; color: #173d30; font-size: 14px; font-weight: 700; white-space: nowrap; cursor: pointer; transition: background-color .18s, color .18s; }
        .farmpro-header-contact:is(:hover, :focus-visible) { border-color: #ff8d0a; background: #ff8d0a; color: #161616; }
        .farmpro-header-contact > span { display: inline-grid; place-items: center; align-self: center; font-size: 19px; line-height: 1; }
        .farmpro-mobile-toggle, .farmpro-mobile-nav { display: none; }
        @media (max-width: 1050px) {
          .farmpro-desktop-nav { display: none; }
          .farmpro-header-contact { margin-left: auto; }
          .farmpro-mobile-toggle { display: block; width: 44px; height: 44px; color: #173d30; font-size: 25px; cursor: pointer; }
          .farmpro-mobile-about { display: flex; align-items: center; flex-wrap: wrap; gap: 12px 24px; }
          .farmpro-mobile-nav { display: grid; gap: 18px; position: absolute; inset: 100% 0 auto; max-height: calc(100dvh - 89px); overflow-y: auto; padding: 24px 6%; background: #fafaf6; border-bottom: 1px solid #e5e8dd; }
        }
        @media (max-width: 600px) {
          .farmpro-header-brand { flex-basis: min(230px, 65vw); }
          .farmpro-header-brand img { width: min(230px, 65vw); height: 79px; }
          .farmpro-header-contact { display: none; }
        }
      `}</style>
      <div className="farmpro-header-inner">
        <div className="farmpro-header-brand">
          <Link href="/" prefetch={false} aria-label="FarmPro home">
            <Image src="/farmpro-header-footer-logo-transparent.png" alt="FarmPro – Rooted in Trust" width={260} height={89} />
          </Link>
        </div>
        <nav className="farmpro-desktop-nav" aria-label="Main navigation">
          <Link href="/about">About FarmPro</Link>
          <LaunchAnnouncement />
        </nav>
        <Link href="/contact" className="farmpro-header-contact">
          Let’s connect <span aria-hidden="true">↗</span>
        </Link>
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
        <nav id={mobileId} className="farmpro-mobile-nav" aria-label="Mobile navigation">
          <div className="farmpro-mobile-about">
            <Link href="/about" onClick={closeMenu}>About FarmPro</Link>
            <LaunchAnnouncement />
          </div>
          <Link href="/contact" onClick={closeMenu}>Let’s connect</Link>
        </nav>
      )}
    </header>
  );
}
