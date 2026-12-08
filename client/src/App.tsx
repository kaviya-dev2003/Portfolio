import React, { useEffect, useState } from "react";
import { AnimatePresence, MotionConfig } from "framer-motion";
import { GlobalStyles } from "./styles/GlobalStyles";
import { ProjectCaseStudy, WorkspaceSection } from "./data/portfolioData";
import IntroSequence from "./components/workspace/IntroSequence";
import FallbackNav from "./components/workspace/FallbackNav";
import DeskScene from "./components/workspace/DeskScene";
import WorkspacePanels from "./components/workspace/WorkspacePanels";
import QuickNavModal from "./components/workspace/QuickNavModal";

function App() {
  const [showIntro, setShowIntro] = useState(true);
  const [activeSection, setActiveSection] = useState<WorkspaceSection>("desk");
  const [selectedProject, setSelectedProject] =
    useState<ProjectCaseStudy | null>(null);
  const [focusMode, setFocusMode] = useState(false);
  const [lampOn, setLampOn] = useState(false);
  const [quickNavOpen, setQuickNavOpen] = useState(false);

  const handleSelectSection = (section: WorkspaceSection) => {
    setSelectedProject(null);
    setActiveSection(section);
    if (section === "contact") {
      setLampOn(true);
    }
  };

  const handleBackToDesk = () => {
    if (selectedProject) {
      setSelectedProject(null);
      return;
    }
    setActiveSection("desk");
  };

  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      if ((e.ctrlKey || e.metaKey) && e.key.toLowerCase() === "k") {
        e.preventDefault();
        if (!showIntro) {
          setQuickNavOpen((prev) => !prev);
        }
        return;
      }

      if (e.key === "Escape") {
        if (quickNavOpen) {
          setQuickNavOpen(false);
          return;
        }
        if (selectedProject) {
          setSelectedProject(null);
          return;
        }
        if (activeSection !== "desk") {
          setActiveSection("desk");
        }
      }
    };

    window.addEventListener("keydown", handleKeyDown);
    return () => window.removeEventListener("keydown", handleKeyDown);
  }, [showIntro, quickNavOpen, selectedProject, activeSection]);

  return (
    <MotionConfig reducedMotion="user">
      <GlobalStyles />

      <AnimatePresence>
        {showIntro && <IntroSequence onEnter={() => setShowIntro(false)} />}
      </AnimatePresence>

      {!showIntro && (
        <>
          <FallbackNav
            activeSection={activeSection}
            focusMode={focusMode}
            onNavigate={handleSelectSection}
            onOpenQuickNav={() => setQuickNavOpen(true)}
            onToggleFocus={() => setFocusMode((prev) => !prev)}
          />

          <DeskScene
            activeSection={activeSection}
            focusMode={focusMode}
            lampOn={lampOn}
            onSelectSection={handleSelectSection}
            onSelectProject={(project) => setSelectedProject(project)}
            onToggleFocus={() => setFocusMode((prev) => !prev)}
            onToggleLamp={() => setLampOn((prev) => !prev)}
            onOpenQuickNav={() => setQuickNavOpen(true)}
          />

          <AnimatePresence>
            {(activeSection !== "desk" || selectedProject !== null) && (
              <WorkspacePanels
                activeSection={activeSection}
                selectedProject={selectedProject}
                onSelectSection={handleSelectSection}
                onSelectProject={setSelectedProject}
                onBackToDesk={handleBackToDesk}
              />
            )}
          </AnimatePresence>

          <QuickNavModal
            isOpen={quickNavOpen}
            onClose={() => setQuickNavOpen(false)}
            onSelectSection={handleSelectSection}
            onSelectProject={(project) => {
              setActiveSection("projects");
              setSelectedProject(project);
            }}
          />
        </>
      )}
    </MotionConfig>
  );
}

export default App;
