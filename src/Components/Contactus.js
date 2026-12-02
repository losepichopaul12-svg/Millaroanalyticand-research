import { useState } from "react";
import "./Contact.css";

function Contact() {
  const [name, setName] = useState("");
  const [organization, setOrganization] = useState("");
  const [email, setEmail] = useState("");
  const [message, setMessage] = useState("");
  const [status, setStatus] = useState("idle");
  const [errorMessage, setErrorMessage] = useState("");

  const handleContactSubmit = async (e) => {
    e.preventDefault();
    setStatus("sending");
    setErrorMessage("");

    try {
      const response = await fetch("https://api.web3forms.com/submit", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
          Accept: "application/json",
        },
        body: JSON.stringify({
          access_key: "c8e4fa8a-b4c5-4024-b925-0767fcbc4050",
          subject: `New Inquiry from ${name} - Millaro Analytics and consultancy Research`,
          name,
          organization,
          email,
          message,
        }),
      });

      const data = await response.json();

      if (response.ok && data.success) {
        setStatus("success");
        setName("");
        setOrganization("");
        setEmail("");
        setMessage("");
      } else {
        setStatus("error");
        setErrorMessage(data.message || "Could not send message. Please try again.");
      }
    } catch (err) {
      setStatus("error");
      setErrorMessage("Network error. Please check your connection and try again.");
    }
  };

  return (
    <div className="container section-1">
      <div className="text-center mb-5">
        <small className="text-uppercase fw-bold accent-label">
          Start a Conversation
        </small>
        <h1 className="h2 fw-bold mt-1 heading-dark">
          Contact Milaro Data Research
        </h1>
        <p className="mx-auto copy-muted intro-box">
          Reach out to discuss a survey, monitoring &amp; evaluation assignment, or custom data dashboard.
        </p>
      </div>

      <div className="row g-4 align-items-stretch">
        <div className="col-lg-5">
          <div className="side-panel p-4 p-lg-5 h-100 shadow-sm">
            <h2 className="h4 fw-bold mb-3 text-white">Lodwar Head Office</h2>
            <p className="small text-light opacity-75 mb-4">
              Visit our office in Lodwar town or contact our coordination desk directly by phone or email.
            </p>

            <div className="d-flex flex-column gap-3 small">
              <div>
                <div className="side-label">Office Location</div>
                <div>Kanamkemer Road, Lodwar Town</div>
                <div className="opacity-75">Turkana County, Kenya</div>
              </div>

              <div>
                <div className="side-label">Phone</div>
                <div>+254 712 480 910</div>
              </div>

              <div>
                <div className="side-label">Email</div>
                <div>millaro.arc@gmail.com</div>
              </div>

              <div>
                <div className="side-label">Working Hours</div>
                <div>Monday – Friday: 8:00 AM – 5:00 PM EAT</div>
                <div className="opacity-75">Saturday: By Appointment</div>
              </div>
            </div>
          </div>
        </div>

        <div className="col-lg-7">
          <div className="main-card p-4 p-lg-5 h-100 shadow-sm">
            <h2 className="h4 fw-bold mb-3 heading-dark">Send Us a Message</h2>

            {status === "success" && (
              <div
                className="alert alert-success d-flex align-items-center justify-content-between"
                role="alert"
              >
                <div>
                  <strong>Thank you!</strong> Your inquiry has been sent to our Lodwar team. We will respond within 1 business day.
                </div>
                <button
                  type="button"
                  className="btn-close ms-3"
                  aria-label="Close"
                  onClick={() => setStatus("idle")}
                />
              </div>
            )}

            {status === "error" && (
              <div
                className="alert alert-danger d-flex align-items-center justify-content-between"
                role="alert"
              >
                <div>{errorMessage}</div>
                <button
                  type="button"
                  className="btn-close ms-3"
                  aria-label="Close"
                  onClick={() => setStatus("idle")}
                />
              </div>
            )}

            <form onSubmit={handleContactSubmit}>
              <div className="row g-3 mb-3">
                <div className="col-md-6">
                  <label className="form-label small fw-semibold heading-dark">
                    Full Name *
                  </label>
                  <input
                    type="text"
                    required
                    className="form-control"
                    placeholder="Sarah Ekai"
                    value={name}
                    onChange={(e) => setName(e.target.value)}
                  />
                </div>
                <div className="col-md-6">
                  <label className="form-label small fw-semibold heading-dark">
                    Organization / NGO
                  </label>
                  <input
                    type="text"
                    className="form-control"
                    placeholder="Turkana Development Partners"
                    value={organization}
                    onChange={(e) => setOrganization(e.target.value)}
                  />
                </div>
              </div>

              <div className="mb-3">
                <label className="form-label small fw-semibold heading-dark">
                  Email Address *
                </label>
                <input
                  type="email"
                  required
                  className="form-control"
                  placeholder="email@organization.org"
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                />
              </div>

              <div className="mb-4">
                <label className="form-label small fw-semibold heading-dark">
                  Project Details / Message *
                </label>
                <textarea
                  rows="4"
                  required
                  className="form-control"
                  placeholder="Tell us about your research goals, target locations, or timeline..."
                  value={message}
                  onChange={(e) => setMessage(e.target.value)}
                />
              </div>

              <button
                type="submit"
                disabled={status === "sending"}
                className="btn action-btn px-4 py-2 rounded-3"
              >
                {status === "sending" ? "Sending..." : "Send Message"}
              </button>
            </form>
          </div>
        </div>
      </div>
    </div>
  );
}

export default Contact;