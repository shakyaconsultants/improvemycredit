import { useState } from "react";
import { FiStar, FiChevronLeft, FiChevronRight } from "react-icons/fi";
import "./Testimonials.css";

const DOTS_LIMIT = 6;

const REVIEWS = [
  {
    name: "Rebecca H.",
    location: "Leeds",
    debt: "£18,900 of debt",
    rating: 5,
    quote:
      "Following my divorce, credit card debt became unmanageable. The team listened without judgement and arranged an IVA within my means. Two years later, I finally have peace of mind again.",
    solution: "IVA Solution",
  },
  {
    name: "Michael T.",
    location: "Liverpool",
    debt: "£27,500 of debt",
    rating: 5,
    quote:
      "After redundancy, creditor contact became relentless. Within a week of contacting IMC, communication ceased. The Scottish Trust Deed they arranged has proven to be an excellent decision.",
    solution: "Scottish Trust Deed",
  },
  {
    name: "Claire & Andrew W.",
    location: "Bristol",
    debt: "£42,100 of debt",
    rating: 5,
    quote:
      "We believed bankruptcy was inevitable. Their adviser reviewed every alternative and secured an IVA that protects our home. The service was honest, professional, and reassuring throughout.",
    solution: "IVA Solution",
  },
  {
    name: "Sophie L.",
    location: "Newcastle",
    debt: "£11,300 of debt",
    rating: 5,
    quote:
      "I qualified for a DRO and was advised that charitable support was also available. That level of integrity is uncommon. I proceeded with IMC and am now entirely debt-free.",
    solution: "Debt Relief Order",
  },
];

function initials(name) {
  return name
    .split(/[\s&]+/)
    .filter(Boolean)
    .map((part) => part[0])
    .join("")
    .slice(0, 2)
    .toUpperCase();
}

export default function Testimonials() {
  const [i, setI] = useState(0);
  const total = REVIEWS.length;
  const useDots = total <= DOTS_LIMIT;
  const r = REVIEWS[i];

  const next = () => setI((v) => (v + 1) % total);
  const prev = () => setI((v) => (v - 1 + total) % total);

  return (
    <section className="tst section" aria-label="Client testimonials">
      <div className="container">
        <div className="section-head">
          <span className="eyebrow">Client Stories</span>
          <h2>Verified experiences from clients who regained financial control.</h2>
          <p>
            We are privileged to have assisted thousands of UK families in restoring stability to
            their finances. The following accounts reflect a selection of their outcomes.
          </p>
        </div>

        <article className="tst__card" key={r.name}>
          <div className="tst__profile">
            <div className="tst__avatar-wrap">
              <span className="tst__avatar" aria-hidden>
                {initials(r.name)}
              </span>
            </div>
            <strong className="tst__name">{r.name}</strong>
            <span className="tst__location">{r.location}</span>
            <span className="tst__debt">{r.debt}</span>
            <div className="tst__rating" aria-label={`${r.rating} out of 5 stars`}>
              {Array.from({ length: r.rating }).map((_, k) => (
                <FiStar key={k} aria-hidden />
              ))}
            </div>
            <span className="tst__solution">{r.solution}</span>
          </div>

          <div className="tst__content">
            <blockquote className="tst__quote">"{r.quote}"</blockquote>

            <div className="tst__nav">
              <button
                className="tst__arrow"
                onClick={prev}
                aria-label="Previous testimonial"
                type="button"
              >
                <FiChevronLeft />
              </button>

              {useDots ? (
                <div className="tst__dots" role="tablist" aria-label="Testimonial pages">
                  {REVIEWS.map((review, k) => (
                    <button
                      key={review.name}
                      type="button"
                      className={`tst__dot${k === i ? " is-active" : ""}`}
                      onClick={() => setI(k)}
                      aria-label={`Go to ${review.name}'s story`}
                      aria-selected={k === i}
                      role="tab"
                    />
                  ))}
                </div>
              ) : (
                <p className="tst__count">Story {i + 1} of {total}</p>
              )}

              <button
                className="tst__arrow"
                onClick={next}
                aria-label="Next testimonial"
                type="button"
              >
                <FiChevronRight />
              </button>
            </div>
          </div>
        </article>
      </div>
    </section>
  );
}
