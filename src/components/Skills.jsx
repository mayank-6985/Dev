import { useState } from "react";
import { Code2, Compass, Database, Layers, Wrench } from "lucide-react";
import { SpotlightCard } from "./SpotlightCard";

const ICON_MAP = {
  code: Code2,
  layers: Layers,
  database: Database,
  wrench: Wrench,
  compass: Compass
};

export function Skills({ skillGroups }) {
  const [filter, setFilter] = useState("all");
  const totalSkills = skillGroups.reduce((sum, g) => sum + g.items.length, 0);
  const visibleGroups =
    filter === "all"
      ? skillGroups
      : skillGroups.filter((group) => group.id === filter);

  return (
    <section className="section" id="skills" aria-labelledby="skills-heading">
      <div className="container">
        <div className="section-head section-head-split reveal">
          <div>
            <span className="section-index">02</span>
            <h2 id="skills-heading" className="section-title">
              Technical Skills
            </h2>
            <p className="section-subtitle">
              Core stack across interfaces, APIs, databases, tooling, and engineering concepts.
            </p>
          </div>

          <div className="filter-bar" role="group" aria-label="Filter skills by category">
            <button
              type="button"
              className={`filter-pill ${filter === "all" ? "is-active" : ""}`}
              onClick={() => setFilter("all")}
            >
              All <span>{totalSkills}</span>
            </button>
            {skillGroups.map((group) => (
              <button
                key={group.id}
                type="button"
                className={`filter-pill ${filter === group.id ? "is-active" : ""}`}
                onClick={() => setFilter(group.id)}
              >
                {group.label} <span>{group.items.length}</span>
              </button>
            ))}
          </div>
        </div>

        <div className="skills-grid">
          {visibleGroups.map((group) => {
            const Icon = ICON_MAP[group.icon] || Code2;
            const isWide = filter === "all" && group.id === "concepts";
            return (
              <SpotlightCard
                as="article"
                key={group.id}
                className={`skill-card ${isWide ? "is-wide" : ""}`}
              >
                <div className="skill-card-head">
                  <div className="skill-card-title-wrap">
                    <span className="skill-icon">
                      <Icon size={18} strokeWidth={1.8} />
                    </span>
                    <div>
                      <h3>{group.label}</h3>
                      <p>{group.description}</p>
                    </div>
                  </div>
                  <span className="skill-count">{group.items.length} skills</span>
                </div>
                <div className="chip-list">
                  {group.items.map((item) => (
                    <span className="skill-chip" key={item}>
                      {item}
                    </span>
                  ))}
                </div>
              </SpotlightCard>
            );
          })}
        </div>
      </div>
    </section>
  );
}
