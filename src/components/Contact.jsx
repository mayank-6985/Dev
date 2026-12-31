import { useState } from "react";
import { Send } from "lucide-react";
import { SpotlightCard } from "./SpotlightCard";

const EMPTY_FORM = { name: "", email: "", subject: "", message: "" };
const EMPTY_ERRORS = { name: "", email: "", subject: "", message: "" };

export function Contact({ profile, onCopy, onToast }) {
  const [values, setValues] = useState(EMPTY_FORM);
  const [errors, setErrors] = useState(EMPTY_ERRORS);
  const [status, setStatus] = useState("");

  const handleChange = (field) => (event) => {
    setValues((prev) => ({ ...prev, [field]: event.target.value }));
    if (errors[field]) {
      setErrors((prev) => ({ ...prev, [field]: "" }));
    }
  };

  const validate = () => {
    const trimmed = {
      name: values.name.trim(),
      email: values.email.trim(),
      subject: values.subject.trim(),
      message: values.message.trim()
    };
    const nextErrors = { ...EMPTY_ERRORS };
    let isValid = true;

    if (trimmed.name.length < 2) {
      nextErrors.name = "Please enter your name.";
      isValid = false;
    }
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(trimmed.email)) {
      nextErrors.email = "Please enter a valid email address.";
      isValid = false;
    }
    if (trimmed.subject.length < 3) {
      nextErrors.subject = "Please add a short subject.";
      isValid = false;
    }
    if (trimmed.message.length < 10) {
      nextErrors.message = "Please enter at least 10 characters.";
      isValid = false;
    }

    setErrors(nextErrors);
    return isValid ? trimmed : null;
  };

  const formatBody = (trimmed) =>
    `Hi ${profile.name},\n\n${trimmed.message}\n\nBest regards,\n${trimmed.name}\n${trimmed.email}`;

  const handleSubmit = (event) => {
    event.preventDefault();
    const trimmed = validate();
    if (!trimmed) {
      setStatus("");
      return;
    }
    const mailto = `mailto:${profile.email}?subject=${encodeURIComponent(
      trimmed.subject
    )}&body=${encodeURIComponent(formatBody(trimmed))}`;
    setStatus(`Opening email draft to ${profile.email}...`);
    onToast("Opening email draft");
    window.location.href = mailto;
  };

  const handleCopyMessage = async () => {
    const trimmed = validate();
    if (!trimmed) return;
    const formatted = `To: ${profile.email}\nSubject: ${trimmed.subject}\n\n${formatBody(trimmed)}`;
    const ok = await onCopy(formatted, "Formatted message");
    if (ok) setStatus("Message copied to clipboard.");
  };

  return (
    <section className="section section-contact" id="contact" aria-labelledby="contact-heading">
      <div className="container">
        <div className="section-head reveal">
          <span className="section-index">06</span>
          <h2 id="contact-heading" className="section-title">
            Contact
          </h2>
          <p className="section-subtitle">
            Reach out directly for software engineering roles, project collaborations, or technical discussions.
          </p>
        </div>

        <div className="contact-grid">
          <div className="contact-info reveal">
            <SpotlightCard className="contact-card">
              <div className="contact-card-main">
                <span className="contact-label">Email</span>
                <a href={profile.emailHref} className="contact-value">
                  {profile.email}
                </a>
              </div>
              <button
                type="button"
                className="copy-btn"
                onClick={() => onCopy(profile.email, "Email address")}
                aria-label="Copy email address"
              >
                Copy
              </button>
            </SpotlightCard>

            <SpotlightCard className="contact-card">
              <div className="contact-card-main">
                <span className="contact-label">Phone</span>
                <a href={profile.phoneHref} className="contact-value">
                  {profile.phone}
                </a>
              </div>
              <button
                type="button"
                className="copy-btn"
                onClick={() => onCopy(profile.phone, "Phone number")}
                aria-label="Copy phone number"
              >
                Copy
              </button>
            </SpotlightCard>

            <SpotlightCard className="contact-card">
              <div className="contact-card-main">
                <span className="contact-label">Location</span>
                <span className="contact-value">{profile.location}</span>
              </div>
              <span className="contact-tag">{profile.timezone}</span>
            </SpotlightCard>
          </div>

          <SpotlightCard
            as="form"
            className="contact-form reveal"
            onSubmit={handleSubmit}
            noValidate
          >
            <div className="form-head">
              <h3>Send a message</h3>
              <p>
                Composes directly to <code>{profile.email}</code> via your email client — or copy your formatted note.
              </p>
            </div>

            <div className="form-row">
              <div className={`field ${errors.name ? "has-error" : ""}`}>
                <label htmlFor="sender-name">Your name</label>
                <input
                  type="text"
                  id="sender-name"
                  name="name"
                  placeholder="Alex Patel"
                  autoComplete="name"
                  value={values.name}
                  onChange={handleChange("name")}
                />
                <span className="field-error">{errors.name}</span>
              </div>
              <div className={`field ${errors.email ? "has-error" : ""}`}>
                <label htmlFor="sender-email">Your email</label>
                <input
                  type="email"
                  id="sender-email"
                  name="email"
                  placeholder="alex@example.com"
                  autoComplete="email"
                  value={values.email}
                  onChange={handleChange("email")}
                />
                <span className="field-error">{errors.email}</span>
              </div>
            </div>

            <div className={`field ${errors.subject ? "has-error" : ""}`}>
              <label htmlFor="sender-subject">Subject</label>
              <input
                type="text"
                id="sender-subject"
                name="subject"
                placeholder="Software Engineering opportunity / Project inquiry"
                value={values.subject}
                onChange={handleChange("subject")}
              />
              <span className="field-error">{errors.subject}</span>
            </div>

            <div className={`field ${errors.message ? "has-error" : ""}`}>
              <label htmlFor="sender-message">Message</label>
              <textarea
                id="sender-message"
                name="message"
                rows={4}
                placeholder="Tell me briefly about the role, project, or timeline..."
                value={values.message}
                onChange={handleChange("message")}
              />
              <span className="field-error">{errors.message}</span>
            </div>

            <div className="form-actions">
              <button type="submit" className="btn btn-primary">
                <span>Open in Email App</span>
                <Send size={15} strokeWidth={2} />
              </button>
              <button
                type="button"
                className="btn btn-outline"
                onClick={handleCopyMessage}
              >
                Copy Message
              </button>
            </div>
            <p className="form-status" role="status" aria-live="polite">
              {status}
            </p>
          </SpotlightCard>
        </div>
      </div>
    </section>
  );
}
