import { useEffect, useMemo, useState } from "react";
import { portfolioData } from "./data/portfolioData";
import { useTheme } from "./hooks/useTheme";
import { useClipboard } from "./hooks/useClipboard";
import { useScrollSpy } from "./hooks/useScrollSpy";
import { useReveal } from "./hooks/useReveal";
import { Header } from "./components/Header";
import { Hero } from "./components/Hero";
import { About } from "./components/About";
import { Skills } from "./components/Skills";
import { Experience } from "./components/Experience";
import { Projects } from "./components/Projects";
import { Education } from "./components/Education";
import { Contact } from "./components/Contact";
import { Footer } from "./components/Footer";
import { ProjectModal } from "./components/ProjectModal";
import { ResumeModal } from "./components/ResumeModal";
import { Toast } from "./components/Toast";

export default function App() {
  const { theme, toggleTheme } = useTheme();
  const { toastMessage, isVisible, showToast, copyText } = useClipboard();
  const [selectedProject, setSelectedProject] = useState(null);
  const [isResumeOpen, setIsResumeOpen] = useState(false);

  const sectionIds = useMemo(
    () => portfolioData.navLinks.map((link) => link.id),
    []
  );
  const { activeId, scrollProgress, isScrolled } = useScrollSpy(sectionIds);
  useReveal();

  useEffect(() => {
    const anyModalOpen = Boolean(selectedProject) || isResumeOpen;
    document.body.classList.toggle("modal-open", anyModalOpen);
    return () => document.body.classList.remove("modal-open");
  }, [selectedProject, isResumeOpen]);

  return (
    <>
      <a href="#main" className="skip-link">
        Skip to main content
      </a>
      <div
        className="scroll-progress"
        style={{ width: `${scrollProgress}%` }}
        aria-hidden="true"
      />
      <div className="ambient-grid" aria-hidden="true" />
      <div className="ambient-glow" aria-hidden="true" />

      <Header
        profile={portfolioData.profile}
        navLinks={portfolioData.navLinks}
        activeId={activeId}
        isScrolled={isScrolled}
        theme={theme}
        onToggleTheme={toggleTheme}
        onOpenResume={() => setIsResumeOpen(true)}
      />

      <main id="main">
        <Hero
          profile={portfolioData.profile}
          stackRows={portfolioData.heroStackRows}
          experience={portfolioData.experience}
          education={portfolioData.education}
          onCopy={copyText}
        />

        <About
          summary={portfolioData.profile.summary}
          pillars={portfolioData.pillars}
          highlights={portfolioData.highlights}
        />

        <Skills skillGroups={portfolioData.skillGroups} />

        <Experience experience={portfolioData.experience} />

        <Projects
          categories={portfolioData.projectCategories}
          projects={portfolioData.projects}
          onSelectProject={setSelectedProject}
        />

        <Education education={portfolioData.education} />

        <Contact
          profile={portfolioData.profile}
          onCopy={copyText}
          onToast={showToast}
        />
      </main>

      <Footer
        profile={portfolioData.profile}
        onOpenResume={() => setIsResumeOpen(true)}
      />

      <ProjectModal
        project={selectedProject}
        onClose={() => setSelectedProject(null)}
      />

      <ResumeModal
        isOpen={isResumeOpen}
        data={portfolioData}
        onClose={() => setIsResumeOpen(false)}
      />

      <Toast message={toastMessage} isVisible={isVisible} />
    </>
  );
}
