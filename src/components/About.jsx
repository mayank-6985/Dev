import { SpotlightCard } from "./SpotlightCard";

export function About({ summary, pillars, highlights }) {
  return (
    <section className="section" id="about" aria-labelledby="about-heading">
      <div className="container">
        <div className="section-head reveal">
          <span className="section-index">01</span>
          <h2 id="about-heading" className="section-title">
            About
          </h2>
          <p className="section-subtitle">
            Engineering discipline paired with practical project delivery.
          </p>
        </div>

        <div className="about-layout">
          <div className="about-prose reveal">
            <p className="lead-copy">{summary}</p>
            <div className="about-pillars">
              {pillars.map((pillar) => (
                <div className="pillar" key={pillar.label}>
                  <span className="pillar-label">{pillar.label}</span>
                  <p>{pillar.text}</p>
                </div>
              ))}
            </div>
          </div>

          <div className="highlights-grid">
            {highlights.map((item) => (
              <SpotlightCard className="highlight-card reveal" key={item.label}>
                <span className="highlight-metric">{item.metric}</span>
                <span className="highlight-label">{item.label}</span>
                <p className="highlight-detail">{item.detail}</p>
              </SpotlightCard>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
