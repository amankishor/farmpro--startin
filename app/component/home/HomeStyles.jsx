export default function HomeStyles() {
  return (
    <style>{`
.fph {
  --home-green: #104e20;
  --home-orange: #ff8d0a;
  --home-lime: #d6f699;
  background: #fff;
  color: #102a23;
  overflow: hidden;
}
.fph-button-row {
  display: flex;
  align-items: center;
  flex-wrap: wrap;
  gap: 26px;
  margin-top: 24px;
}
.fph-button {
  display: inline-flex;
  justify-content: center;
  align-items: center;
  gap: 23px;
  min-height: 44px;
  padding: 11px 24px;
  border: 1px solid transparent;
  border-radius: 26px;
  font-size: 13px;
  font-weight: 700;
  text-decoration: none;
  white-space: nowrap;
  transition:
    transform 0.18s ease,
    background 0.18s ease;
}
.fph-button > span {
  font-size: 21px;
  line-height: 0.7;
}
.fph-button:hover {
  transform: translateY(-2px);
}
.fph-button:active {
  transform: translateY(1px);
}
.fph-button-orange {
  background: var(--home-orange);
  color: #fff !important;
}
.fph-button-orange:hover {
  background: #ed7c00;
}
.fph-button-outline {
  background: transparent;
  color: #fff !important;
  border-color: #c3d3bb;
}
.fph-button-outline:hover {
  background: #ffffff14;
}
.fph-hero {
  display: grid;
  grid-template-columns: minmax(0, 2fr) minmax(0, 3fr);
  min-height: 478px;
  color: #fff;
  --hero-background: url("/farmpro-vision-background.png");
  background: #063520 var(--hero-background) center center / cover no-repeat;
}
.fph-hero-media {
  position: relative;
  min-width: 0;
  overflow: hidden;
  background-position: 69% center;
  background-size: cover;
  border-right: 4px solid #a8d865;
  border-radius: 0 14% 16% 0 / 0 50% 52% 0;
}
.fph-hero-video {
  position: absolute;
  inset: 0;
  width: 100%;
  height: 100%;
  padding-inline: 2%;
  object-fit: contain;
  object-position: center;
  visibility: hidden;
}
.fph-hero-video.is-playing { visibility: visible; }
.fph-video-toggle {
  position: absolute;
  z-index: 1;
  left: 16px;
  bottom: 48px;
  padding: 9px 14px;
  border: 1px solid #d6edb8;
  border-radius: 999px;
  background: #123e2a;
  color: #fff;
  font-size: .875rem;
  font-weight: 700;
  cursor: pointer;
}
.fph-video-toggle:focus-visible { outline: 2px solid #fff; outline-offset: 3px; }
.fph-hero-panel {
  position: relative;
  isolation: isolate;
  min-width: 0;
  overflow: hidden;
  display: flex;
  flex-direction: column;
  justify-content: center;
  padding: 34px clamp(26px, 4.4cqw, 68px) 44px clamp(26px, 4.2cqw, 66px);
}
.fph-hero-copy {
  animation: fph-hero-in .25s ease-out both;
}
@keyframes fph-hero-in {
  from { opacity: 0; }
  to { opacity: 1; }
}
.fp-site .fph h1 {
  font-size: clamp(42px, 5cqw, 68px);
  font-weight: 750;
  letter-spacing: -.045em;
  line-height: 1.05;
}
.fph-hero h1 > span {
  position: relative;
  display: inline-block;
}
.fph-hero h1 > span::after {
  content: "";
  position: absolute;
  inset: auto 0 -8px;
  height: 14px;
  border-bottom: 4px solid #7eb740;
  border-radius: 0 0 50% 50%;
  transform: rotate(-5deg);
}
.fph-hero h1 > strong {
  color: #ff8d0a;
  font-weight: inherit;
}
.fph-hero-lead {
  max-width: 64ch;
  margin-top: 16px;
  font-size: clamp(15px, 1.35cqw, 18px);
  line-height: 1.55;
}
.fph-hero-panel .fph-button-row { gap: 16px; }
.fph-hero-panel .fph-button {
  gap: 10px;
  border-color: #fff;
  background: #fff;
  color: #173d30 !important;
  line-height: 1.2;
}
.fph-hero-panel .fph-button:is(:hover, :focus-visible) {
  border-color: var(--home-orange);
  background: var(--home-orange);
  color: #161616 !important;
}
.fph-hero-panel .fph-button > span {
  display: inline-grid;
  place-items: center;
  align-self: center;
  font-size: 19px;
  line-height: 1;
}
.fph-slider-controls {
  display: flex;
  align-items: center;
  justify-content: space-between;
  margin-top: 24px;
}
.fph-slider-dots {
  display: flex;
  gap: 8px;
  align-items: center;
}
.fph-slider-dots button {
  width: 9px;
  height: 9px;
  border: 1px solid #fff8;
  border-radius: 50%;
  padding: 0;
  background: transparent;
}
.fph-slider-dots button.active {
  background: #ff8d0a;
  border-color: #ff8d0a;
}
.fph-slider-arrows {
  display: flex;
  gap: 13px;
}
.fph-slider-arrows button {
  display: grid;
  place-items: center;
  width: 33px;
  height: 33px;
  padding: 0 0 3px;
  border: 0;
  border-radius: 50%;
  background: #d2f399;
  color: #255733;
  font-size: 28px;
  line-height: 1;
}
.fph-slider-arrows button:first-child {
  background: #255733;
  color: #d2f399;
}
.fph-slider-arrows button:hover {
  background: #e5fbb5;
  color: #255733;
}
@media (max-width: 700px) {
  .fph-hero { grid-template-columns: 1fr; }
  .fph-hero-media {
    min-height: clamp(160px, 42cqw, 245px);
    border-right: 0;
    border-bottom: 4px solid #a8d865;
    border-radius: 0 0 20% 0 / 0 0 16% 0;
  }
  .fph-hero-panel {
    padding: 28px 6% 38px;
    background: #063520d9;
  }
  .fph-hero-lead { font-size: 15px; line-height: 1.5; }
  .fph-button-row { gap: 13px; margin-top: 22px; }
  .fph-button { padding: 10px 17px; min-height: 42px; font-size: 11px; gap: 12px; }
  .fph-button > span { font-size: 19px; }
}
@media (prefers-reduced-motion: reduce) {
  .fph-hero-copy { animation: none; }
  .fph-button { transition: none; }
}
`}</style>
  );
}
