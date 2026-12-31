import { useState } from "react";
import { ArrowUpRight } from "lucide-react";
import { ProjectMockup } from "./ProjectMockup";
import { SpotlightCard } from "./SpotlightCard";

export function Projects({ categories, projects, onSelectProject }) {
  const [filter, setFilter] = useState("all");
  const visibleProjects =
    filter === "all"
      ? projects
      : projects.filter((project) => project.category === filter);

  return (
    <section className="section" id="projects" aria-labelledby="projects-heading">
      <div className="container">
        <div className="section-head section-head-split reveal">
          <div>
            <span className="section-index">04</span>
            <h2 id="projects-heading" className="section-title">
              Projects
            </h2>
            <p className="section-subtitle">
              Selected ERP, HRMS, desktop, and web platforms built and integrated end-to-end.
            </p>
          </div>

          <div className="filter-bar" role="group" aria-label="Filter projects by type">
            {categories.map((cat) => (
              <button
                key={cat.id}
                type="button"
                className={`filter-pill ${filter === cat.id ? "is-active" : ""}`}
                onClick={() => setFilter(cat.id)}
              >
                {cat.label}
                {cat.id === "all" && <span>{projects.length}</span>}
              </button>
            ))}
          </div>
        </div>

        <div className="projects-grid">
          {visibleProjects.map((project) => (
            <SpotlightCard
              as="button"
              type="button"
              key={project.id}
              className="project-card"
              onClick={() => onSelectProject(project)}
              aria-label={`View details for ${project.title}`}
            >
              <div className="project-visual">
                <ProjectMockup visualType={project.visualType} />
              </div>
              <div className="project-body">
                <div className="project-meta-row">
                  <span className="project-category">{project.categoryLabel}</span>
                  <span className="project-arrow" aria-hidden="true">
                    <ArrowUpRight size={14} strokeWidth={2} />
                  </span>
                </div>
                <h3 className="project-title">{project.title}</h3>
                <p className="project-summary">{project.summary}</p>
                <div className="project-footer">
                  <div className="tag-row">
                    {project.stack.map((tech) => (
                      <span className="tag" key={tech}>
                        {tech}
                      </span>
                    ))}
                  </div>
                  <span className="project-cta-hint">Details →</span>
                </div>
              </div>
            </SpotlightCard>
          ))}
        </div>
      </div>
    </section>
  );
}
