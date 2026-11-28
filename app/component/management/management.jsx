import Image from "next/image";
import { Icon } from "../home/icons";
import "./management.css";

const leadershipHighlights = [
  ["shield", "Industry Experience", "Global agrochemical expertise"],
  ["globe", "Global Collaborations", "International markets and business alliances"],
  ["handshake", "Strategic Partnerships", "Long-term global sourcing relationships"],
  ["flask", "Molecule Development", "Identification to commercial launch"],
  ["clipboard", "EHS & Compliance", "Manufacturing and regulatory expertise"],
  ["chart", "Business Growth", "Strategic investments and joint ventures"],
];

export default function Management() {
  return (
    <main id="main-content" className="farmpro-management">
      <article className="fpm-profile" aria-labelledby="fpm-founder-name">
        <div className="fpm-photo-track">
          <div className="fpm-photo-column">
            <figure className="fpm-portrait">
              <Image
                src="/images/optimized/abhishek-aggarwal.jpeg"
                alt="Abhishek Aggarwal, Founder and Managing Director of FarmPro"
                fill
                priority
                sizes="(max-width: 760px) 92vw, min(36vw, 430px)"
              />
            </figure>
            <div className="fpm-photo-caption">
              <p className="fpm-founder-name">Abhishek Aggarwal</p>
              <p className="fpm-role"><Icon name="people" size={17} /> Founder &amp; Managing Director</p>
              <blockquote>“We build businesses through partnerships, not just transactions.”</blockquote>
            </div>
          </div>
        </div>
        <div className="fpm-bio">
          <h1 id="fpm-founder-name" className="fpm-founder-name">Abhishek Aggarwal</h1>
          <p className="fpm-role"><Icon name="people" size={17} /> FOUNDER &amp; MD</p>
          <div className="fpm-summary">
            <p>With over 25 years of experience in the global agrochemical industry, Mr. Abhishek Aggarwal brings extensive expertise in international collaborations, particularly across the USA, China, Japan, Europe and South America.</p>
            <p>His core strengths include developing win-win business partnerships, establishing long-term global sourcing alliances, identifying the right products for the right markets, and driving end-to-end molecule development from identification to commercial launch.</p>
            <p>He also brings extensive experience in cost-competitive agrochemical manufacturing, with a strong focus on EHS (Environment, Health &amp; Safety), along with hands-on expertise in regulatory affairs and compliance, which play a critical role in ensuring timely molecule registrations and commercial launches.</p>
            <p>Throughout his career, he has played a pivotal role in driving multi-fold business growth, facilitating venture capital investments, and establishing two strategic Japanese collaborations and joint ventures.</p>
            <p>As Founder &amp; Managing Director of FarmPro, he is responsible for shaping the company’s vision and strategic direction, spearheading business expansion, building long-term global alliances, creating growth opportunities for strategic partners, and developing a sustainable, professionally managed agrochemical business in India.</p>
          </div>
        </div>
        <section className="fpm-credentials" aria-label="Founder credentials">
          <div>
            <span className="fpm-credential-icon"><Icon name="clipboard" size={28} /></span>
            <div><h2>Education</h2><div className="fpm-credential-detail">MBA in Plant Protection and International Business</div></div>
          </div>
          <div>
            <span className="fpm-credential-icon"><Icon name="shield" size={28} /></span>
            <div>
              <h2>Certifications</h2>
              <div className="fpm-credential-detail">
                <ul>
                  <li>Harvard University – Global Business</li>
                  <li>Indian Institute of Law – Patent and Infringement</li>
                  <li>Chinese Language – HSK Level 2</li>
                  <li>Independent Director – Indian Institute of Corporate Affairs</li>
                  <li>Strategies for Growth – IIM Ahmedabad, India</li>
                </ul>
              </div>
            </div>
          </div>
          <div>
            <span className="fpm-credential-icon"><Icon name="globe" size={28} /></span>
            <div><h2>Experience</h2><div className="fpm-credential-detail">25+ years in the global agrochemical industry</div></div>
          </div>
        </section>
        <section className="fpm-leadership-highlights" aria-labelledby="fpm-highlights-title">
          <h2 id="fpm-highlights-title">Key Leadership Highlights</h2>
          <ul>
            {leadershipHighlights.map(([icon, title, description], index) => (
              <li key={title}>
                <div className="fpm-highlight-heading">
                  <Icon name={icon} size={22} />
                  <h3>{index === 0 && <span className="fpm-highlight-years">25+ Years </span>}{title}</h3>
                </div>
                <p>{description}</p>
              </li>
            ))}
          </ul>
        </section>
      </article>
    </main>
  );
}
