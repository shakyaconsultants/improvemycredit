import {
  FiHeadphones,
  FiUserCheck,
  FiLock,
  FiTag,
  FiThumbsUp,
  FiClock,
} from "react-icons/fi";
import "./WhyUs.css";

const REASONS = [
  {
    icon: FiHeadphones,
    title: "UK-based specialist advisers",
    body: "Direct access to experienced professionals based in the United Kingdom — not scripted call centres or impersonal processes.",
  },
  {
    icon: FiUserCheck,
    title: "Personalised recommendations",
    body: "Every suggestion is shaped by your financial profile, household responsibilities, and future priorities — never by a generic sales model.",
  },
  {
    icon: FiLock,
    title: "Confidentiality assured",
    body: "Your information is handled securely, never sold, and disclosed only to the licensed Insolvency Practitioner you elect to engage.",
  },
  {
    icon: FiTag,
    title: "Full fee transparency",
    body: "All potential costs are explained upfront. We will always advise if a complimentary debt charity service may better serve your needs.",
  },
  {
    icon: FiThumbsUp,
    title: "Established since 2013",
    body: "With over thirteen years of experience, we have supported more than 12,000 UK households in transitioning from financial distress to stability.",
  },
  {
    icon: FiClock,
    title: "Efficient, structured process",
    body: "The majority of clients establish a clear plan within seven days of their initial consultation, with creditor contact often ceasing promptly thereafter.",
  },
];

export default function WhyUs() {
  return (
    <section className="why section" id="why">
      <div className="container">
        <div className="section-head">
          <span className="eyebrow">Why Choose Us</span>
          <h2>A UK debt advisory service committed to putting clients first.</h2>
          <p>
            Six reasons thousands of UK households have entrusted Improve My Credit to guide
            them towards financial recovery — with clarity, professionalism, and respect.
          </p>
        </div>

        <div className="why__grid">
          {REASONS.map(({ icon: Icon, title, body }) => (
            <div className="why__item" key={title}>
              <span className="why__icon" aria-hidden>
                <Icon />
              </span>
              <div className="why__body">
                <h3>{title}</h3>
                <p>{body}</p>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
