import Image from "next/image";
import "./management.css";

export default function Management() {
  return (
    <main id="main-content" className="farmpro-management">
      <article className="fpm-profile" aria-labelledby="fpm-founder-name">
        <div className="fpm-photo-track">
          <div className="fpm-photo-column">
            <figure className="fpm-portrait">
              <Image
                src="/images/optimized/farmpro-management-portrait.png"
                alt="Abhishek Aggarwal, Founder and Managing Director of FarmPro"
                width={493}
                height={551}
                unoptimized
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
            <p>As Founder &amp; MD of FarmPro, <strong>Mr.&nbsp;Abhishek&nbsp;Aggarwal brings 25 years of rich experience</strong> in the global agrochemical industry.</p>
            <p>His vision is to build FarmPro as a globally respected agrochemical enterprise that connects the right molecules, technologies and manufacturing capabilities with the right markets, creating long-term value through trust, innovation and mutually beneficial partnerships.</p>
            <p>With a techno-commercial background, he holds an MBA in Plant Protection and International Business. He is certified from Harvard University, USA, in Global Business and from IIM Ahmedabad in Strategies for Growth. He has also completed an Advanced Diploma in Patent Law &amp; Infringement from the Indian Institute of Law, Delhi and has proficiency in the Chinese language.</p>
            <p>His core strengths include developing win-win business partnerships, establishing long-term global sourcing alliances, identifying the right products for the right markets and driving end-to-end molecule development from identification to commercial launch on a sustainable basis.</p>
            <p>He also brings extensive experience in cost-competitive agrochemical manufacturing, with a strong compliance on EHS (Environment, Health &amp; Safety), along with hands-on expertise in regulatory affairs and compliance, which play a critical role in ensuring timely molecule registrations and commercial launches.</p>
            <p>Prior to embarking on his entrepreneurial journey, Mr.&nbsp;Abhishek&nbsp;Aggarwal held senior leadership positions as Vice-President at Crystal Crop Protection Pvt. Ltd. and President &amp; COO at Bharat Rasayan Limited, where he played a pivotal role in driving significant business and bottom-line growth, building new markets from the ground up, leading sustainable product launches, forging strong multinational collaborations, facilitating venture capital investments, and establishing two strategic collaborations and joint ventures with three Japanese conglomerates.</p>
            <p><strong>As Founder &amp; Managing Director of FarmPro, he is responsible for shaping the company&apos;s vision and strategic direction, while developing a sustainable, professionally managed agrochemical business in India.</strong></p>
          </div>
        </div>
      </article>
    </main>
  );
}
