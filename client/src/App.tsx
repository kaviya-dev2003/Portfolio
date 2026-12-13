import React, { Suspense, lazy, useCallback, useEffect, useState } from "react";
import { AnimatePresence, MotionConfig } from "framer-motion";
import { GlobalStyles } from "./styles/GlobalStyles";
import {
  ProjectCaseStudy,
  projectsData,
  WorkspaceSection,
} from "./data/portfolioData";
import IntroSequence from "./components/workspace/IntroSequence";
import FallbackNav from "./components/workspace/FallbackNav";
import DeskScene from "./components/workspace/DeskScene";

const WorkspacePanels = lazy(
  () => import("./components/workspace/WorkspacePanels")
);
const QuickNavModal = lazy(
  () => import("./components/workspace/QuickNavModal")
);

const VALID_SECTIONS: WorkspaceSection[] = [
  "desk",
  "laptop",
  "monitor",
  "phone",
  "projects",
  "about",
  "skills",
  "experience",
  "resume",
  "contact",
  "learning",
  "form",
];

function parseLocation(pathname: string): {
  section: WorkspaceSection;
  project: ProjectCaseStudy | null;
} {
  const clean = pathname.replace(/\/+$/, "") || "/";
  if (clean === "/") {
    return { section: "desk", project: null };
  }

  if (clean.startsWith("/projects/")) {
    const projectId = clean.slice("/projects/".length);
    const matched = projectsData.find((p) => p.id === projectId) || null;
    return { section: "projects", project: matched };
  }

  const segment = clean.slice(1) as WorkspaceSection;
  if (VALID_SECTIONS.includes(segment)) {
    return { section: segment, project: null };
  }

  return { section: "desk", project: null };
}

function buildPath(
  section: WorkspaceSection,
  project: ProjectCaseStudy | null
): string {
  if (project) {
    return `/projects/${project.id}`;
  }
  return section === "desk" ? "/" : `/${section}`;
}

function App() {
  const initialRoute = parseLocation(window.location.pathname);
  const isDeepLink = initialRoute.section !== "desk" || initialRoute.project !== null;
  const introSeen =
    typeof window !== "undefined" &&
    window.sessionStorage.getItem("portfolio_intro_seen") === "1";

  const [showIntro, setShowIntro] = useState(!isDeepLink && !introSeen);
  const [activeSection, setActiveSection] = useState<WorkspaceSection>(
    initialRoute.section
  );
  const [selectedProject, setSelectedProject] =
    useState<ProjectCaseStudy | null>(initialRoute.project);
  const [focusMode, setFocusMode] = useState(false);
  const [lampOn, setLampOn] = useState(initialRoute.section === "contact");
  const [quickNavOpen, setQuickNavOpen] = useState(false);

  const navigateTo = useCallback(
    (section: WorkspaceSection, project: ProjectCaseStudy | null = null) => {
      const nextPath = buildPath(section, project);
      if (window.location.pathname !== nextPath) {
        window.history.pushState(
          { section, projectId: project?.id ?? null },
          "",
          nextPath
        );
      }
      setSelectedProject(project);
      setActiveSection(section);
      if (section === "contact") {
        setLampOn(true);
      }
    },
    []
  );

  const handleEnterWorkspace = useCallback(() => {
    try {
      window.sessionStorage.setItem("portfolio_intro_seen", "1");
    } catch {
      // Ignore storage errors in private browsing
    }
    setShowIntro(false);
  }, []);

  const handleSelectSection = useCallback(
    (section: WorkspaceSection) => {
      navigateTo(section, null);
    },
    [navigateTo]
  );

  const handleSelectProject = useCallback(
    (project: ProjectCaseStudy | null) => {
      if (project) {
        navigateTo("projects", project);
      } else {
        navigateTo("projects", null);
      }
    },
    [navigateTo]
  );

  const handleBackToDesk = useCallback(() => {
    if (selectedProject) {
      navigateTo("projects", null);
      return;
    }
    navigateTo("desk", null);
  }, [navigateTo, selectedProject]);

  useEffect(() => {
    const handlePopState = () => {
      const parsed = parseLocation(window.location.pathname);
      setActiveSection(parsed.section);
      setSelectedProject(parsed.project);
      if (parsed.section === "contact") {
        setLampOn(true);
      }
    };

    window.addEventListener("popstate", handlePopState);
    return () => window.removeEventListener("popstate", handlePopState);
  }, []);

  // Reset window scroll on route change unless preserving an anchor hash
  useEffect(() => {
    if (!window.location.hash) {
      window.scrollTo({ top: 0, behavior: "auto" });
    }
  }, [activeSection, selectedProject?.id]);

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
          navigateTo("projects", null);
          return;
        }
        if (activeSection !== "desk") {
          navigateTo("desk", null);
        }
      }
    };

    window.addEventListener("keydown", handleKeyDown);
    return () => window.removeEventListener("keydown", handleKeyDown);
  }, [showIntro, quickNavOpen, selectedProject, activeSection, navigateTo]);

  return (
    <MotionConfig reducedMotion="user">
      <GlobalStyles />

      <AnimatePresence>
        {showIntro && <IntroSequence onEnter={handleEnterWorkspace} />}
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
            onSelectProject={(project) => navigateTo("projects", project)}
            onToggleFocus={() => setFocusMode((prev) => !prev)}
            onToggleLamp={() => setLampOn((prev) => !prev)}
            onOpenQuickNav={() => setQuickNavOpen(true)}
          />

          <Suspense fallback={null}>
            <AnimatePresence>
              {(activeSection !== "desk" || selectedProject !== null) && (
                <WorkspacePanels
                  activeSection={activeSection}
                  selectedProject={selectedProject}
                  onSelectSection={handleSelectSection}
                  onSelectProject={handleSelectProject}
                  onBackToDesk={handleBackToDesk}
                />
              )}
            </AnimatePresence>

            {quickNavOpen && (
              <QuickNavModal
                isOpen={quickNavOpen}
                onClose={() => setQuickNavOpen(false)}
                onSelectSection={handleSelectSection}
                onSelectProject={(project) => navigateTo("projects", project)}
              />
            )}
          </Suspense>
        </>
      )}
    </MotionConfig>
  );
}

export default App;
