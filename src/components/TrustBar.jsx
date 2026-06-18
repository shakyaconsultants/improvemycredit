import { FiShield, FiAward, FiLock, FiUsers, FiStar } from "react-icons/fi";
import "./TrustBar.css";

const ITEMS = [
  { icon: FiShield, label: "FCA-Guided Advice"},
  { icon: FiAward, label: "Licensed IP Network" },
  { icon: FiLock, label: "Confidential Support" },
  { icon: FiUsers, label: "12,000+ Clients Helped" },
  { icon: FiStar, label: "4.9★ Trustpilot Rated " },
];

export default function TrustBar() {
  return (
    <section className="trustbar" aria-label="Accreditations and trust">
      <div className="container">
        <div className="trustbar__inner">
          {ITEMS.map(({ icon: Icon, label }) => (
            <div className="trustbar__item" key={label}>
              <Icon aria-hidden />
              <span>{label}</span>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
