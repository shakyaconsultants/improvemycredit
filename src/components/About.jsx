import { FiMessageCircle, FiShield, FiMap } from "react-icons/fi";
import "./About.css";

const VALUES = [
  {
    icon: FiMessageCircle,
    title: "Compassionate, never judgemental",
    body: "We begin by listening. Our advisers are trained to respond to life's financial challenges — including illness, redundancy, separation, and rising living costs — with understanding and discretion.",
  },
  {
    icon: FiShield,
    title: "Authorised UK specialists",
    body: "We collaborate with licensed Insolvency Practitioners and operate transparently in accordance with FCA-aware standards of conduct.",
  },
  {
    icon: FiMap,
    title: "Transparent, client-first guidance",
    body: "We recommend only solutions that genuinely serve your interests. Where a free debt charity may be more appropriate, we will direct you accordingly.",
  },
];

export default function About() {
  return (
    <section className="about section" id="about">
      <div className="container">
        <div className="about__grid">
          <div className="about__copy">
            <span className="eyebrow">About Us</span>
            <h2>Professional debt guidance, delivered with integrity — since 2013.</h2>
            <p>
              Improve My Credit was established on a clear principle: individuals facing financial
              difficulty are entitled to transparent, professional advice — without stigma,
              undisclosed charges, or undue sales pressure. Today, we are recognised as a trusted
              debt advisory service, assisting clients throughout England, Wales, Scotland and
              Northern Ireland.
            </p>
            <p>
              We specialise in <strong>Individual Voluntary Arrangements (IVAs)</strong> and work
              in partnership with licensed, FCA-aware Insolvency Practitioners to provide each
              client with a confidential assessment and a tailored strategy aligned to their
              circumstances.
            </p>
          </div>

          <div className="about__media">
            <div className="about__photo">
              <img
                src="https://images.unsplash.com/photo-1454165804606-c3d57bc86b40?auto=format&fit=crop&w=1000&q=75"
                alt="Person reviewing finances and planning a way out of debt"
                loading="lazy"
              />
            </div>
            <div className="about__photo-accent">
              <strong>13+</strong>
              <span>Years supporting UK households</span>
            </div>
          </div>
        </div>

        <ul className="about__values">
          {VALUES.map(({ icon: Icon, title, body }) => (
            <li key={title}>
              <span className="about__value-icon" aria-hidden>
                <Icon />
              </span>
              <div>
                <h4>{title}</h4>
                <p>{body}</p>
              </div>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}
