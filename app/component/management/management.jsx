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
              <p className="fpm-role">Founder &amp; Managing Director</p>
              <blockquote>“We build businesses through partnerships, not just transactions.”</blockquote>
            </div>
          </div>
        </div>
        <div className="fpm-bio">
          <h1 id="fpm-founder-name" className="fpm-founder-name">Abhishek Aggarwal</h1>
          <p className="fpm-role">FOUNDER &amp; MD</p>
          <div className="fpm-summary">
            <p>As Founder &amp; MD of FarmPro, <strong>Mr. Abhishek Aggarwal brings 25 years of rich experience</strong> in the global agrochemical industry.</p>
            <p>His vision is to build FarmPro as a globally respected agrochemical enterprise that connects the right molecules, technologies and manufacturing capabilities with the right markets, creating long-term value through trust, innovation and mutually beneficial partnerships.</p>
            <p>With a techno-commercial background, he holds an MBA in Plant Protection and International Business. He is certified from Harvard University, USA, in Global Business and from IIM Ahmedabad in Strategies for Growth. He has also completed an Advanced Diploma in Patent Law &amp; Infringement from the Indian Institute of Law, Delhi and has proficiency in the Chinese language.</p>
            <p>His core strengths include developing win-win business partnerships, establishing long-term global sourcing alliances, identifying the right products for the right markets and driving end-to-end molecule development from identification to commercial launch.</p>
            <p>He also brings extensive experience in cost-competitive agrochemical manufacturing, with a strong compliance on EHS (Environment, Health &amp; Safety), along with hands-on expertise in regulatory affairs and compliance, which play a critical role in ensuring timely molecule registrations and commercial launches.</p>
            <p>Prior to embarking on his entrepreneurial journey, Mr. Abhishek Aggarwal held senior leadership positions as Vice-President at Crystal Crop Protection Pvt. Ltd. and President &amp; COO at Bharat Rasayan Limited, where he played a pivotal role in driving significant business and bottom-line growth, building new markets from the ground up, leading sustainable product launches, forging strong multinational collaborations, facilitating venture capital investments, and establishing two strategic collaborations and joint ventures with three Japanese conglomerates.</p>
            <p><strong>As Founder &amp; Managing Director of FarmPro, he is responsible for shaping the company&apos;s vision and strategic direction, while developing a sustainable, professionally managed agrochemical business in India.</strong></p>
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
