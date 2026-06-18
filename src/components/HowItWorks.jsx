import {
  FiList,
  FiPhoneCall,
  FiEdit3,
  FiUserCheck,
  FiCalendar,
  FiSun,
} from "react-icons/fi";
import "./HowItWorks.css";

const STEPS = [
  {
    icon: FiList,
    title: "Initial assessment",
    body: "We review your debts, income, and essential expenditure through a concise, jargon-free questionnaire — typically completed in around five minutes.",
  },
  {
    icon: FiPhoneCall,
    title: "Complimentary consultation",
    body: "A UK-based specialist examines your circumstances in detail and outlines each available option in plain, accessible language.",
  },
  {
    icon: FiEdit3,
    title: "Proposal preparation",
    body: "Where an IVA is appropriate, we refer you to a licensed Insolvency Practitioner to prepare a bespoke proposal.",
  },
  {
    icon: FiUserCheck,
    title: "Creditor approval",
    body: "Your creditors consider and vote on the arrangement. Once approved, they are legally bound by its terms, including cessation of further contact and interest.",
  },
  {
    icon: FiCalendar,
    title: "Single monthly payment",
    body: "You make one manageable monthly contribution based on what you can afford — not on unrealistic creditor demands.",
  },
  {
    icon: FiSun,
    title: "Financial reset",
    body: "Upon successful completion — typically after five or six years — remaining qualifying debt is written off, allowing you to move forward debt-free.",
  },
];

export default function HowItWorks() {
  return (
    <section className="how section" id="how">
      <div className="container">
        <div className="section-head">
          <span className="eyebrow">How It Works</span>
          <h2>A clear six-step pathway to becoming debt-free.</h2>
          <p>
            Our process is designed to be straightforward, supportive, and transparent. From your
            initial enquiry through to completion, you will remain fully informed at every stage.
          </p>
        </div>

        <ol className="how__timeline">
          {STEPS.map(({ icon: Icon, title, body }, i) => (
            <li className="how__step" key={title}>
              <div className="how__marker">
                <span className="how__icon" aria-hidden>
                  <Icon />
                </span>
                <span className="how__number">Step {String(i + 1).padStart(2, "0")}</span>
              </div>
              <div className="how__content">
                <h3>{title}</h3>
                <p>{body}</p>
              </div>
            </li>
          ))}
        </ol>
      </div>
    </section>
  );
}
