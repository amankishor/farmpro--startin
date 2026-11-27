import Image from "next/image";
import { Icon } from "../home/icons";
import "./management.css";

const markets = ["USA", "China", "Japan", "Europe", "South America"];

const expertise = [
  ["Partnerships & sourcing", "Develops win-win business partnerships and long-term global sourcing alliances, matching the right products to the right markets."],
  ["Molecule development", "Drives end-to-end development, from identifying a molecule to its commercial launch."],
  ["Manufacturing, EHS & compliance", "Cost-competitive manufacturing with a strong focus on Environment, Health & Safety, backed by hands-on regulatory expertise for timely registrations and launches."],
  ["Growth & investment", "Led multi-fold business growth, facilitated venture capital investments and established two strategic Japanese collaborations and joint ventures."],
];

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
      <div className="fpm-page-title-wrap">
        <header className="fpm-page-title">
          <div className="fpm-title-line">
            <h1>Leadership &amp; <em>Management</em></h1>
            <Image src="/images/optimized/farmpro-management-leaves.webp" alt="" width={40} height={28} />
          </div>
          <ul aria-label="Leadership priorities">
            <li>Experience</li>
            <li>Expertise</li>
            <li>Partnerships</li>
            <li>Growth</li>
          </ul>
        </header>
        <div className="fpm-title-field" aria-hidden="true">
          <Image src="/images/optimized/farmpro-management-field-v2.webp" alt="" fill sizes="(max-width: 760px) 92vw, 44vw" />
        </div>
      </div>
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
            <p className="fpm-experience"><strong>25+ years</strong> in the global agrochemical industry</p>
          </div>
        </div>
        <div className="fpm-bio">
          <h2 id="fpm-founder-name">Abhishek Aggarwal</h2>
          <p className="fpm-role"><Icon name="people" size={17} /> Founder &amp; Managing Director</p>
          <div className="fpm-summary">
            <p>Over <strong>25 years of experience in the global agrochemical industry</strong>, backed by extensive expertise in international collaborations, strategic business partnerships, agrochemical manufacturing, molecule development and regulatory affairs.</p>
            <p>A strong focus on identifying emerging business opportunities, building long-term global alliances and delivering differentiated agrochemical products that create sustainable value for customers and strategic partners.</p>
          </div>
          <section className="fpm-markets" aria-labelledby="fpm-markets-title">
            <h2 id="fpm-markets-title">Global Collaborations &amp; International Expertise</h2>
            <p>Extensive experience in establishing international business relationships and strategic collaborations across major global markets. Deep understanding of international market dynamics, global sourcing opportunities and cross-border business development.</p>
            <ul>
              {markets.map((market) => <li key={market}>{market}</li>)}
            </ul>
          </section>
          <div className="fpm-expertise">
            {expertise.map(([title, description]) => (
              <section key={title}>
                <h2>{title}</h2>
                <p>{description}</p>
              </section>
            ))}
          </div>
        </div>
<section className="fpm-company-role">
          <h2>Role at FarmPro</h2>
          <p>Shapes the company’s vision and strategic direction, leads business expansion, builds long-term global alliances and creates growth opportunities for strategic partners, developing a sustainable, professionally managed agrochemical business in India.</p>
        </section>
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
