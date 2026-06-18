import { FiPhoneCall, FiArrowRight } from "react-icons/fi";
import "./CTA.css";

export default function CTA() {
  return (
    <section className="cta" aria-label="Take the first step">
      <div className="container">
        <div className="cta__box cta__box--gradient">
          <span className="cta__pill">Take the first step today</span>
          <h2>You need not navigate debt alone.</h2>
          <p>
            A single complimentary, confidential conversation can begin your path towards
            resolution. Our UK advisory team is available to listen — without judgement,
            pressure, or obligation.
          </p>

          <div className="cta__actions">
            <a href="tel:+44 161 5096 075" className="cta__tile cta__tile--call">
              <FiPhoneCall aria-hidden />
              <span>Call +44 161 5096 075</span>
            </a>
            <a href="#contact-form" className="cta__tile cta__tile--form">
              <FiArrowRight aria-hidden />
              <span>Request a Complimentary Callback</span>
            </a>
          </div>
        </div>
      </div>
    </section>
  );
}
