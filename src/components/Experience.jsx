import { Lock } from "lucide-react";
import { SpotlightCard } from "./SpotlightCard";

export function Experience({ experience }) {
  return (
    <section className="section" id="experience" aria-labelledby="experience-heading">
      <div className="container">
        <div className="section-head reveal">
          <span className="section-index">03</span>
          <h2 id="experience-heading" className="section-title">
            Experience
          </h2>
          <p className="section-subtitle">
            Hands-on engineering growth and project leadership. Employer name withheld for privacy.
          </p>
        </div>

        <div className="timeline">
          {experience.map((exp) => (
            <SpotlightCard
              as="article"
              key={`${exp.role}-${exp.period}`}
              className={`timeline-item reveal ${exp.isCurrent ? "is-current" : ""}`}
            >
              <span className="timeline-node" aria-hidden="true" />
              <div className="timeline-top">
                <h3 className="timeline-role">{exp.role}</h3>
                <span className="timeline-period">{exp.period}</span>
              </div>
              <div className="timeline-meta">
                <span className="company-pill">
                  <Lock size={14} strokeWidth={1.8} />
                  {exp.company}, {exp.location}
                </span>
                {exp.confidentialNote && (
                  <span className="confidential-tag" title="Employer name intentionally withheld">
                    {exp.confidentialNote}
                  </span>
                )}
                <span className="mono-dim">· {exp.type}</span>
              </div>
              <ul className="timeline-bullets">
                {exp.bullets.map((bullet) => (
                  <li key={bullet}>{bullet}</li>
                ))}
              </ul>
              <div className="tag-row">
                {exp.stack.map((tech) => (
                  <span className="tag" key={tech}>
                    {tech}
                  </span>
                ))}
              </div>
            </SpotlightCard>
          ))}
        </div>
      </div>
    </section>
  );
}
