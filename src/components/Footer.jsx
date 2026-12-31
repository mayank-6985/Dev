export function Footer({ profile, onOpenResume }) {
  const year = new Date().getFullYear();

  return (
    <footer className="site-footer">
      <div className="container footer-inner">
        <div className="footer-brand">
          <span className="brand-mark brand-mark-sm" aria-hidden="true">
            {profile.monogram}
            <span className="brand-dot" />
          </span>
          <span>
            <strong>{profile.name}</strong> · {profile.title} · {profile.location}
          </span>
        </div>

        <div className="footer-links">
          <a href={profile.emailHref}>{profile.email}</a>
          <span className="sep" aria-hidden="true">
            /
          </span>
          <button type="button" className="footer-btn" onClick={onOpenResume}>
            Resume
          </button>
        </div>

        <p className="footer-copy">
          © {year} {profile.name}. All rights reserved.
        </p>
      </div>
    </footer>
  );
}
