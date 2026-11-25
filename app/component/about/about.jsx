"use client";

import Image from "next/image";
import Link from "next/link";
import { useEffect, useRef } from "react";
import { gsap } from "gsap";
import { companyValues } from "../home/CompanyValues";
import { Icon } from "../home/icons";
import { imageAssets } from "../home/imageAssets";
import "./about.css";

const companyHighlights = [
  ["shield", "Crop Protection Solutions"],
  ["flask", "Innovation & R&D"],
  ["handshake", "Trusted Partnerships"],
  ["chart", "Sustainable Growth"],
];

export default function About() {
  const page = useRef(null);

  useEffect(() => {
    const motion = gsap.matchMedia();
    motion.add("(prefers-reduced-motion: no-preference)", () => {
      const tweens = new Map();
      const observer = new IntersectionObserver((entries) => {
        for (const entry of entries) {
          if (!entry.isIntersecting) continue;
          tweens.get(entry.target)?.play();
          observer.unobserve(entry.target);
        }
      }, { threshold: 0.12 });

      for (const section of page.current.querySelectorAll("[data-about-animate]")) {
        const tween = gsap.from(section.querySelectorAll("[data-about-reveal]"), {
          opacity: 0,
          y: 18,
          duration: 0.52,
          stagger: 0.12,
          ease: "power2.out",
          paused: true,
          clearProps: "opacity,transform",
        });
        tweens.set(section, tween);
        observer.observe(section);
      }

      return () => observer.disconnect();
    });

    return () => motion.revert();
  }, []);

  return (
    <main id="main-content" className="farmpro-about" ref={page}>
      <section className="farmpro-about-hero" aria-labelledby="farmpro-about-title" data-about-animate>
        <div className="farmpro-about-intro" data-about-reveal>
          <p className="farmpro-about-label">About Us</p>
          <h1 id="farmpro-about-title">Who We <strong>Are</strong></h1>
          <p className="farmpro-about-lead">
            <strong>FarmPro Agritech Private Limited</strong> is a forward-looking agrochemical
            company delivering innovative, high-quality, responsible crop protection solutions
            for productive and sustainable agriculture.
          </p>
          <ul className="farmpro-about-highlights">
            {companyHighlights.map(([icon, label]) => (
              <li key={label}>
                <span><Icon name={icon} size={24} /></span>
                <strong>{label}</strong>
              </li>
            ))}
          </ul>
          <Link href="#our-philosophy" className="farmpro-about-button">
            Our Philosophy <span aria-hidden="true">→</span>
          </Link>
        </div>
        <div className="farmpro-about-field">
          <Image
            src={imageAssets.hero}
            alt="Green crop rows at sunset"
            fill
            priority
            sizes="(max-width: 720px) 100vw, 54vw"
          />
        </div>
      </section>

      <section id="our-story" className="farmpro-about-story" data-about-animate>
        <div className="farmpro-about-story-photo" role="img" aria-label="A farmer and agricultural adviser working together in a field" />
        <div className="farmpro-about-story-copy" data-about-reveal>
          <p className="farmpro-about-label">Our Company Story</p>
          <h2>Built on Partnerships.<br />Driven by a <em>Purpose.</em></h2>
          <p>We bring together global agrochemical expertise and Indian manufacturing capabilities to support long-term business growth and better outcomes for Indian farmers.</p>
          <p id="our-philosophy">We build businesses through partnerships, not just transactions. That means sharing knowledge, identifying opportunities together and taking an active interest in our partners’ success.</p>
        </div>
      </section>

      <section className="farmpro-about-direction" aria-labelledby="farmpro-about-direction-title" data-about-animate>
        <div className="farmpro-about-wrap">
          <header className="farmpro-about-direction-heading" data-about-reveal>
            <div className="farmpro-about-direction-brand">
              <Image src="/farmpro-logo.webp" alt="FarmPro" width={180} height={59} />
            </div>
            <h2 id="farmpro-about-direction-title">Vision &amp; Mission</h2>
          </header>
          <div className="farmpro-about-direction-grid">
            <article data-about-reveal>
              <div className="farmpro-about-direction-card-head">
                <span><Icon name="summit" size={47} /></span>
                <h3>Our Vision</h3>
              </div>
              <p>To become India’s most trusted and respected agrochemical enterprise, bringing together global capabilities and excellence in Indian manufacturing to unlock growth opportunities and create sustainable long-term value for businesses and partners, while ultimately benefiting farmers.</p>
            </article>
            <article data-about-reveal>
              <div className="farmpro-about-direction-card-head">
                <span><Icon name="target" size={47} /></span>
                <h3>Our Mission</h3>
              </div>
              <p>To connect global agrochemical expertise with India’s growth through market access, trusted partnerships and research and innovation in off-patent products, creating long-term value for businesses while helping Indian farmers access high-quality products at competitive prices.</p>
            </article>
          </div>
        </div>
      </section>

      <section id="core-values" className="farmpro-about-values">
        <div className="farmpro-about-wrap">
          <p className="farmpro-about-label">Our Core Values</p>
          <h2>The Principles That <em>Guide Us.</em></h2>
          <div className="farmpro-about-value-grid">
            {companyValues.map(([icon, title, description]) => (
              <article key={title}>
                <span><Icon name={icon} size={24} /></span>
                <h3>{title}</h3>
                <p>{description}</p>
              </article>
            ))}
          </div>
        </div>
      </section>

      <section className="farmpro-about-partnership">
        <div className="farmpro-about-wrap">
          <div>
            <p className="farmpro-about-label">Partnerships</p>
            <h2>Your Window to <em>India.</em></h2>
            <p>Explore India’s agrochemical market, manufacturing capabilities and business networks with FarmPro.</p>
          </div>
          <Link href="/contact" className="farmpro-about-button">Discuss a Partnership <span aria-hidden="true">→</span></Link>
        </div>
      </section>
    </main>
  );
}
