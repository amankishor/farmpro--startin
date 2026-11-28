import "./about.css";

export default function About() {
  return (
    <main id="main-content" className="farmpro-about">
      <article className="farmpro-about-sheet" aria-labelledby="farmpro-about-title">
        <header className="farmpro-about-heading">
          <h1 id="farmpro-about-title">Company Overview</h1>
          <p className="farmpro-about-tagline">Built on Trust. Driven by Innovation. Connected Globally.</p>
          <p className="farmpro-about-gateway">Your Gateway to India&apos;s Agrochemical Market.</p>
        </header>

        <div id="our-story" className="farmpro-about-copy">
          <p>FarmPro is an India-based agrochemical company with a global outlook and a strong commitment to introducing new molecules, developing innovative products and creating sustainable business opportunities across the agrochemical industry.</p>
          <p>Backed by over 25 years of leadership experience in the agrochemical industry, we bring deep market understanding, manufacturing expertise, a strong focus on research and development (R&amp;D), regulatory and registration expertise and established long-term relationships across the global agrochemical value chain.</p>
        </div>

        <section id="what-we-do" className="farmpro-about-focus" aria-labelledby="farmpro-focus-title">
          <h2 id="farmpro-focus-title">Our Focus</h2>
          <p>Our experience and industry understanding enable us to identify emerging opportunities, develop differentiated products and connect the right molecules with the markets where they can create the greatest value for our partners.</p>
          <p>Our primary focus is to identify, develop and deliver quality, differentiated agrochemical molecules at competitive prices to our customers, leveraging our global partnerships, strategic sourcing and state-of-the-art manufacturing facilities in India.</p>
        </section>
      </article>
    </main>
  );
}
