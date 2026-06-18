import { FiCheck, FiPhoneCall, FiShield, FiArrowRight } from "react-icons/fi";
import "./Hero.css";

export default function Hero() {
  return (
    <section className="hero" id="top">
      <div className="hero__backdrop" aria-hidden />
      <div className="container hero__inner">
        <div className="hero__intro">
          <span className="hero__pill">
            <FiShield aria-hidden /> Trusted UK Debt Advice &amp; Individual Voluntary Arrangement Specialists
          </span>
          <h1>
            Regain control of your finances —{" "}
            <span className="hero__accent">with respect, clarity, and professional support.</span>
          </h1>
          <p className="hero__lede">
            Since 2013, Improve My Credit has supported thousands of individuals and families
            across the United Kingdom in addressing unmanageable debt. Receive complimentary,
            confidential guidance from experienced advisers and a structured, achievable pathway
            towards financial stability.
          </p>
        </div>

        <div className="hero__lower">
          <ul className="hero__bullets">
            <li>
              <FiCheck aria-hidden /> One consolidated, affordable monthly payment
            </li>
            <li>
              <FiCheck aria-hidden /> Protection from further interest, charges &amp; creditor contact
            </li>
            <li>
              <FiCheck aria-hidden /> Potential write-off of debt you cannot reasonably afford
            </li>
            <li>
              <FiCheck aria-hidden /> Formal solutions governed by UK insolvency legislation
            </li>
          </ul>

          <div className="hero__action">
            <div className="hero__ctas">
              <a href="#contact-form" className="btn btn--primary">
                Begin Your Free Assessment <FiArrowRight aria-hidden />
              </a>
              <a href="tel:+44 161 5096 075" className="btn btn--outline-dark">
                <FiPhoneCall aria-hidden /> +44 161 5096 075
              </a>
            </div>
            <p className="hero__fineprint">
              Complimentary and confidential advice · No obligation to proceed · FCA-aware service standards
            </p>
          </div>
        </div>
      </div>
    </section>
  );
}
