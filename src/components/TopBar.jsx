import { FiPhone, FiMail, FiMapPin, FiClock } from "react-icons/fi";
import "./TopBar.css";

export default function TopBar() {
  return (
    <div className="topbar">
      <div className="container topbar__inner">
        <div className="topbar__left">
          <span className="topbar__chip">
            <span className="topbar__icon" aria-hidden><FiClock /></span>
            Mon–Fri 9am – 7pm
          </span>
          <span className="topbar__chip topbar__hide-md">
            <span className="topbar__icon" aria-hidden><FiMapPin /></span>
            20-22 Wenlock Road, London, England, N1 7GU
          </span>
        </div>
        <div className="topbar__right">
          <a href="mailto:info@improvemycredit.org.uk" className="topbar__chip topbar__chip--link">
            <span className="topbar__icon" aria-hidden><FiMail /></span>
            info@improvemycredit.org.uk
          </a>
          <a href="tel:+44 161 5096 075" className="topbar__chip topbar__chip--phone">
            <span className="topbar__icon" aria-hidden><FiPhone /></span>
            +44 161 5096 075
          </a>
        </div>
      </div>
    </div>
  );
}
