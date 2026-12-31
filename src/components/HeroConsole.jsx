import { useRef, useState } from "react";
import { Building2 } from "lucide-react";
import { SpotlightCard } from "./SpotlightCard";

const TABS = [
  { id: "overview", label: "Overview" },
  { id: "stack", label: "Stack" },
  { id: "timeline", label: "Career" }
];

export function HeroConsole({ profile, stackRows, experience, education }) {
  const [activeTab, setActiveTab] = useState("overview");
  const tabRefs = useRef([]);
  const currentRole = experience[0];

  const handleKeyDown = (event, index) => {
    if (event.key !== "ArrowRight" && event.key !== "ArrowLeft") return;
    event.preventDefault();
    const dir = event.key === "ArrowRight" ? 1 : -1;
    const nextIndex = (index + dir + TABS.length) % TABS.length;
    setActiveTab(TABS[nextIndex].id);
    tabRefs.current[nextIndex]?.focus();
  };

  return (
    <aside className="hero-panel reveal" aria-label="Interactive engineer profile overview">
      <SpotlightCard className="console-card">
        <div className="console-topbar">
          <div className="console-dots" aria-hidden="true">
            <span />
            <span />
            <span />
          </div>
          <span className="console-file">dev.profile.json</span>
          <span className="console-badge">ACTIVE</span>
        </div>

        <div className="console-tabs" role="tablist" aria-label="Profile views">
          {TABS.map((tab, index) => (
            <button
              key={tab.id}
              ref={(el) => {
                tabRefs.current[index] = el;
              }}
              type="button"
              role="tab"
              aria-selected={activeTab === tab.id}
              aria-controls={`panel-${tab.id}`}
              className={`console-tab ${activeTab === tab.id ? "is-active" : ""}`}
              onClick={() => setActiveTab(tab.id)}
              onKeyDown={(e) => handleKeyDown(e, index)}
            >
              {tab.label}
            </button>
          ))}
        </div>

        <div className="console-body">
          {activeTab === "overview" && (
            <div className="console-tabpanel" id="panel-overview" role="tabpanel">
              <pre className="code-view">
                <code>
                  <span className="tok-brace">{"{"}</span>
                  {"\n  "}
                  <span className="tok-key">"name"</span>:{" "}
                  <span className="tok-str">"{profile.name}"</span>,
                  {"\n  "}
                  <span className="tok-key">"role"</span>:{" "}
                  <span className="tok-str">"Software Engineer &amp; PM"</span>,
                  {"\n  "}
                  <span className="tok-key">"location"</span>:{" "}
                  <span className="tok-str">"{profile.location}"</span>,
                  {"\n  "}
                  <span className="tok-key">"employer"</span>:{" "}
                  <span className="tok-str">"{currentRole?.company}"</span>,
                  {"\n  "}
                  <span className="tok-key">"focus"</span>: [
                  {"\n    "}
                  <span className="tok-str">"Web Applications"</span>,
                  {"\n    "}
                  <span className="tok-str">"Cross-Platform Desktop"</span>,
                  {"\n    "}
                  <span className="tok-str">"RESTful APIs &amp; Schemas"</span>
                  {"\n  "}],
                  {"\n  "}
                  <span className="tok-key">"platforms"</span>: [
                  <span className="tok-str">"ERP"</span>,{" "}
                  <span className="tok-str">"HRMS"</span>,{" "}
                  <span className="tok-str">"Admin"</span>]
                  {"\n"}
                  <span className="tok-brace">{"}"}</span>
                </code>
              </pre>
              <div className="console-foot">
                <span className="console-foot-label">
                  <Building2 size={13} strokeWidth={1.8} />
                  {currentRole?.company}, {currentRole?.location}
                </span>
                <span className="mono-dim">Mar 2026 – Present</span>
              </div>
            </div>
          )}

          {activeTab === "stack" && (
            <div className="console-tabpanel" id="panel-stack" role="tabpanel">
              <div className="mini-stack-grid">
                {stackRows.map((row) => (
                  <div className="mini-stack-row" key={row.label}>
                    <span className="mini-stack-key">{row.label}</span>
                    <div className="mini-stack-vals">
                      {row.values.map((val) => (
                        <span key={val}>{val}</span>
                      ))}
                    </div>
                  </div>
                ))}
              </div>
            </div>
          )}

          {activeTab === "timeline" && (
            <div className="console-tabpanel" id="panel-timeline" role="tabpanel">
              <ol className="mini-timeline">
                {experience.map((exp) => (
                  <li key={exp.role}>
                    <span className={`mini-tl-dot ${exp.isCurrent ? "is-current" : ""}`} />
                    <div>
                      <strong>{exp.role}</strong>
                      <span>
                        {exp.company}, {exp.location} · {exp.period}
                      </span>
                    </div>
                  </li>
                ))}
                {education.map((edu) => (
                  <li key={edu.degree}>
                    <span className="mini-tl-dot" />
                    <div>
                      <strong>{edu.degree}</strong>
                      <span>
                        BKNMU, Junagadh · {edu.period}
                      </span>
                    </div>
                  </li>
                ))}
              </ol>
            </div>
          )}
        </div>
      </SpotlightCard>
    </aside>
  );
}
