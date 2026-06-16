import { FiPhone, FiMail, FiMapPin, FiClock } from "react-icons/fi";
import "./TopBar.css";

export default function TopBar() {
  return (
    <div className="topbar">
      <div className="container topbar__inner">
        <div className="topbar__left">
          <span className="topbar__item">
            <FiClock aria-hidden /> Mon–Fri 9am – 7pm 
          </span>
          <span className="topbar__item topbar__hide-md">
            <FiMapPin aria-hidden /> 20-22 Wenlock Road, London, England, N1 7GU

          </span>
        </div>
        <div className="topbar__right">
          <a href="mailto:info@improvemycredit.org.uk" className="topbar__item">
            <FiMail aria-hidden />debthelp@improvemycredit.org.uk,  info@improvemycredit.org.uk
          </a>
          <a href="tel:+44 161 5096 075" className="topbar__item topbar__phone">
            <FiPhone aria-hidden /> +44 161 5096 075
          </a>
        </div>
      </div>
    </div>
  );
}
