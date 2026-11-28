"use client";

import { useEffect, useRef, useState } from "react";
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

function HeroMedia({ videoSrc }) {
  const videoRef = useRef(null);
  const [mode, setMode] = useState("idle");

  useEffect(() => {
    const video = videoRef.current;
    if (!videoSrc || !video || window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    void video.play().catch(() => {
      // Browsers may require a click for playback with sound.
    });
  }, [videoSrc]);

  useEffect(() => {
    if (mode !== "break") return;
    const timer = window.setTimeout(() => {
      const video = videoRef.current;
      if (!video) return;
      video.currentTime = 0;
      void video.play().catch(() => setMode("idle"));
    }, 3000);
    return () => window.clearTimeout(timer);
  }, [mode]);

  function playWithSound() {
    const video = videoRef.current;
    if (!video) return;
    if (video.ended) video.currentTime = 0;
    video.muted = false;
    void video.play().catch(() => setMode("idle"));
  }

  return (
    <div className="fph-hero-media" style={mode === "playing" ? { backgroundColor: "#fff" } : { backgroundImage: `url(${imageAssets.homeHero})` }}>
      {videoSrc && (
        <>
          <video
            ref={videoRef}
            className={mode === "playing" ? "fph-hero-video is-playing" : "fph-hero-video"}
            aria-label="FarmPro Agritech company video"
            src={videoSrc}
            preload="metadata"
            playsInline
            onPlaying={() => setMode("playing")}
            onPause={() => { if (!videoRef.current?.ended) setMode("idle"); }}
            onEnded={() => setMode("break")}
          />
          {mode === "idle" && (
            <button className="fph-video-toggle" type="button" onClick={playWithSound}>
              Play with sound
            </button>
          )}
        </>
      )}
    </div>
  );
}

/** @param {{ videoSrc?: string }} [props] */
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
        <HeroMedia videoSrc={videoSrc} />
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
