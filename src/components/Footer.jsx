import {
  FiPhone,
  FiMail,
  FiMapPin,
  FiFacebook,
  FiTwitter,
  FiLinkedin,
  FiInstagram,
} from "react-icons/fi";
import logo from "../assets/logo.png";
import "./Footer.css";

const QUICK_LINKS = [
  { href: "#about", label: "About Us" },
  { href: "#how", label: "How It Works" },
  { href: "#solutions", label: "Debt Solutions" },
  { href: "#why", label: "Why Choose Us" },
  { href: "#faq", label: "FAQs" },
  { href: "#contact", label: "Contact" },
];

const SOLUTION_LINKS = [
  "Individual Voluntary Arrangement (IVA)",
  "Debt Management Plan",
  "Debt Relief Order",
  "Scottish Trust Deed",
  "Bankruptcy Advice",
  "Loan Consolidation",
];

export default function Footer() {
  const year = new Date().getFullYear();

  return (
    <footer className="footer" id="footer">
      <div className="footer__curve" aria-hidden="true">
        <svg viewBox="0 0 1440 64" preserveAspectRatio="none">
          <path d="M0,32 C360,64 720,0 1440,28 L1440,64 L0,64 Z" fill="currentColor" />
        </svg>
      </div>

      <div className="footer__main">
        <div className="container footer__inner">
            <div className="footer__head">
              <a href="#top" className="footer__logo-row">
                <img src={logo} alt="Improve My Credit logo" />
                <span>
                  <strong>Improve My Credit</strong>
                  <small>Trusted UK Debt Advisory Service · Established 2013</small>
                </span>
              </a>
              <div className="footer__social" aria-label="Social media">
                <a href="#" aria-label="Facebook"><FiFacebook /></a>
                <a href="#" aria-label="Twitter"><FiTwitter /></a>
                <a href="#" aria-label="LinkedIn"><FiLinkedin /></a>
                <a href="#" aria-label="Instagram"><FiInstagram /></a>
              </div>
            </div>

            <div className="footer__grid">
              <div className="footer__brand">
                <p>
                  We assist individuals and families across the United Kingdom in identifying a clear
                  and achievable route out of debt — through professional advice, personalised support,
                  and a commitment to long-term financial wellbeing.
                </p>
              </div>

              <div className="footer__links">
                <div className="footer__col">
                  <h4>Quick Links</h4>
                  <ul>
                    {QUICK_LINKS.map((l) => (
                      <li key={l.href}>
                        <a href={l.href}>{l.label}</a>
                      </li>
                    ))}
                  </ul>
                </div>

                <div className="footer__col">
                  <h4>Debt Solutions</h4>
                  <ul>
                    {SOLUTION_LINKS.map((l) => (
                      <li key={l}>
                        <a href="#solutions">{l}</a>
                      </li>
                    ))}
                  </ul>
                </div>

                <div className="footer__col">
                  <h4>Free Help &amp; Resources</h4>
                  <ul>
                    <li><a href="https://www.stepchange.org" target="_blank" rel="noreferrer">StepChange Debt Charity</a></li>
                    <li><a href="https://www.nationaldebtline.org" target="_blank" rel="noreferrer">National Debtline</a></li>
                    <li><a href="https://www.citizensadvice.org.uk" target="_blank" rel="noreferrer">Citizens Advice</a></li>
                    <li><a href="https://www.moneyhelper.org.uk" target="_blank" rel="noreferrer">MoneyHelper (HM Government)</a></li>
                    <li><a href="https://www.gov.uk/options-for-paying-off-your-debts" target="_blank" rel="noreferrer">Gov.uk Debt Options</a></li>
                  </ul>
                </div>
              </div>
            </div>

            <div className="footer__reach">
              <a href="tel:+44 161 5096 075" className="footer__reach-item">
                <FiPhone aria-hidden />
                +44 161 5096 075
              </a>
              <a href="mailto:info@improvemycredit.org.uk" className="footer__reach-item">
                <FiMail aria-hidden />
                info@improvemycredit.org.uk
              </a>
              <span className="footer__reach-item footer__reach-item--static">
                <FiMapPin aria-hidden />
                20-22 Wenlock Road, London, N1 7GU
              </span>
            </div>

            <div className="footer__legal">
              <h5>Important Information</h5>
              <p>
                Improve My Credit provides complimentary, confidential debt advice. Where appropriate,
                clients may be referred to a licensed Insolvency Practitioner, who will charge fees
                for establishing and administering formal solutions such as Individual Voluntary
                Arrangements. All fees are disclosed transparently in writing prior to any agreement.
              </p>
              <p>
                Complimentary debt advice is also available through registered charities including
                StepChange, National Debtline, and Citizens Advice. For independent guidance on
                managing finances and accessing free debt support, visit{" "}
                <a href="https://www.moneyhelper.org.uk" target="_blank" rel="noreferrer">
                  MoneyHelper
                </a>
                , an HM Government-backed service.
              </p>
              <p>
                Entering a formal debt solution may affect your credit rating and future access to
                credit. Where suitable, alternative options such as Debt Management Plans will always
                be discussed to ensure an appropriate recommendation.
              </p>
            </div>
        </div>
      </div>

      <div className="footer__bottom">
        <div className="container footer__bottom-inner">
          <p>
            &copy; {year} Improve My Credit Ltd. All rights reserved. Registered in
            England &amp; Wales. Registered Office: 20-22 Wenlock Road, London, England, N1 7GU.
          </p>
          <ul>
            <li><a href="#">Privacy Policy</a></li>
            <li><a href="#">Cookie Policy</a></li>
            <li><a href="#">Terms of Service</a></li>
            <li><a href="#">Complaints</a></li>
          </ul>
        </div>
      </div>
    </footer>
  );
}
