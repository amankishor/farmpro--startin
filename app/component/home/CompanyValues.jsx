import { Icon } from "./icons";

export const companyValues = [
  ["people", "Customer Centricity", "We listen closely and deliver dependable solutions that create lasting value for customers."],
  ["flask", "Innovation & R&D", "We advance off-patent products through research, innovation and smarter technologies for agriculture."],
  ["globe", "Your Window to India", "We connect global agrochemical companies with Indian markets, manufacturing capabilities and business networks."],
  ["shield", "Rooted in Trust", "We build lasting relationships through transparency, accountability and consistently honouring our commitments."],
  ["sprout", "Farmer First", "We help Indian farmers access reliable agrochemical products at competitive prices."],
  ["handshake", "Growing Together, Ethically", "We grow with our partners, colleagues and communities through collaboration and responsible business practices."],
];

export default function CompanyPhilosophy() {
  return (
    <section id="our-philosophy" className="home-philosophy" aria-labelledby="home-philosophy-title">
      <style>{`
        .home-philosophy { scroll-margin-top: 105px;
          position: relative;
          z-index: 1;
          width: 100%;
          margin: -36px auto 0;
          padding: 8px 0 12px;
          overflow: hidden;
          border: 1px solid #dce7db;
          border-radius: 14px;
          background: #f5f8f3;
          box-shadow: 0 8px 24px #173d3012;
        }
        .home-philosophy-window { overflow: hidden; }
        .home-philosophy-track {
          display: flex;
          width: max-content;
          animation: home-philosophy-left 36s linear infinite;
        }
        @keyframes home-philosophy-left {
          from { transform: translateX(0); }
          to { transform: translateX(-50%); }
        }
        .home-philosophy-row {
          display: flex;
          flex: none;
          min-width: 100cqw;
          justify-content: space-between;
          gap: 12px;
          margin: 0;
          padding: 0 12px 0 0;
          list-style: none;
        }
        .home-philosophy-card {
          display: grid;
          grid-template-columns: 34px minmax(0, 1fr);
          align-content: start;
          align-items: center;
          gap: 8px 10px;
          width: clamp(230px, 23cqw, 290px);
          padding: 13px 15px;
          border: 1px solid #d7e6d6;
          border-radius: 12px;
          background: #fff;
        }
        .home-philosophy-card span {
          display: grid;
          place-items: center;
          width: 34px;
          aspect-ratio: 1;
          border-radius: 9px;
          color: #135124;
          background: #eaf8e4;
        }
        .home-philosophy-card h3 { font-size: 16px; font-weight: 750; line-height: 1.2; }
        .home-philosophy-card p { grid-column: 1 / -1; font-size: 13px; line-height: 1.45; }
        @media (max-width: 700px) {
          .home-philosophy { scroll-margin-top: 105px; margin-top: -30px; }
        }
        @media (prefers-reduced-motion: reduce) {
          .home-philosophy-window { overflow-x: auto; }
          .home-philosophy-track { animation: none; }
          .home-philosophy-row[aria-hidden="true"] { display: none; }
          .home-philosophy-row { padding-inline: 12px; }
        }
      `}</style>
      <h2 id="home-philosophy-title" className="sr-only">Our Philosophy</h2>
      <div className="home-philosophy-window">
        <div className="home-philosophy-track">
          {[false, true].map((duplicate) => (
            <ul className="home-philosophy-row" aria-hidden={duplicate || undefined} key={String(duplicate)}>
              {companyValues.map(([icon, title, description]) => (
                <li className="home-philosophy-card" key={title}>
                  <span><Icon name={icon} size={22} /></span>
                  <h3>{title}</h3>
                  <p>{description}</p>
                </li>
              ))}
            </ul>
          ))}
        </div>
      </div>
    </section>
  );
}
