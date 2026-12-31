import { useEffect, useState } from "react";
import { FileText, Menu, Moon, Sun, X } from "lucide-react";

export function Header({
  profile,
  navLinks,
  activeId,
  isScrolled,
  theme,
  onToggleTheme,
  onOpenResume
}) {
  const [menuOpen, setMenuOpen] = useState(false);

  useEffect(() => {
    const onKeyDown = (e) => {
      if (e.key === "Escape" && menuOpen) {
        setMenuOpen(false);
      }
    };
    document.addEventListener("keydown", onKeyDown);
    return () => document.removeEventListener("keydown", onKeyDown);
  }, [menuOpen]);

  useEffect(() => {
    document.body.classList.toggle("menu-open", menuOpen);
    return () => document.body.classList.remove("menu-open");
  }, [menuOpen]);

  const handleMobileResume = () => {
    setMenuOpen(false);
    onOpenResume();
  };

  return (
    <>
      <header className={`site-header ${isScrolled ? "is-scrolled" : ""}`}>
        <div className="container header-inner">
          <a href="#top" className="brand" aria-label={`${profile.name} — back to top`}>
            <span className="brand-mark" aria-hidden="true">
              {profile.monogram}
              <span className="brand-dot" />
            </span>
            <span className="brand-text">{profile.name}</span>
          </a>

          <nav className="nav-desktop" aria-label="Primary navigation">
            {navLinks.map((link) => (
              <a
                key={link.id}
                href={`#${link.id}`}
                className={`nav-link ${activeId === link.id ? "is-active" : ""}`}
              >
                {link.label}
              </a>
            ))}
          </nav>

          <div className="header-actions">
            <button
              type="button"
              className="icon-btn"
              onClick={onToggleTheme}
              aria-label={theme === "dark" ? "Switch to light mode" : "Switch to dark mode"}
              title={theme === "dark" ? "Switch to light mode" : "Switch to dark mode"}
            >
              {theme === "dark" ? <Sun size={18} strokeWidth={1.8} /> : <Moon size={18} strokeWidth={1.8} />}
            </button>

            <button
              type="button"
              className="btn btn-sm btn-outline resume-trigger"
              onClick={onOpenResume}
            >
              <FileText size={16} strokeWidth={1.8} />
              <span>Resume</span>
            </button>

            <button
              type="button"
              className="icon-btn menu-toggle"
              aria-label={menuOpen ? "Close menu" : "Open menu"}
              aria-expanded={menuOpen}
              aria-controls="mobile-menu"
              onClick={() => setMenuOpen((prev) => !prev)}
            >
              {menuOpen ? <X size={18} strokeWidth={1.8} /> : <Menu size={18} strokeWidth={1.8} />}
            </button>
          </div>
        </div>
      </header>

      <div
        className={`mobile-menu ${menuOpen ? "is-open" : ""}`}
        id="mobile-menu"
        aria-hidden={!menuOpen}
      >
        <nav className="mobile-nav" aria-label="Mobile navigation">
          {navLinks.map((link) => (
            <a
              key={link.id}
              href={`#${link.id}`}
              className="mobile-nav-link"
              onClick={() => setMenuOpen(false)}
            >
              {link.label}
            </a>
          ))}
          <div className="mobile-menu-footer">
            <button
              type="button"
              className="btn btn-primary btn-block"
              onClick={handleMobileResume}
            >
              View / Print Resume
            </button>
            <a href={profile.emailHref} className="btn btn-outline btn-block">
              {profile.email}
            </a>
          </div>
        </nav>
      </div>
    </>
  );
}
