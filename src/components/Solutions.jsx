import { FiArrowRight, FiAward } from "react-icons/fi";
import "./Solutions.css";

const SOLUTIONS = [
  {
    name: "Individual Voluntary Arrangement",
    short: "IVA",
    pitch: "Our principal area of expertise. A formal, legally binding agreement enabling you to repay an affordable amount over five to six years, with remaining qualifying debt written off upon completion.",
    features: [
      "Potential write-off of unaffordable debt",
      "Consolidated monthly payment",
      "Protection from creditor enforcement",
      "Available in England, Wales & NI",
    ],
    flag: "Most chosen",
    region: "England · Wales · NI",
  },
  {
    name: "Debt Management Plan",
    short: "DMP",
    pitch: "An informal arrangement allowing reduced monthly repayments while maintaining flexibility throughout the repayment period.",
    features: [
      "Reduced monthly repayments",
      "Informal and flexible structure",
      "Full repayment over an extended period",
      "Creditors may continue to apply interest",
    ],
    region: "UK-wide",
  },
  {
    name: "Debt Relief Order",
    short: "DRO",
    pitch: "Designed for individuals with limited income, minimal assets, and total debts below £30,000. Qualifying debts may be discharged following a twelve-month supervision period.",
    features: [
      "Suitable for limited income circumstances",
      "Debts up to £30,000",
      "Twelve-month qualifying period",
      "Lower establishment costs",
    ],
    region: "England · Wales · NI",
  },
  {
    name: "Trust Deed",
    short: "Scottish Trust Deed",
    pitch: "Scotland's formal equivalent to an IVA — a legally binding arrangement to repay what you can afford, with remaining debt typically written off after four years.",
    features: [
      "Scotland's formal equivalent to an IVA",
      "Typically four-year term",
      "Protection from creditor action",
      "Safeguards qualifying assets",
    ],
    region: "Scotland",
  },
  {
    name: "Bankruptcy",
    short: "Bankruptcy",
    pitch: "A formal insolvency procedure that may be suitable where alternative solutions are not viable. We ensure you fully understand the legal and financial consequences before proceeding.",
    features: [
      "Substantial debt may be discharged",
      "Typically twelve-month duration",
      "Impact on credit rating",
      "Certain assets may be realised",
    ],
    region: "UK-wide",
  },
  {
    name: "Consolidation Advice",
    short: "Loan / Consolidation",
    pitch: "In certain circumstances, consolidating existing borrowing may be appropriate. We provide impartial guidance to help you assess suitability and long-term impact.",
    features: [
      "Consolidate multiple liabilities",
      "Single fixed monthly payment",
      "May preserve future credit options",
      "Impartial comparative guidance",
    ],
    region: "UK-wide",
  },
];

export default function Solutions() {
  return (
    <section className="solutions section" id="solutions">
      <div className="container">
        <div className="section-head">
          <span className="eyebrow">Debt Solutions</span>
          <h2>Identifying the most appropriate solution for your circumstances.</h2>
          <p>
            Effective debt resolution requires a personalised approach. We guide you through the
            full range of UK debt solutions, explain the implications of each option, and support
            you in selecting the route that best reflects your financial position and long-term
            objectives.
          </p>
        </div>

        <div className="solutions__grid">
          {SOLUTIONS.map((s) => (
            <article
              className={`sol-card${s.flag ? " sol-card--featured" : ""}`}
              key={s.name}
            >
              <div className="sol-card__head">
                <span className="sol-card__short">{s.short}</span>
                {s.flag && (
                  <span className="sol-card__flag">
                    <FiAward aria-hidden /> {s.flag}
                  </span>
                )}
              </div>

              <h3>{s.name}</h3>
              <p className="sol-card__pitch">{s.pitch}</p>

              <ul className="sol-card__features">
                {s.features.map((f) => (
                  <li key={f}>{f}</li>
                ))}
              </ul>

              <div className="sol-card__foot">
                <span className="sol-card__region">{s.region}</span>
                <a href="#contact-form" className="sol-card__link">
                  Learn more <FiArrowRight aria-hidden />
                </a>
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
