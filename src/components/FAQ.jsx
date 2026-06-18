import { useState } from "react";
import { FiChevronDown } from "react-icons/fi";
import "./FAQ.css";

const FAQS = [
  {
    q: "Is there a charge for contacting Improve My Credit?",
    a: "Your initial consultation, eligibility review, and personalised advice are provided at no cost. Fees apply only should you choose to proceed with a formal solution such as an IVA, and all charges are disclosed clearly in writing prior to commitment.",
  },
  {
    q: "Will a debt solution affect my credit rating?",
    a: "Formal solutions — including IVAs, DROs, Scottish Trust Deeds, and bankruptcy — are recorded on your credit file and may affect your ability to obtain credit during the term and for up to six years from commencement. Our advisers will explain the specific impact of each option to support an informed decision.",
  },
  {
    q: "How quickly can creditor contact cease?",
    a: "Once an IVA proposal is submitted and interim protection is granted, creditors are legally restricted from further contact or enforcement action. For most clients, this occurs within weeks of initiating the process.",
  },
  {
    q: "Am I eligible for an Individual Voluntary Arrangement?",
    a: "An IVA is generally suitable for residents of England, Wales, or Northern Ireland who owe at least £6,000 to two or more creditors and possess a regular income enabling a monthly contribution. Equivalent arrangements exist in Scotland via Trust Deeds. A complimentary, no-obligation consultation is the most effective way to confirm eligibility.",
  },
  {
    q: "What if a free debt charity would better serve my needs?",
    a: "Integrity is central to our approach. If services such as StepChange, National Debtline, or Citizens Advice represent a more appropriate option, we will advise you accordingly — even if it means you do not proceed with us.",
  },
  {
    q: "Is my personal information kept confidential?",
    a: "Yes. All data is processed securely in accordance with UK GDPR. Your details are never sold and are shared only with your explicit consent — and solely with the licensed Insolvency Practitioner or provider you choose to appoint.",
  },
];

export default function FAQ() {
  const [open, setOpen] = useState(0);

  return (
    <section className="faq section" id="faq">
      <div className="container">
        <div className="faq__head">
          <span className="eyebrow">Frequently Asked Questions</span>
        </div>

        <div className="faq__shell">
          <div className="faq__accordion">
            <ul className="faq__list">
              {FAQS.map((item, idx) => {
                const isOpen = idx === open;
                return (
                  <li key={item.q} className={`faq__item${isOpen ? " is-open" : ""}`}>
                    <button
                      className="faq__q"
                      onClick={() => setOpen(isOpen ? -1 : idx)}
                      aria-expanded={isOpen}
                      type="button"
                    >
                      <span className="faq__num">{String(idx + 1).padStart(2, "0")}</span>
                      <span className="faq__q-text">{item.q}</span>
                      <span className="faq__icon" aria-hidden>
                        <FiChevronDown />
                      </span>
                    </button>
                    <div className="faq__a" aria-hidden={!isOpen}>
                      <p>{item.a}</p>
                    </div>
                  </li>
                );
              })}
            </ul>
          </div>

          <aside className="faq__aside">
            <h2>Clear answers to the questions we hear most often.</h2>
            <p>
              If your query is not addressed below, please contact our advisory team on{" "}
              <a href="tel:+44 161 5096 075">+44 161 5096 075</a>. We will be pleased to assist.
            </p>
            <a href="#contact-form" className="btn btn--primary faq__cta">
              Speak to an Adviser
            </a>
          </aside>
        </div>
      </div>
    </section>
  );
}
