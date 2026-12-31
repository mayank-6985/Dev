import { useEffect, useRef } from "react";
import { createPortal } from "react-dom";
import { Printer, X } from "lucide-react";

export function ResumeModal({ isOpen, data, onClose }) {
  const closeRef = useRef(null);

  useEffect(() => {
    if (!isOpen) return;
    const prevFocused = document.activeElement;
    closeRef.current?.focus();

    const onKeyDown = (e) => {
      if (e.key === "Escape") onClose();
    };
    document.addEventListener("keydown", onKeyDown);
    return () => {
      document.removeEventListener("keydown", onKeyDown);
      if (prevFocused && typeof prevFocused.focus === "function") {
        prevFocused.focus();
      }
    };
  }, [isOpen, onClose]);

  if (!isOpen) return null;

  const { profile, skillGroups, experience, projects, education } = data;

  return createPortal(
    <div
      id="resume-modal"
      className="modal-backdrop"
      role="dialog"
      aria-modal="true"
      aria-labelledby="resume-modal-title"
      onClick={(e) => {
        if (e.target === e.currentTarget) onClose();
      }}
    >
      <div className="modal-sheet modal-resume">
        <div className="resume-modal-bar no-print">
          <div>
            <h2 id="resume-modal-title">Resume Preview</h2>
            <p>Formatted for A4 PDF export · Employer name withheld for confidentiality.</p>
          </div>
          <div className="resume-modal-actions">
            <button
              type="button"
              className="btn btn-primary btn-sm"
              onClick={() => window.print()}
            >
              <Printer size={15} strokeWidth={2} />
              <span>Print / Save PDF</span>
            </button>
            <button
              ref={closeRef}
              type="button"
              className="modal-close modal-close-inline"
              onClick={onClose}
              aria-label="Close resume preview"
            >
              <X size={17} strokeWidth={2} />
            </button>
          </div>
        </div>

        <article className="resume-paper">
          <header className="cv-header">
            <h1>{profile.name.toUpperCase()}</h1>
            <p className="cv-role">{profile.title}</p>
            <div className="cv-contact">
              <span>{profile.location}</span>
              <span>|</span>
              <a href={profile.phoneHref}>{profile.phone}</a>
              <span>|</span>
              <a href={profile.emailHref}>{profile.email}</a>
            </div>
          </header>

          <section className="cv-section">
            <h2 className="cv-section-title">Professional Summary</h2>
            <p>{profile.summary}</p>
          </section>

          <section className="cv-section">
            <h2 className="cv-section-title">Technical Skills</h2>
            <ul className="cv-list">
              {skillGroups.map((group) => (
                <li key={group.id}>
                  <strong>{group.label}:</strong> {group.items.join(", ")}
                </li>
              ))}
            </ul>
          </section>

          <section className="cv-section">
            <h2 className="cv-section-title">Professional Experience</h2>
            {experience.map((exp) => (
              <div className="cv-entry" key={`${exp.role}-${exp.period}`}>
                <div className="cv-entry-head">
                  <strong>{exp.role}</strong>
                  <span>{exp.period}</span>
                </div>
                <div className="cv-entry-sub">
                  {exp.company}, {exp.location}
                </div>
                <ul className="cv-list">
                  {exp.bullets.map((bullet) => (
                    <li key={bullet}>{bullet}</li>
                  ))}
                </ul>
              </div>
            ))}
          </section>

          <section className="cv-section">
            <h2 className="cv-section-title">Projects</h2>
            {projects.map((project) => (
              <div className="cv-entry" key={project.id}>
                <div className="cv-entry-head">
                  <strong>
                    {project.title}
                    {project.resumeSuffix}{" "}
                    <span className="cv-project-stack">
                      | <em>{project.stack.join(", ")}</em>
                    </span>
                  </strong>
                </div>
                <ul className="cv-list">
                  {project.highlights.map((highlight) => (
                    <li key={highlight}>{highlight}</li>
                  ))}
                </ul>
              </div>
            ))}
          </section>

          <section className="cv-section">
            <h2 className="cv-section-title">Education</h2>
            {education.map((edu) => (
              <div className="cv-entry" key={edu.degree}>
                <div className="cv-entry-head">
                  <strong>{edu.degree}</strong>
                  <span>{edu.period}</span>
                </div>
                <div className="cv-entry-sub">{edu.institution}</div>
              </div>
            ))}
          </section>
        </article>
      </div>
    </div>,
    document.body
  );
}
