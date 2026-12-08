import React, { useEffect, useState } from "react";
import styled from "styled-components";
import { theme } from "../../styles/theme";
import {
  ProjectCaseStudy,
  projectsData,
  WorkspaceSection,
} from "../../data/portfolioData";

interface QuickNavModalProps {
  isOpen: boolean;
  onClose: () => void;
  onSelectSection: (section: WorkspaceSection) => void;
  onSelectProject: (project: ProjectCaseStudy) => void;
}

const Backdrop = styled.div`
  position: fixed;
  inset: 0;
  z-index: 120;
  background: rgba(15, 17, 21, 0.72);
  backdrop-filter: blur(6px);
  display: flex;
  align-items: flex-start;
  justify-content: center;
  padding-top: 12vh;
  padding-inline: 1rem;
`;

const Palette = styled.div`
  width: 100%;
  max-width: 520px;
  background: ${theme.colors.surface};
  border: 1px solid ${theme.colors.border};
  border-radius: ${theme.radii.lg};
  box-shadow: ${theme.shadows.panel};
  overflow: hidden;
`;

const SearchInput = styled.input`
  width: 100%;
  background: ${theme.colors.surfaceSecondary};
  border: none;
  border-bottom: 1px solid ${theme.colors.border};
  padding: 1rem 1.15rem;
  color: ${theme.colors.text};
  font-family: ${theme.fonts.mono};
  font-size: 0.9rem;

  &:focus {
    outline: none;
  }
`;

const ResultsList = styled.div`
  max-height: 320px;
  overflow-y: auto;
  padding: 0.5rem;
  display: flex;
  flex-direction: column;
  gap: 0.25rem;
`;

const ResultItem = styled.button`
  text-align: left;
  padding: 0.65rem 0.85rem;
  border-radius: 6px;
  display: flex;
  justify-content: space-between;
  align-items: center;
  font-size: 0.88rem;
  color: ${theme.colors.text};

  span:last-child {
    font-family: ${theme.fonts.mono};
    font-size: 0.72rem;
    color: ${theme.colors.muted};
  }

  &:hover {
    background: rgba(101, 246, 193, 0.1);
    color: ${theme.colors.accent};
  }
`;

const QuickNavModal: React.FC<QuickNavModalProps> = ({
  isOpen,
  onClose,
  onSelectSection,
  onSelectProject,
}) => {
  const [query, setQuery] = useState("");

  useEffect(() => {
    if (!isOpen) setQuery("");
  }, [isOpen]);

  if (!isOpen) return null;

  const sections: { label: string; hint: string; section: WorkspaceSection }[] = [
    { label: "Workspace Overview", hint: "Desk", section: "desk" },
    { label: "Laptop — Portfolio Explorer", hint: "~/portfolio", section: "laptop" },
    { label: "Monitor — Skills & Coding Identity", hint: "IDE", section: "monitor" },
    { label: "Phone — Mobile Projects", hint: "Mobile UI", section: "phone" },
    { label: "Sticky Notes — Currently Learning", hint: "Notes", section: "learning" },
    { label: "File Folder — KAVIYA_RESUME.pdf", hint: "Resume", section: "resume" },
    { label: "Desk Lamp — Contact Form", hint: "Contact", section: "contact" },
  ];

  const q = query.toLowerCase().trim();
  const filteredSections = sections.filter(
    (s) => s.label.toLowerCase().includes(q) || s.hint.toLowerCase().includes(q)
  );
  const filteredProjects = projectsData.filter(
    (p) =>
      p.title.toLowerCase().includes(q) ||
      p.technology.some((t) => t.toLowerCase().includes(q))
  );

  return (
    <Backdrop
      onClick={(e) => {
        if (e.target === e.currentTarget) onClose();
      }}
      role="dialog"
      aria-modal="true"
      aria-label="Quick navigation"
    >
      <Palette>
        <SearchInput
          autoFocus
          placeholder="Jump to workspace object, section, or project..."
          value={query}
          onChange={(e) => setQuery(e.target.value)}
        />
        <ResultsList>
          {filteredSections.map((item) => (
            <ResultItem
              key={item.section}
              onClick={() => {
                onSelectSection(item.section);
                onClose();
              }}
            >
              <span>{item.label}</span>
              <span>{item.hint}</span>
            </ResultItem>
          ))}
          {filteredProjects.map((project) => (
            <ResultItem
              key={project.id}
              onClick={() => {
                onSelectSection("projects");
                onSelectProject(project);
                onClose();
              }}
            >
              <span>📁 {project.title}</span>
              <span>{project.folderName}</span>
            </ResultItem>
          ))}
        </ResultsList>
      </Palette>
    </Backdrop>
  );
};

export default QuickNavModal;
