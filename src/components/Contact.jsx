import { useState, useRef } from "react";
import { FiMapPin, FiPhone, FiMail, FiClock, FiSend, FiCheck, FiLoader } from "react-icons/fi";
import "./Contact.css";

export default function Contact() {
  const formRef  = useRef(null);
  const [status, setStatus] = useState("idle");
  const [errorMessage, setErrorMessage] = useState("");

  const onSubmit = async (e) => {
    e.preventDefault();
    setStatus("sending");
    setErrorMessage("");

    const formData = new FormData(formRef.current);
    const payload = Object.fromEntries(formData.entries());

    try {
      const response = await fetch("/api/enquiry", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(payload),
      });

      const data = await response.json().catch(() => ({}));

      if (!response.ok) {
        throw new Error(data.error || "Request failed");
      }

      setStatus("success");
    } catch (err) {
      console.error("Enquiry error:", err);
      setErrorMessage(err.message || "Something went wrong");
      setStatus("error");
    }
  };

  return (
    <section className="contact section" id="contact">
      <div className="container">
        <div className="contact__shell">
          <div className="contact__intro">
            <span className="eyebrow">Get In Touch</span>
            <h2>Consult a UK debt specialist today.</h2>
            <p>
              Take the first step towards financial recovery. Contact us for a complimentary,
              no-obligation consultation. Our advisory team will review your circumstances with
              care and recommend the most appropriate course of action.
            </p>
          </div>

          <ul className="contact__cards">
            <li>
              <span className="contact__card-icon" aria-hidden><FiMapPin /></span>
              <div>
                <h4>Registered Office</h4>
                <p>20-22 Wenlock Road, London, England, N1 7GU</p>
              </div>
            </li>
            <li>
              <span className="contact__card-icon" aria-hidden><FiPhone /></span>
              <div>
                <h4>Complimentary Advice Line</h4>
                <p><a href="tel:+44 161 5096 075">+44 161 5096 075</a></p>
              </div>
            </li>
            <li>
              <span className="contact__card-icon" aria-hidden><FiMail /></span>
              <div>
                <h4>Email Enquiries</h4>
                <p>
                  <a href="mailto:info@improvemycredit.org.uk">
                    info@improvemycredit.org.uk
                  </a>
                </p>
              </div>
            </li>
            <li>
              <span className="contact__card-icon" aria-hidden><FiClock /></span>
              <div>
                <h4>Office Hours</h4>
                <p>Mon – Fri: 9:00am – 7:00pm</p>
              </div>
            </li>
          </ul>

          <div className="contact__form-wrap">
            {status === "success" ? (
              <div className="contact__success" role="status">
                <span className="contact__success-icon" aria-hidden>
                  <FiCheck />
                </span>
                <h3>Thank you — your enquiry has been received.</h3>
                <p>
                  A member of our UK advisory team will respond within one working day. For urgent
                  matters, please call us on{" "}
                  <a href="tel:+44 161 5096 075">+44 161 5096 075</a>.
                </p>
              </div>
            ) : (
              <form id="contact-form" ref={formRef} className="contact__form" onSubmit={onSubmit}>
                <div className="contact__form-head">
                  <h3>Request a complimentary callback</h3>
                  <p>Submit your details and a member of our team will contact you at a convenient time.</p>
                </div>

                {status === "error" && (
                  <div className="contact__error-banner">
                    We were unable to submit your enquiry. Please try again or contact us directly on{" "}
                    <a href="tel:+44 161 5096 075">+44 161 5096 075</a>.
                    {errorMessage && (
                      <p className="contact__error-detail">{errorMessage}</p>
                    )}
                  </div>
                )}

                <div className="contact__fields">
                  <label>
                    <span>Full Name</span>
                    <input name="full_name" type="text" placeholder="Your full name" required />
                  </label>

                  <label>
                    <span>Mobile Number</span>
                    <div className="contact__phone-row">
                      <span className="contact__phone-code">🇬🇧 +44</span>
                      <input name="mobile" type="tel" placeholder="7XXX XXXXXX" required />
                    </div>
                  </label>

                  <label>
                    <span>Email Address</span>
                    <input name="email" type="email" placeholder="you@example.com" required />
                  </label>

                  <label>
                    <span>Total Outstanding Debts</span>
                    <div className="contact__select-wrap">
                      <select name="total_debt" defaultValue="">
                        <option value="" disabled>Select amount</option>
                        <option>Under £5,000</option>
                        <option>£5,000 – £10,000</option>
                        <option>£10,000 – £20,000</option>
                        <option>£20,000 – £50,000</option>
                        <option>Over £50,000</option>
                      </select>
                    </div>
                  </label>

                  <div className="contact__row">
                    <label>
                      <span>Number of Creditors</span>
                      <div className="contact__select-wrap">
                        <select name="num_creditors" defaultValue="">
                          <option value="" disabled>Select</option>
                          <option>1</option>
                          <option>2</option>
                          <option>3</option>
                          <option>4</option>
                          <option>5</option>
                          <option>6 – 10</option>
                          <option>More than 10</option>
                        </select>
                      </div>
                    </label>
                    <label>
                      <span>Homeowner or Tenant?</span>
                      <div className="contact__select-wrap">
                        <select name="property_status" defaultValue="">
                          <option value="" disabled>Select</option>
                          <option>Homeowner</option>
                          <option>Tenant / Renting</option>
                          <option>Living with family</option>
                          <option>Other</option>
                        </select>
                      </div>
                    </label>
                  </div>

                  <label className="contact__check">
                    <input type="checkbox" required />
                    <span>
                      I agree to be contacted by Improve My Credit and have read the{" "}
                      <a href="#footer">privacy policy</a>.
                    </span>
                  </label>

                  <button
                    type="submit"
                    className="btn btn--primary contact__submit"
                    disabled={status === "sending"}
                  >
                    {status === "sending" ? (
                      <><FiLoader className="spin" aria-hidden /> Sending…</>
                    ) : (
                      <><FiSend aria-hidden /> Send Message</>
                    )}
                  </button>
                </div>
              </form>
            )}
          </div>
        </div>
      </div>
    </section>
  );
}
