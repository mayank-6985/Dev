import { GraduationCap } from "lucide-react";
import { SpotlightCard } from "./SpotlightCard";

export function Education({ education }) {
  return (
    <section className="section" id="education" aria-labelledby="education-heading">
      <div className="container">
        <div className="section-head reveal">
          <span className="section-index">05</span>
          <h2 id="education-heading" className="section-title">
            Education
          </h2>
          <p className="section-subtitle">
            Academic foundation in computer applications and software engineering.
          </p>
        </div>

        <div className="education-list">
          {education.map((edu) => (
            <SpotlightCard as="article" className="edu-card reveal" key={edu.degree}>
              <div className="edu-left">
                <span className="edu-icon">
                  <GraduationCap size={22} strokeWidth={1.8} />
                </span>
                <div>
                  <h3 className="edu-degree">{edu.degree}</h3>
                  <p className="edu-institution">{edu.institution}</p>
                </div>
              </div>
              <span className="edu-period">{edu.period}</span>
            </SpotlightCard>
          ))}
        </div>
      </div>
    </section>
  );
}
