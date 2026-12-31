import { ArrowRight, Copy, Mail, Phone } from "lucide-react";
import { HeroConsole } from "./HeroConsole";

export function Hero({ profile, stackRows, experience, education, onCopy }) {
  return (
    <section className="hero" id="top">
      <div className="container hero-grid">
        <div className="hero-copy">
          <div className="status-pill reveal">
            <span className="status-dot" aria-hidden="true" />
            <span>
              {profile.title} · {profile.location}
            </span>
          </div>

          <h1 className="hero-title reveal">
            <span className="hero-name">{profile.name}</span>
            <span className="hero-headline">{profile.headline}</span>
          </h1>

          <p className="hero-summary reveal">{profile.heroSummary}</p>

          <div className="hero-cta-row reveal">
            <a href="#projects" className="btn btn-primary">
              <span>Explore Projects</span>
              <ArrowRight size={16} strokeWidth={2} />
            </a>
            <a href="#contact" className="btn btn-outline">
              Get in Touch
            </a>
          </div>

          <div className="hero-meta-links reveal">
            <button
              type="button"
              className="meta-chip"
              title="Click to copy email"
              onClick={() => onCopy(profile.email, "Email address")}
            >
              <Mail size={14} strokeWidth={1.8} />
              <span>{profile.email}</span>
              <Copy size={12} strokeWidth={1.8} className="copy-glyph" />
            </button>

            <button
              type="button"
              className="meta-chip"
              title="Click to copy phone number"
              onClick={() => onCopy(profile.phone, "Phone number")}
            >
              <Phone size={14} strokeWidth={1.8} />
              <span>{profile.phone}</span>
              <Copy size={12} strokeWidth={1.8} className="copy-glyph" />
            </button>
          </div>
        </div>

        <HeroConsole
          profile={profile}
          stackRows={stackRows}
          experience={experience}
          education={education}
        />
      </div>
    </section>
  );
}
