import { useEffect, useRef } from "react";
import { createPortal } from "react-dom";
import { X } from "lucide-react";
import { ProjectMockup } from "./ProjectMockup";

export function ProjectModal({ project, onClose }) {
  const closeRef = useRef(null);

  useEffect(() => {
    if (!project) return;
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
  }, [project, onClose]);

  if (!project) return null;

  return createPortal(
    <div
      className="modal-backdrop"
      role="dialog"
      aria-modal="true"
      aria-labelledby="project-modal-title"
      onClick={(e) => {
        if (e.target === e.currentTarget) onClose();
      }}
    >
      <div className="modal-sheet modal-project">
        <button
          ref={closeRef}
          type="button"
          className="modal-close"
          onClick={onClose}
          aria-label="Close project details"
        >
          <X size={17} strokeWidth={2} />
        </button>

        <div className="modal-project-visual">
          <ProjectMockup visualType={project.visualType} />
        </div>

        <span className="project-category">{project.categoryLabel}</span>
        <h2 id="project-modal-title" className="modal-project-title">
          {project.title}
        </h2>
        <p className="modal-project-sub">{project.subtitle}</p>

        <div className="modal-arch-grid">
          {project.architecture.map((item) => (
            <div className="modal-arch-item" key={item.label}>
              <span>{item.label}</span>
              <strong>{item.value}</strong>
            </div>
          ))}
        </div>

        <h3 className="modal-section-title">Key Contributions</h3>
        <ul className="timeline-bullets">
          {project.highlights.map((highlight) => (
            <li key={highlight}>{highlight}</li>
          ))}
        </ul>

        <h3 className="modal-section-title">Technology Stack</h3>
        <div className="tag-row">
          {project.stack.map((tech) => (
            <span className="tag" key={tech}>
              {tech}
            </span>
          ))}
        </div>
      </div>
    </div>,
    document.body
  );
}
