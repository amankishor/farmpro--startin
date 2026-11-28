"use client";

import { useEffect, useState } from "react";
import { imageAssets } from "./imageAssets";
import HomeStyles from "./HomeStyles";
import CompanyPhilosophy from "./CompanyValues";

const heroSlides = [
  {
    name: "Vision",
    duration: 8000,
    description:
      "To become India’s most trusted and respected agrochemical enterprise, bringing together global capabilities and excellence in Indian manufacturing to unlock growth opportunities and create sustainable long-term value for businesses and partners, while ultimately benefiting farmers.",
  },
  {
    name: "Mission",
    duration: 8000,
    description:
      "To connect global agrochemical expertise with India’s growth through market access, trusted partnerships and research and innovation in off-patent products, creating long-term value for businesses while helping Indian farmers access high-quality products at competitive prices.",
  },
];

export default function HomePage({ videoSrc } = {}) {
  const [activeSlide, setActiveSlide] = useState(0);
  const [focused, setFocused] = useState(false);
  const slide = heroSlides[activeSlide];

  useEffect(() => {
    if (focused) return;
    const motion = window.matchMedia("(prefers-reduced-motion: reduce)");
    const timer = window.setTimeout(() => {
      if (!motion.matches) setActiveSlide((current) => (current + 1) % heroSlides.length);
    }, slide.duration);
    return () => window.clearTimeout(timer);
  }, [activeSlide, focused, slide.duration]);

  function changeSlide(direction) {
    setActiveSlide(
      (current) =>
        (current + direction + heroSlides.length) % heroSlides.length,
    );
  }

  return (
    <main id="main-content" className="fph">
      <HomeStyles />

      <section
        className="fph-hero"
        aria-roledescription="carousel"
        aria-label="FarmPro vision and mission"
        onFocus={() => setFocused(true)}
        onBlur={(event) => {
          if (!event.currentTarget.contains(event.relatedTarget)) setFocused(false);
        }}
      >
        <div className="fph-hero-media" aria-hidden="true">
          <video
            className="fph-hero-video"
            src={videoSrc || undefined}
            poster={imageAssets.homeHero}
            autoPlay={Boolean(videoSrc)}
            preload={videoSrc ? "metadata" : "none"}
            muted
            loop
            playsInline
          />
        </div>
        <div className="fph-hero-panel">
          <div aria-live={focused ? "polite" : "off"}>
            <div className="fph-hero-copy" key={slide.name}>
              <h1><span>Our</span> <strong>{slide.name}</strong></h1>
              <p className="fph-hero-lead">{slide.description}</p>
            </div>
          </div>
          <div className="fph-slider-controls">
            <div className="fph-slider-dots">
              {heroSlides.map((item, index) => (
                <button
                  key={item.name}
                  type="button"
                  className={index === activeSlide ? "active" : ""}
                  aria-label={`Show Our ${item.name}`}
                  aria-pressed={index === activeSlide}
                  onClick={() => setActiveSlide(index)}
                />
              ))}
            </div>
            <div className="fph-slider-arrows">
              <button
                type="button"
                aria-label="Previous slide"
                onClick={() => changeSlide(-1)}
              >
                ‹
              </button>
              <button
                type="button"
                aria-label="Next slide"
                onClick={() => changeSlide(1)}
              >
                ›
              </button>
            </div>
          </div>
        </div>
      </section>

      <CompanyPhilosophy />
    </main>
  );
}
