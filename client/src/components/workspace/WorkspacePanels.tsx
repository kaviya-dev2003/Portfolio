import React, { useState } from "react";
import styled from "styled-components";
import { motion } from "framer-motion";
import { theme } from "../../styles/theme";
import {
  developerProfile,
  experienceData,
  ProjectCaseStudy,
  projectsData,
  skillsData,
  WorkspaceSection,
} from "../../data/portfolioData";
import ContactTerminal from "./ContactTerminal";

interface WorkspacePanelsProps {
  activeSection: WorkspaceSection;
  selectedProject: ProjectCaseStudy | null;
  onSelectSection: (section: WorkspaceSection) => void;
  onSelectProject: (project: ProjectCaseStudy | null) => void;
  onBackToDesk: () => void;
}

const OverlayBackdrop = styled(motion.div)`
  position: fixed;
  inset: 0;
  z-index: 60;
  background: rgba(15, 17, 21, 0.78);
  backdrop-filter: blur(8px);
  display: flex;
  align-items: center;
  justify-content: center;
  padding: 4.5rem 1.5rem 2rem;

  @media (max-width: 640px) {
    padding: 4rem 0.75rem 1rem;
  }
`;

const PanelWindow = styled(motion.div)`
  width: 100%;
  max-width: 1080px;
  max-height: calc(100vh - 6rem);
  background: ${theme.colors.surface};
  border: 1px solid ${theme.colors.border};
  border-radius: ${theme.radii.lg};
  box-shadow: ${theme.shadows.panel};
  display: flex;
  flex-direction: column;
  overflow: hidden;
`;

const WindowBar = styled.div`
  display: flex;
  align-items: center;
  justify-content: space-between;
  gap: 1rem;
  padding: 0.85rem 1.25rem;
  background: ${theme.colors.surfaceSecondary};
  border-bottom: 1px solid ${theme.colors.border};
`;

const WindowTitle = styled.div`
  font-family: ${theme.fonts.mono};
  font-size: 0.82rem;
  color: ${theme.colors.accent};
  display: flex;
  align-items: center;
  gap: 0.5rem;
`;

const BackButton = styled.button`
  font-family: ${theme.fonts.mono};
  font-size: 0.78rem;
  color: ${theme.colors.text};
  background: rgba(255, 255, 255, 0.06);
  border: 1px solid ${theme.colors.border};
  padding: 0.4rem 0.8rem;
  border-radius: ${theme.radii.sm};

  &:hover {
    border-color: ${theme.colors.accent};
    color: ${theme.colors.accent};
  }
`;

const WindowBody = styled.div`
  padding: 1.75rem;
  overflow-y: auto;
  flex: 1;

  @media (max-width: 640px) {
    padding: 1.15rem;
  }
`;

const LaptopShell = styled.div`
  display: grid;
  grid-template-columns: 230px 1fr;
  gap: 1.5rem;
  min-height: 440px;

  @media (max-width: 768px) {
    grid-template-columns: 1fr;
  }
`;

const FileSidebar = styled.aside`
  background: ${theme.colors.bg};
  border: 1px solid ${theme.colors.border};
  border-radius: ${theme.radii.md};
  padding: 1rem;
  display: flex;
  flex-direction: column;
  gap: 0.35rem;
`;

const SidebarHeader = styled.div`
  font-family: ${theme.fonts.mono};
  font-size: 0.78rem;
  color: ${theme.colors.muted};
  padding: 0.25rem 0.5rem 0.65rem;
  border-bottom: 1px solid ${theme.colors.border};
  margin-bottom: 0.4rem;
`;

const FolderItem = styled.button<{ $active?: boolean }>`
  text-align: left;
  font-family: ${theme.fonts.mono};
  font-size: 0.84rem;
  padding: 0.55rem 0.75rem;
  border-radius: 6px;
  color: ${(p) => (p.$active ? theme.colors.bg : theme.colors.text)};
  background: ${(p) => (p.$active ? theme.colors.accent : "transparent")};
  font-weight: ${(p) => (p.$active ? 600 : 400)};

  &:hover {
    background: ${(p) =>
      p.$active ? theme.colors.accent : "rgba(255, 255, 255, 0.05)"};
  }
`;

const ContentPane = styled.div`
  display: flex;
  flex-direction: column;
  gap: 1.25rem;
`;

const SectionHeading = styled.h2`
  font-size: 1.55rem;
  color: ${theme.colors.text};
`;

const MutedText = styled.p`
  color: ${theme.colors.muted};
  font-size: 0.95rem;
  line-height: 1.7;
`;

const FolderGrid = styled.div`
  display: grid;
  grid-template-columns: repeat(auto-fill, minmax(220px, 1fr));
  gap: 1rem;
`;

const ProjectFolderCard = styled.button`
  text-align: left;
  background: ${theme.colors.surfaceSecondary};
  border: 1px solid ${theme.colors.border};
  border-radius: ${theme.radii.md};
  padding: 1rem;
  display: flex;
  flex-direction: column;
  gap: 0.45rem;

  &:hover {
    border-color: ${theme.colors.accent};
    transform: translateY(-2px);
  }
`;

const FolderCode = styled.span`
  font-family: ${theme.fonts.mono};
  font-size: 0.75rem;
  color: ${theme.colors.accent};
`;

const FolderTitle = styled.h3`
  font-size: 1.05rem;
  color: ${theme.colors.text};
`;

const DeviceTag = styled.span`
  font-family: ${theme.fonts.mono};
  font-size: 0.72rem;
  color: ${theme.colors.accentBlue};
  margin-top: auto;
  padding-top: 0.4rem;
`;

const CaseStudyImage = styled.img`
  width: 100%;
  max-height: 280px;
  object-fit: cover;
  border-radius: ${theme.radii.md};
  border: 1px solid ${theme.colors.border};
`;

const CaseBlock = styled.div`
  background: ${theme.colors.bg};
  border: 1px solid ${theme.colors.border};
  border-radius: ${theme.radii.md};
  padding: 1.1rem;

  h4 {
    font-family: ${theme.fonts.mono};
    font-size: 0.78rem;
    color: ${theme.colors.accent};
    text-transform: uppercase;
    margin-bottom: 0.5rem;
  }

  p,
  li {
    color: ${theme.colors.muted};
    font-size: 0.92rem;
    line-height: 1.65;
  }

  ul {
    padding-left: 1.1rem;
  }
`;

const TagRow = styled.div`
  display: flex;
  flex-wrap: wrap;
  gap: 0.45rem;
`;

const TechBadge = styled.span`
  font-family: ${theme.fonts.mono};
  font-size: 0.75rem;
  padding: 0.3rem 0.65rem;
  border-radius: 6px;
  background: rgba(110, 168, 254, 0.12);
  color: ${theme.colors.accentBlue};
  border: 1px solid rgba(110, 168, 254, 0.25);
`;

const PrimaryBtn = styled.a`
  font-family: ${theme.fonts.mono};
  font-size: 0.82rem;
  font-weight: 600;
  padding: 0.65rem 1.1rem;
  border-radius: ${theme.radii.sm};
  background: ${theme.colors.accent};
  color: ${theme.colors.bg};
  display: inline-flex;
  align-items: center;
  gap: 0.45rem;

  &:hover {
    filter: brightness(1.06);
  }
`;

const SecondaryBtn = styled.a`
  font-family: ${theme.fonts.mono};
  font-size: 0.82rem;
  font-weight: 600;
  padding: 0.65rem 1.1rem;
  border-radius: ${theme.radii.sm};
  background: ${theme.colors.surfaceSecondary};
  border: 1px solid ${theme.colors.border};
  color: ${theme.colors.text};
  display: inline-flex;
  align-items: center;
  gap: 0.45rem;

  &:hover {
    border-color: ${theme.colors.accent};
    color: ${theme.colors.accent};
  }
`;

const CodeBlock = styled.pre`
  background: ${theme.colors.bg};
  border: 1px solid ${theme.colors.border};
  border-radius: ${theme.radii.md};
  padding: 1.25rem;
  font-family: ${theme.fonts.mono};
  font-size: 0.84rem;
  line-height: 1.65;
  color: ${theme.colors.text};
  overflow-x: auto;
`;

const PhoneFrame = styled.div`
  max-width: 360px;
  margin: 0 auto;
  background: ${theme.colors.bg};
  border: 2px solid rgba(244, 244, 240, 0.18);
  border-radius: 28px;
  padding: 1rem;
  box-shadow: ${theme.shadows.panel};
`;

const PhoneTopBar = styled.div`
  display: flex;
  justify-content: space-between;
  font-family: ${theme.fonts.mono};
  font-size: 0.72rem;
  color: ${theme.colors.muted};
  margin-bottom: 0.85rem;
  padding-bottom: 0.5rem;
  border-bottom: 1px solid ${theme.colors.border};
`;

const PhoneNav = styled.div`
  display: flex;
  gap: 0.35rem;
  flex-wrap: wrap;
  margin-bottom: 1rem;
`;

const PhoneTab = styled.button<{ $active?: boolean }>`
  font-family: ${theme.fonts.mono};
  font-size: 0.72rem;
  padding: 0.35rem 0.55rem;
  border-radius: 6px;
  background: ${(p) =>
    p.$active ? theme.colors.accent : theme.colors.surfaceSecondary};
  color: ${(p) => (p.$active ? theme.colors.bg : theme.colors.muted)};
  font-weight: ${(p) => (p.$active ? 600 : 400)};
`;

const WorkspacePanels: React.FC<WorkspacePanelsProps> = ({
  activeSection,
  selectedProject,
  onSelectSection,
  onSelectProject,
  onBackToDesk,
}) => {
  const [phoneTab, setPhoneTab] = useState<
    "Home" | "Students" | "Dashboard" | "Reports" | "Settings"
  >("Home");

  if (activeSection === "desk" && !selectedProject) {
    return null;
  }

  const isLaptopView =
    activeSection === "laptop" ||
    activeSection === "about" ||
    activeSection === "skills" ||
    activeSection === "projects" ||
    activeSection === "experience";

  const laptopTab: WorkspaceSection =
    activeSection === "laptop" ? "projects" : activeSection;

  const windowTitleMap: Record<WorkspaceSection, string> = {
    desk: "~/workspace",
    laptop: "~/portfolio/projects",
    about: "~/portfolio/about",
    skills: "~/portfolio/skills",
    projects: "~/portfolio/projects",
    experience: "~/portfolio/experience",
    monitor: "IDE — developer.config.ts",
    phone: "Mobile Preview — Responsive UI",
    resume: `File Viewer — ${developerProfile.resumeFileName}`,
    contact: "Desk Lamp — Contact Terminal",
    learning: "Sticky Notes — Currently Learning",
  };

  const renderCaseStudy = (project: ProjectCaseStudy) => (
    <ContentPane>
      <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", flexWrap: "wrap", gap: "0.75rem" }}>
        <div>
          <FolderCode>{project.folderName} · {project.previewDevice.toUpperCase()} PREVIEW</FolderCode>
          <SectionHeading>{project.title}</SectionHeading>
          <MutedText>{project.subtitle}</MutedText>
        </div>
        <BackButton onClick={() => onSelectProject(null)}>
          ← All Projects
        </BackButton>
      </div>

      <CaseStudyImage src={project.image} alt={project.title} loading="lazy" />

      <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fit, minmax(250px, 1fr))", gap: "1rem" }}>
        <CaseBlock>
          <h4>Problem</h4>
          <p>{project.problem}</p>
        </CaseBlock>
        <CaseBlock>
          <h4>Solution</h4>
          <p>{project.solution}</p>
        </CaseBlock>
      </div>

      <CaseBlock>
        <h4>Features</h4>
        <ul>
          {project.features.map((feat) => (
            <li key={feat}>{feat}</li>
          ))}
        </ul>
      </CaseBlock>

      <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fit, minmax(250px, 1fr))", gap: "1rem" }}>
        <CaseBlock>
          <h4>Technology</h4>
          <TagRow>
            {project.technology.map((tech) => (
              <TechBadge key={tech}>{tech}</TechBadge>
            ))}
          </TagRow>
        </CaseBlock>
        <CaseBlock>
          <h4>Result</h4>
          <p>{project.result}</p>
        </CaseBlock>
      </div>

      <div style={{ display: "flex", gap: "0.75rem", flexWrap: "wrap" }}>
        {project.liveDemo && (
          <PrimaryBtn href={project.liveDemo} target="_blank" rel="noopener noreferrer">
            [ LIVE DEMO ]
          </PrimaryBtn>
        )}
        <SecondaryBtn href={project.github} target="_blank" rel="noopener noreferrer">
          [ SOURCE CODE ]
        </SecondaryBtn>
      </div>
    </ContentPane>
  );

  const renderLaptopContent = () => {
    if (selectedProject) {
      return renderCaseStudy(selectedProject);
    }

    switch (laptopTab) {
      case "about":
        return (
          <ContentPane>
            <SectionHeading>About {developerProfile.name}</SectionHeading>
            {developerProfile.aboutBio.map((p, idx) => (
              <MutedText key={idx}>{p}</MutedText>
            ))}
            <CaseBlock>
              <h4>Development Philosophy</h4>
              <ul>
                {developerProfile.philosophy.map((item) => (
                  <li key={item}>{item}</li>
                ))}
              </ul>
            </CaseBlock>
          </ContentPane>
        );
      case "skills":
        return (
          <ContentPane>
            <SectionHeading>Technical Stack</SectionHeading>
            <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fit, minmax(220px, 1fr))", gap: "1rem" }}>
              {Object.entries(skillsData).map(([category, items]) => (
                <CaseBlock key={category}>
                  <h4>{category}</h4>
                  <TagRow>
                    {items.map((skill) => (
                      <TechBadge key={skill}>{skill}</TechBadge>
                    ))}
                  </TagRow>
                </CaseBlock>
              ))}
            </div>
          </ContentPane>
        );
      case "experience":
        return (
          <ContentPane>
            <SectionHeading>Experience</SectionHeading>
            {experienceData.map((exp) => (
              <CaseBlock key={exp.company}>
                <h4>{exp.period}</h4>
                <h3 style={{ fontSize: "1.1rem", marginBottom: "0.25rem" }}>{exp.role}</h3>
                <p style={{ color: theme.colors.accentBlue, marginBottom: "0.5rem" }}>{exp.company}</p>
                <p>{exp.summary}</p>
              </CaseBlock>
            ))}
          </ContentPane>
        );
      case "projects":
      default:
        return (
          <ContentPane>
            <SectionHeading>Projects</SectionHeading>
            <MutedText>
              Select a project folder to inspect the problem, architecture, features, and outcome.
            </MutedText>
            <FolderGrid>
              {projectsData.map((project) => (
                <ProjectFolderCard
                  key={project.id}
                  onClick={() => onSelectProject(project)}
                >
                  <FolderCode>📁 {project.folderName}</FolderCode>
                  <FolderTitle>{project.title}</FolderTitle>
                  <MutedText style={{ fontSize: "0.84rem" }}>{project.subtitle}</MutedText>
                  <DeviceTag>Preview: {project.previewDevice}</DeviceTag>
                </ProjectFolderCard>
              ))}
            </FolderGrid>
          </ContentPane>
        );
    }
  };

  return (
    <OverlayBackdrop
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0 }}
      onClick={(e) => {
        if (e.target === e.currentTarget) {
          onBackToDesk();
        }
      }}
      role="dialog"
      aria-modal="true"
      aria-label={windowTitleMap[activeSection]}
    >
      <PanelWindow
        initial={{ scale: 0.96, opacity: 0, y: 14 }}
        animate={{ scale: 1, opacity: 1, y: 0 }}
        exit={{ scale: 0.96, opacity: 0, y: 14 }}
        transition={{ duration: 0.25 }}
      >
        <WindowBar>
          <WindowTitle>
            <span>●</span>
            <span>{selectedProject ? `~/portfolio/projects/${selectedProject.id}` : windowTitleMap[activeSection]}</span>
          </WindowTitle>
          <BackButton onClick={onBackToDesk}>
            ← Back to Desk (ESC)
          </BackButton>
        </WindowBar>

        <WindowBody>
          {isLaptopView && (
            <LaptopShell>
              <FileSidebar aria-label="Portfolio file explorer">
                <SidebarHeader>~/portfolio</SidebarHeader>
                <FolderItem
                  $active={!selectedProject && laptopTab === "about"}
                  onClick={() => {
                    onSelectProject(null);
                    onSelectSection("about");
                  }}
                >
                  📁 about
                </FolderItem>
                <FolderItem
                  $active={!selectedProject && laptopTab === "skills"}
                  onClick={() => {
                    onSelectProject(null);
                    onSelectSection("skills");
                  }}
                >
                  📁 skills
                </FolderItem>
                <FolderItem
                  $active={Boolean(selectedProject) || laptopTab === "projects"}
                  onClick={() => {
                    onSelectProject(null);
                    onSelectSection("projects");
                  }}
                >
                  📁 projects
                </FolderItem>
                <FolderItem
                  $active={!selectedProject && laptopTab === "experience"}
                  onClick={() => {
                    onSelectProject(null);
                    onSelectSection("experience");
                  }}
                >
                  📁 experience
                </FolderItem>
                <FolderItem
                  onClick={() => {
                    onSelectProject(null);
                    onSelectSection("resume");
                  }}
                >
                  📄 resume
                </FolderItem>
                <FolderItem
                  onClick={() => {
                    onSelectProject(null);
                    onSelectSection("contact");
                  }}
                >
                  📄 contact
                </FolderItem>
              </FileSidebar>

              {renderLaptopContent()}
            </LaptopShell>
          )}

          {activeSection === "monitor" && (
            <ContentPane>
              <SectionHeading>Coding Identity &amp; Stack</SectionHeading>
              <CodeBlock>{`const developer = {
  name: "${developerProfile.name}",
  frontend: ["React", "JavaScript", "TypeScript", "Bootstrap"],
  backend: ["Node.js", "Express", "Laravel", "Java", "Spring Boot"],
  database: ["MongoDB", "MySQL", "PostgreSQL"],
  mindset: "Build. Learn. Improve."
};

// Terminal Status
✓ Server running
✓ Database connected
✓ API ready`}</CodeBlock>
              <SectionHeading style={{ fontSize: "1.2rem" }}>Dashboard &amp; Backend Projects</SectionHeading>
              <FolderGrid>
                {projectsData
                  .filter((p) => p.previewDevice === "monitor")
                  .map((p) => (
                    <ProjectFolderCard
                      key={p.id}
                      onClick={() => {
                        onSelectSection("projects");
                        onSelectProject(p);
                      }}
                    >
                      <FolderCode>🖥️ {p.folderName}</FolderCode>
                      <FolderTitle>{p.title}</FolderTitle>
                      <MutedText style={{ fontSize: "0.84rem" }}>{p.subtitle}</MutedText>
                    </ProjectFolderCard>
                  ))}
              </FolderGrid>
            </ContentPane>
          )}

          {activeSection === "phone" && (
            <PhoneFrame>
              <PhoneTopBar>
                <span>9:41</span>
                <span>5G · 100%</span>
              </PhoneTopBar>
              <PhoneNav>
                {(["Home", "Students", "Dashboard", "Reports", "Settings"] as const).map((tab) => (
                  <PhoneTab
                    key={tab}
                    $active={phoneTab === tab}
                    onClick={() => setPhoneTab(tab)}
                  >
                    {tab}
                  </PhoneTab>
                ))}
              </PhoneNav>
              <CaseBlock>
                <h4>{phoneTab} View</h4>
                <p style={{ marginBottom: "0.85rem" }}>
                  Interactive mobile interface preview demonstrating responsive layout and touch-first navigation.
                </p>
                {projectsData
                  .filter((p) => p.previewDevice === "phone")
                  .map((p) => (
                    <div
                      key={p.id}
                      style={{
                        padding: "0.65rem",
                        background: theme.colors.surface,
                        borderRadius: "8px",
                        marginBottom: "0.55rem",
                        border: `1px solid ${theme.colors.border}`,
                      }}
                    >
                      <div style={{ fontWeight: 600, fontSize: "0.9rem" }}>{p.title}</div>
                      <div style={{ fontSize: "0.78rem", color: theme.colors.muted, marginBottom: "0.45rem" }}>
                        {p.subtitle}
                      </div>
                      <button
                        onClick={() => {
                          onSelectSection("projects");
                          onSelectProject(p);
                        }}
                        style={{
                          fontFamily: theme.fonts.mono,
                          fontSize: "0.74rem",
                          color: theme.colors.accent,
                        }}
                      >
                        Inspect Case Study →
                      </button>
                    </div>
                  ))}
              </CaseBlock>
            </PhoneFrame>
          )}

          {activeSection === "resume" && (
            <ContentPane>
              <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", flexWrap: "wrap", gap: "1rem" }}>
                <div>
                  <FolderCode>FILE FOLDER</FolderCode>
                  <SectionHeading>{developerProfile.resumeFileName}</SectionHeading>
                </div>
                <PrimaryBtn
                  href={`${process.env.PUBLIC_URL}/resume.pdf`}
                  download={developerProfile.resumeFileName}
                >
                  DOWNLOAD RESUME
                </PrimaryBtn>
              </div>
              <iframe
                src={`${process.env.PUBLIC_URL}/resume.pdf#toolbar=0&navpanes=0`}
                title="Kaviya Venkatesh Resume"
                style={{
                  width: "100%",
                  height: "65vh",
                  borderRadius: theme.radii.md,
                  border: `1px solid ${theme.colors.border}`,
                  background: "#fff",
                }}
              />
            </ContentPane>
          )}

          {activeSection === "learning" && (
            <ContentPane>
              <SectionHeading>Currently Learning &amp; Exploring</SectionHeading>
              <CaseBlock>
                <h4>Note 01 — Active Focus</h4>
                <ul>
                  {developerProfile.currentlyLearning.map((item) => (
                    <li key={item}>{item}</li>
                  ))}
                </ul>
              </CaseBlock>
              <CaseBlock>
                <h4>Note 02 — Engineering Mindset</h4>
                <ul>
                  {developerProfile.philosophy.map((item) => (
                    <li key={item}>{item}</li>
                  ))}
                </ul>
              </CaseBlock>
            </ContentPane>
          )}

          {activeSection === "contact" && <ContactTerminal />}
        </WindowBody>
      </PanelWindow>
    </OverlayBackdrop>
  );
};

export default WorkspacePanels;
