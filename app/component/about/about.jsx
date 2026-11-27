"use client";

import { useEffect, useRef } from "react";
import { gsap } from "gsap";
import Image from "next/image";
import { Icon } from "../home/icons";
import { imageAssets } from "../home/imageAssets";
import "./about.css";

const highlights = [
  ["people", "25+ Years", "Leadership experience"],
  ["flask", "R&D", "Driven innovation"],
  ["gear", "Manufacturing", "Industry expertise"],
  ["handshake", "Global Network", "Long-term partnerships"],
];

const capabilities = [
  ["flask", "Molecule Development"],
  ["gear", "Strategic Manufacturing"],
  ["handshake", "Global Partnerships"],
  ["sprout", "Market Access"],
];

const seedling = "/images/optimized/farmpro-about-seedling.webp";

export default function About() {
  const about = useRef(null);

  useEffect(() => {
    const motion = gsap.matchMedia();
    motion.add("(hover: hover) and (pointer: fine) and (prefers-reduced-motion: no-preference)", () => {
      const cleanups = [];
      for (const target of about.current.querySelectorAll("[data-card-hover]")) {
        const animation = gsap.to(target, {
          paused: true,
          y: -4,
          boxShadow: "0 12px 24px rgba(16, 73, 25, 0.22)",
          duration: 0.28,
          ease: "power2.out",
        });
        const enter = () => animation.play();
        const leave = () => animation.reverse();
        target.addEventListener("pointerenter", enter);
        target.addEventListener("pointerleave", leave);
        cleanups.push(() => {
          target.removeEventListener("pointerenter", enter);
          target.removeEventListener("pointerleave", leave);
        });
      }
      return () => cleanups.forEach((cleanup) => cleanup());
    });
    return () => motion.revert();
  }, []);
  return (
    <main id="main-content" className="farmpro-about" ref={about}>
      <section className="farmpro-about-hero" aria-labelledby="farmpro-about-title">
        <div className="farmpro-about-intro">
          <h1 id="farmpro-about-title">Who We <em>Are</em></h1>
          <h2>Connecting Global Agrochemical Partners with India</h2>
          <p>FarmPro is an India-based agrochemical company. We help partners identify promising molecules, develop products and access manufacturing and sourcing opportunities in India.</p>
        </div>
        <div className="farmpro-about-field">
          <Image src="/images/optimized/farmpro-about-sunrise.webp" alt="Sunrise over green crop rows and tree-covered hills framed by leaves" fill priority sizes="(max-width: 760px) 100vw, min(58vw, 775px)" />
        </div>
      </section>

      <section id="our-story" className="farmpro-about-wrap farmpro-about-story" aria-labelledby="farmpro-story-title">
        <div className="farmpro-about-story-photo">
          <Image src="/images/optimized/farmpro-about-story.webp" alt="Farmer and agricultural adviser reviewing information in a crop field" fill sizes="(max-width: 760px) 100vw, 35vw" />
        </div>
        <div id="management">
          <h2 id="farmpro-story-title">A Trusted Partner in <em>Agrochemical Innovation</em></h2>
          <p>Backed by <strong>over 25 years of leadership experience</strong> in the agrochemical industry, we bring expertise, spanning market development, manufacturing, research and development, regulatory affairs and long-term global partnerships.</p>
          <ul className="farmpro-about-highlights">
            {highlights.map(([icon, title, description]) => (
              <li key={title}><Icon name={icon} size={31} /><strong>{title}</strong><span>{description}</span></li>
            ))}
          </ul>
        </div>
      </section>

      <section id="what-we-do" className="farmpro-about-wrap farmpro-about-capabilities" aria-labelledby="farmpro-capabilities-title">
        <div>
          <p className="farmpro-about-label">Our Capabilities</p>
          <h2 id="farmpro-capabilities-title">What we <em>do</em></h2>
          <p>Our experience and industry understanding enable us to identify emerging opportunities, develop differentiated products and connect the right molecules with markets where they can create the greatest value for our partners.</p>
          <p className="farmpro-about-focus-copy">Our primary focus is to identify, develop and deliver quality, differentiated agrochemical molecules at competitive prices through global partnerships, strategic sourcing and manufacturing facilities in India.</p>
          <ul className="farmpro-about-highlights">
            {capabilities.map(([icon, title]) => (
              <li key={title}><Icon name={icon} size={36} /><strong>{title}</strong></li>
            ))}
          </ul>
        </div>
        <div className="farmpro-about-collage" aria-hidden="true">
          <div><Image src={seedling} alt="" fill sizes="(max-width: 760px) 45vw, 24vw" /></div>
          <div><Image src="/images/optimized/farmpro-about-lab.webp" alt="" fill sizes="(max-width: 760px) 45vw, 24vw" /></div>
          <div><Image src={imageAssets.hero} alt="" fill sizes="(max-width: 760px) 45vw, 24vw" /></div>
        </div>
      </section>

      <div className="farmpro-about-wrap farmpro-about-direction">
        <section className="farmpro-about-mission" data-card-hover aria-labelledby="farmpro-mission-title" style={{ backgroundImage: `linear-gradient(90deg, #123b20 20%, #123b20e8 55%, #123b2000), url(${seedling})` }}>
          <h2 id="farmpro-mission-title"><Icon name="target" size={31} /> Our <em>Mission</em></h2>
          <p>To identify, develop and deliver quality, differentiated agrochemical molecules at competitive prices through global partnerships, strategic sourcing and advanced manufacturing.</p>
        </section>
        <section className="farmpro-about-vision" data-card-hover aria-labelledby="farmpro-vision-title" style={{ backgroundImage: `linear-gradient(90deg, #fcf5e5 25%, #fcf5e5db 62%, #fcf5e500), url(${imageAssets.hero})` }}>
          <h2 id="farmpro-vision-title"><Icon name="eye" size={31} /> Our <em>Vision</em></h2>
          <p>To be a trusted global agrochemical partner, connecting innovative solutions with India and emerging markets to support productive and sustainable agriculture.</p>
        </section>
      </div>

      <section className="farmpro-about-wrap farmpro-about-commitment" data-card-hover aria-labelledby="farmpro-commitment-title">
        <div className="farmpro-about-commitment-photo"><Image src={seedling} alt="" fill sizes="(max-width: 760px) 100vw, 35vw" /></div>
        <div className="farmpro-about-commitment-copy">
          <h2 id="farmpro-commitment-title"><Icon name="sprout" size={33} /> Our <em>Commitment</em></h2>
          <p>We promote responsible and sustainable agriculture through innovative, safe and effective agrochemical solutions that support crop productivity, crop health and long-term environmental balance.</p>
        </div>
      </section>
    </main>
  );
}
