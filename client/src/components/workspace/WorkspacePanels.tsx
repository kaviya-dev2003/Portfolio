import React, { useLayoutEffect, useRef, useState } from "react";
import styled from "styled-components";
import { AnimatePresence, motion } from "framer-motion";
import {
  FaBootstrap,
  FaCode,
  FaDatabase,
  FaDesktop,
  FaGitAlt,
  FaGithub,
  FaHtml5,
  FaJava,
  FaLaptopCode,
  FaLaravel,
  FaLayerGroup,
  FaMobileAlt,
  FaNodeJs,
  FaReact,
  FaWordpress,
} from "react-icons/fa";
import {
  SiExpress,
  SiHibernate,
  SiJavascript,
  SiMongodb,
  SiMysql,
  SiPostgresql,
  SiPostman,
  SiSpringboot,
  SiTypescript,
} from "react-icons/si";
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
import FormSubmissions from "./FormSubmissions";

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
  background: rgba(9, 11, 15, 0.86);
  backdrop-filter: blur(5px);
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
  max-width: 1120px;
  max-height: calc(100vh - 6rem);
  background: linear-gradient(165deg, rgba(22, 27, 36, 0.96) 0%, rgba(14, 17, 23, 0.98) 100%);
  border: 1px solid ${theme.colors.border};
  border-radius: 16px;
  box-shadow: 0 28px 80px rgba(0, 0, 0, 0.72), inset 0 1px 0 rgba(255, 255, 255, 0.06);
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
  background: rgba(28, 33, 44, 0.85);
  border-bottom: 1px solid ${theme.colors.border};

  @media (max-width: 768px) {
    display: none;
  }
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
  background: rgba(255, 255, 255, 0.05);
  border: 1px solid ${theme.colors.border};
  padding: 0.4rem 0.85rem;
  border-radius: ${theme.radii.sm};

  &:hover {
    border-color: ${theme.colors.accent};
    color: ${theme.colors.accent};
    background: rgba(101, 246, 193, 0.08);
  }
`;

const WindowBody = styled.div`
  padding: 1.75rem;
  overflow-y: auto;
  flex: 1;
  overscroll-behavior: contain;
  -webkit-overflow-scrolling: touch;

  @media (max-width: 768px) {
    scrollbar-width: none;
    -ms-overflow-style: none;
    &::-webkit-scrollbar {
      display: none;
    }
  }

  @media (max-width: 640px) {
    padding: 1.15rem;
  }
`;

const LaptopShell = styled.div`
  display: grid;
  grid-template-columns: 225px 1fr;
  gap: 1.5rem;
  min-height: 450px;

  @media (max-width: 768px) {
    grid-template-columns: 1fr;
  }
`;

const FileSidebar = styled.aside<{ $mobileOpen: boolean }>`
  background: rgba(11, 13, 17, 0.75);
  border: 1px solid ${theme.colors.border};
  border-radius: ${theme.radii.md};
  padding: 1rem;
  display: flex;
  flex-direction: column;
  gap: 0.35rem;
  height: fit-content;

  @media (max-width: 768px) {
    display: none;
  }
`;

const SidebarHeader = styled.div`
  font-family: ${theme.fonts.mono};
  font-size: 0.78rem;
  color: ${theme.colors.muted};
  padding: 0.25rem 0.5rem 0.65rem;
  border-bottom: 1px solid ${theme.colors.border};
  margin-bottom: 0.4rem;
  display: flex;
  align-items: center;
  justify-content: space-between;

  @media (max-width: 768px) {
    padding: 0.15rem 0.2rem;
    border-bottom: none;
    margin-bottom: 0;
  }
`;

const MobileSidebarToggle = styled.button`
  display: none;
  font-family: ${theme.fonts.mono};
  font-size: 0.74rem;
  color: ${theme.colors.accent};
  padding: 0.2rem 0.45rem;
  border-radius: 5px;
  background: rgba(101, 246, 193, 0.1);

  @media (max-width: 768px) {
    display: inline-flex;
    align-items: center;
    gap: 0.35rem;
  }
`;

const SidebarItemsWrap = styled.div<{ $mobileOpen: boolean }>`
  display: flex;
  flex-direction: column;
  gap: 0.35rem;

  @media (max-width: 768px) {
    display: ${(p) => (p.$mobileOpen ? "flex" : "none")};
    padding-top: 0.5rem;
    margin-top: 0.4rem;
    border-top: 1px solid ${theme.colors.border};
  }
`;

const FolderItem = styled.button<{ $active?: boolean }>`
  text-align: left;
  font-family: ${theme.fonts.mono};
  font-size: 0.83rem;
  padding: 0.55rem 0.75rem;
  border-radius: 7px;
  color: ${(p) => (p.$active ? theme.colors.bg : theme.colors.text)};
  background: ${(p) => (p.$active ? theme.colors.accent : "transparent")};
  font-weight: ${(p) => (p.$active ? 600 : 400)};
  display: flex;
  align-items: center;
  gap: 0.5rem;

  &:hover {
    background: ${(p) =>
    p.$active ? theme.colors.accent : "rgba(255, 255, 255, 0.05)"};
  }
`;

const ContentPane = styled(motion.div)`
  display: flex;
  flex-direction: column;
  gap: 1.25rem;
`;

const Eyebrow = styled.span`
  font-family: ${theme.fonts.mono};
  font-size: 0.74rem;
  letter-spacing: 0.08em;
  text-transform: uppercase;
  color: ${theme.colors.accent};
`;

const SectionHeading = styled.h2`
  font-size: 1.6rem;
  color: ${theme.colors.text};
`;

const MutedText = styled.p`
  color: ${theme.colors.muted};
  font-size: 0.95rem;
  line-height: 1.7;
`;

const ProjectGrid = styled.div`
  display: grid;
  grid-template-columns: repeat(auto-fill, minmax(min(260px, 100%), 1fr));
  gap: 1.15rem;
`;

const ProjectCardImgWrap = styled.div`
  width: 100%;
  aspect-ratio: 16 / 9;
  overflow: hidden;
  border-radius: 8px;
  border: 1px solid rgba(255, 255, 255, 0.08);
  background: #090b0f;
  margin-bottom: 0.25rem;
  display: flex;
  align-items: center;
  justify-content: center;

  img {
    width: 100%;
    height: 100%;
    object-fit: contain;
    transition: transform 0.35s cubic-bezier(0.22, 1, 0.36, 1);
  }
`;

const ProjectFolderCard = styled.button`
  text-align: left;
  background: linear-gradient(160deg, rgba(28, 33, 44, 0.9) 0%, rgba(19, 23, 31, 0.95) 100%);
  border: 1px solid ${theme.colors.border};
  border-radius: ${theme.radii.md};
  padding: 0.9rem;
  display: flex;
  flex-direction: column;
  gap: 0.45rem;
  transition: border-color 0.25s ease, transform 0.25s ease, box-shadow 0.25s ease;

  &:hover {
    border-color: ${theme.colors.accent};
    transform: translateY(-3px);
    box-shadow: 0 14px 30px rgba(0, 0, 0, 0.45);
  }

  &:hover ${ProjectCardImgWrap} img {
    transform: scale(1.04);
  }
`;

const FolderCode = styled.span`
  font-family: ${theme.fonts.mono};
  font-size: 0.72rem;
  color: ${theme.colors.accent};
`;

const FolderTitle = styled.h3`
  font-size: 1.05rem;
  color: ${theme.colors.text};
`;

const DeviceTag = styled.span`
  font-family: ${theme.fonts.mono};
  font-size: 0.7rem;
  color: ${theme.colors.accentBlue};
  margin-top: auto;
  padding-top: 0.4rem;
`;

const CaseStudyImageWrap = styled.div`
  width: 100%;
  aspect-ratio: 16 / 9;
  max-height: 360px;
  border-radius: ${theme.radii.md};
  border: 1px solid ${theme.colors.border};
  background: #090b0f;
  overflow: hidden;
  box-shadow: 0 16px 36px rgba(0, 0, 0, 0.45);
  display: flex;
  align-items: center;
  justify-content: center;
`;

const CaseStudyImage = styled.img<{ $loaded: boolean }>`
  width: 100%;
  height: 100%;
  object-fit: contain;
  opacity: ${(p) => (p.$loaded ? 1 : 0)};
  transition: opacity 0.35s ease;
`;

const CaseBlock = styled.div`
  background: rgba(11, 13, 17, 0.72);
  border: 1px solid ${theme.colors.border};
  border-radius: ${theme.radii.md};
  padding: 1.15rem;

  h4 {
    font-family: ${theme.fonts.mono};
    font-size: 0.76rem;
    color: ${theme.colors.accent};
    text-transform: uppercase;
    letter-spacing: 0.06em;
    margin-bottom: 0.55rem;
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
  gap: 0.5rem;
`;

const TechBadge = styled.span`
  font-family: ${theme.fonts.mono};
  font-size: 0.75rem;
  padding: 0.35rem 0.68rem;
  border-radius: 7px;
  background: rgba(110, 168, 254, 0.1);
  color: ${theme.colors.text};
  border: 1px solid rgba(110, 168, 254, 0.24);
  display: inline-flex;
  align-items: center;
  gap: 0.42rem;

  svg {
    color: ${theme.colors.accent};
    font-size: 0.88rem;
  }
`;

const Timeline = styled.div`
  position: relative;
  display: flex;
  flex-direction: column;
  gap: 1.15rem;
  padding-left: 1.5rem;

  &::before {
    content: "";
    position: absolute;
    left: 5px;
    top: 8px;
    bottom: 8px;
    width: 2px;
    background: linear-gradient(180deg, ${theme.colors.accent}, ${theme.colors.accentBlue}, transparent);
  }
`;

const TimelineItem = styled.div`
  position: relative;
  background: rgba(11, 13, 17, 0.72);
  border: 1px solid ${theme.colors.border};
  border-radius: ${theme.radii.md};
  padding: 1.15rem 1.25rem;

  &::before {
    content: "";
    position: absolute;
    left: -1.5rem;
    top: 1.35rem;
    width: 12px;
    height: 12px;
    border-radius: 50%;
    background: ${theme.colors.accent};
    border: 2px solid ${theme.colors.bg};
    box-shadow: 0 0 12px rgba(101, 246, 193, 0.55);
  }
`;

const PrimaryBtn = styled.a`
  font-family: ${theme.fonts.mono};
  font-size: 0.82rem;
  font-weight: 600;
  padding: 0.65rem 1.15rem;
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
  padding: 0.65rem 1.15rem;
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

const ResumeHeader = styled.div`
  display: flex;
  justify-content: space-between;
  align-items: center;
  flex-wrap: wrap;
  gap: 1rem;

  @media (max-width: 640px) {
    flex-direction: column;
    align-items: stretch;
    gap: 0.75rem;

    h2 {
      font-size: 1.25rem;
    }
  }
`;

const ResumeActions = styled.div`
  display: flex;
  gap: 0.65rem;
  flex-wrap: wrap;

  @media (max-width: 640px) {
    display: grid;
    grid-template-columns: 1fr 1fr;
    gap: 0.55rem;

    a {
      justify-content: center;
      font-size: 0.74rem;
      padding: 0.6rem 0.65rem;
      white-space: nowrap;
    }
  }
`;

const ResumeFrameWrap = styled.div`
  width: 100%;
  border-radius: ${theme.radii.md};
  border: 1px solid ${theme.colors.border};
  background: #141820;
  overflow: hidden;

  @media (max-width: 640px) {
    display: none;
  }
`;

const ResumeFrame = styled.iframe`
  width: 100%;
  height: 65vh;
  border: none;
  display: block;
`;

const MobileResumeImgWrap = styled.a`
  display: none;
  width: 100%;
  margin: 0.25rem auto 0;
  border-radius: ${theme.radii.md};
  overflow: hidden;
  box-shadow: 0 14px 30px rgba(0, 0, 0, 0.45);

  img {
    width: 100%;
    height: auto;
    display: block;
  }

  @media (max-width: 640px) {
    display: block;
  }
`;

const CodeBlock = styled.pre`
  background: #0b0d11;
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
  height: min(650px, calc(100vh - 10.5rem));
  aspect-ratio: 9 / 19;
  width: auto;
  max-width: 100%;
  margin: 0 auto;
  background: linear-gradient(155deg, #1b202b 0%, #0b0d12 100%);
  border: 2.5px solid rgba(244, 244, 240, 0.22);
  border-radius: 36px;
  padding: 0.75rem 0.75rem 0.5rem;
  box-shadow: ${theme.shadows.panel}, inset 0 1px 0 rgba(255, 255, 255, 0.14);
  display: flex;
  flex-direction: column;
  overflow: hidden;

  @media (max-width: 520px) {
    width: 100%;
    max-width: 330px;
    height: calc(100vh - 10rem);
    aspect-ratio: auto;
  }
`;

const PhoneTopBar = styled.div`
  display: flex;
  align-items: center;
  justify-content: space-between;
  font-family: ${theme.fonts.mono};
  font-size: 0.66rem;
  color: ${theme.colors.muted};
  padding: 0 0.25rem 0.4rem;
  flex-shrink: 0;
`;

const PhoneDynamicIsland = styled.span`
  width: 54px;
  height: 11px;
  border-radius: 99px;
  background: #05070a;
  border: 1px solid rgba(255, 255, 255, 0.08);
`;

const PhoneAppHeader = styled.div`
  display: flex;
  align-items: center;
  justify-content: space-between;
  padding: 0.35rem 0.25rem 0.5rem;
  border-bottom: 1px solid rgba(255, 255, 255, 0.07);
  margin-bottom: 0.55rem;
  flex-shrink: 0;
`;

const PhoneBottomNav = styled.nav`
  display: grid;
  grid-template-columns: repeat(4, 1fr);
  gap: 0.2rem;
  padding: 0.45rem 0.2rem 0.2rem;
  margin-top: 0.45rem;
  border-top: 1px solid rgba(255, 255, 255, 0.08);
  background: rgba(11, 13, 17, 0.85);
  border-radius: 14px;
  flex-shrink: 0;
`;

const PhoneNavBtn = styled.button<{ $active?: boolean }>`
  display: flex;
  flex-direction: column;
  align-items: center;
  justify-content: center;
  gap: 0.2rem;
  padding: 0.35rem 0.2rem;
  border-radius: 10px;
  font-family: ${theme.fonts.mono};
  font-size: 0.62rem;
  color: ${(p) => (p.$active ? theme.colors.accent : theme.colors.muted)};
  background: ${(p) => (p.$active ? "rgba(101, 246, 193, 0.12)" : "transparent")};
  font-weight: ${(p) => (p.$active ? 600 : 400)};

  &:hover {
    color: ${theme.colors.text};
  }
`;

const PhoneScrollViewport = styled.div`
  flex: 1;
  overflow-y: auto;
  overscroll-behavior: contain;
  -webkit-overflow-scrolling: touch;
  padding-right: 0.2rem;
  display: flex;
  flex-direction: column;
  gap: 0.6rem;
`;

const PhoneHomeBar = styled.div`
  width: 84px;
  height: 4px;
  border-radius: 99px;
  background: rgba(244, 244, 240, 0.28);
  margin: 0.4rem auto 0;
  flex-shrink: 0;
`;

const renderIcon = (Icon: unknown) =>
  React.createElement(Icon as React.ComponentType<{ size?: number }>, { size: 14 });

const getSkillIcon = (skill: string): React.ReactNode => {
  const key = skill.toLowerCase();
  if (key.includes("react")) return renderIcon(FaReact);
  if (key.includes("typescript")) return renderIcon(SiTypescript);
  if (key.includes("javascript")) return renderIcon(SiJavascript);
  if (key.includes("html")) return renderIcon(FaHtml5);
  if (key.includes("bootstrap")) return renderIcon(FaBootstrap);
  if (key.includes("node")) return renderIcon(FaNodeJs);
  if (key.includes("express")) return renderIcon(SiExpress);
  if (key.includes("laravel")) return renderIcon(FaLaravel);
  if (key.includes("spring")) return renderIcon(SiSpringboot);
  if (key.includes("hibernate")) return renderIcon(SiHibernate);
  if (key.includes("java")) return renderIcon(FaJava);
  if (key.includes("mysql")) return renderIcon(SiMysql);
  if (key.includes("mongo")) return renderIcon(SiMongodb);
  if (key.includes("postgres")) return renderIcon(SiPostgresql);
  if (key.includes("github")) return renderIcon(FaGithub);
  if (key.includes("git")) return renderIcon(FaGitAlt);
  if (key.includes("postman")) return renderIcon(SiPostman);
  if (key.includes("wordpress")) return renderIcon(FaWordpress);
  if (key.includes("sql") || key.includes("db")) return renderIcon(FaDatabase);
  return renderIcon(FaCode);
};

const pageTransitionVariants = {
  initial: { opacity: 0, y: 12 },
  animate: {
    opacity: 1,
    y: 0,
    transition: {
      duration: 0.38,
      ease: [0.22, 1, 0.36, 1] as [number, number, number, number],
    },
  },
  exit: {
    opacity: 0,
    y: -8,
    transition: {
      duration: 0.2,
      ease: [0.22, 1, 0.36, 1] as [number, number, number, number],
    },
  },
};

const WorkspacePanels: React.FC<WorkspacePanelsProps> = ({
  activeSection,
  selectedProject,
  onSelectSection,
  onSelectProject,
  onBackToDesk,
}) => {
  const [phoneFilter, setPhoneFilter] = useState<"all" | "phone" | "laptop" | "monitor">("all");
  const [phonePreviewProject, setPhonePreviewProject] = useState<ProjectCaseStudy | null>(null);
  const [mobileNavOpen, setMobileNavOpen] = useState(false);
  const [imageLoaded, setImageLoaded] = useState(false);
  const windowBodyRef = useRef<HTMLDivElement>(null);
  const phoneScrollRef = useRef<HTMLDivElement>(null);

  const resetScroll = () => {
    if (windowBodyRef.current) {
      windowBodyRef.current.scrollTop = 0;
    }
  };

  useLayoutEffect(() => {
    resetScroll();
    setImageLoaded(false);
    setPhonePreviewProject(null);
    setMobileNavOpen(false);
  }, [activeSection, selectedProject?.id]);

  useLayoutEffect(() => {
    if (phoneScrollRef.current) {
      phoneScrollRef.current.scrollTop = 0;
    }
  }, [phoneFilter, phonePreviewProject?.id]);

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
    learning: "Notes — Currently Learning",
    form: "Admin — Form Submissions",
  };

  const renderCaseStudy = (project: ProjectCaseStudy) => (
    <ContentPane
      key={`case-${project.id}`}
      variants={pageTransitionVariants}
      initial="initial"
      animate="animate"
      exit="exit"
    >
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

      <CaseStudyImageWrap>
        <CaseStudyImage
          src={project.image}
          alt={project.title}
          $loaded={imageLoaded}
          decoding="async"
          onLoad={() => setImageLoaded(true)}
        />
      </CaseStudyImageWrap>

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
        <h4>Key Features</h4>
        <ul>
          {project.features.map((feat) => (
            <li key={feat}>{feat}</li>
          ))}
        </ul>
      </CaseBlock>

      <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fit, minmax(250px, 1fr))", gap: "1rem" }}>
        <CaseBlock>
          <h4>Technology Stack</h4>
          <TagRow>
            {project.technology.map((tech) => (
              <TechBadge key={tech}>
                {getSkillIcon(tech)}
                <span>{tech}</span>
              </TechBadge>
            ))}
          </TagRow>
        </CaseBlock>
        <CaseBlock>
          <h4>Outcome</h4>
          <p>{project.result}</p>
        </CaseBlock>
      </div>

      <div style={{ display: "flex", gap: "0.75rem", flexWrap: "wrap" }}>
        {project.liveDemo && (
          <PrimaryBtn href={project.liveDemo} target="_blank" rel="noopener noreferrer">
            Live Demo →
          </PrimaryBtn>
        )}
        <SecondaryBtn href={project.github} target="_blank" rel="noopener noreferrer">
          Source Code →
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
          <ContentPane
            key="about"
            variants={pageTransitionVariants}
            initial="initial"
            animate="animate"
            exit="exit"
          >
            <div>
              <Eyebrow>{developerProfile.role}</Eyebrow>
              <SectionHeading>About {developerProfile.name}</SectionHeading>
            </div>
            {developerProfile.aboutBio.map((p, idx) => (
              <MutedText key={idx}>{p}</MutedText>
            ))}
            <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fit, minmax(250px, 1fr))", gap: "1rem" }}>
              <CaseBlock>
                <h4>Development Philosophy</h4>
                <ul>
                  {developerProfile.philosophy.map((item) => (
                    <li key={item}>{item}</li>
                  ))}
                </ul>
              </CaseBlock>
              <CaseBlock>
                <h4>Currently Exploring</h4>
                <ul>
                  {developerProfile.currentlyLearning.map((item) => (
                    <li key={item}>{item}</li>
                  ))}
                </ul>
              </CaseBlock>
            </div>
          </ContentPane>
        );
      case "skills":
        return (
          <ContentPane
            key="skills"
            variants={pageTransitionVariants}
            initial="initial"
            animate="animate"
            exit="exit"
          >
            <div>
              <Eyebrow>Core Stack</Eyebrow>
              <SectionHeading>Technical Skills &amp; Tools</SectionHeading>
            </div>
            <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fit, minmax(240px, 1fr))", gap: "1rem" }}>
              {Object.entries(skillsData).map(([category, items]) => (
                <CaseBlock key={category}>
                  <h4>{category}</h4>
                  <TagRow>
                    {items.map((skill) => (
                      <TechBadge key={skill}>
                        {getSkillIcon(skill)}
                        <span>{skill}</span>
                      </TechBadge>
                    ))}
                  </TagRow>
                </CaseBlock>
              ))}
            </div>
          </ContentPane>
        );
      case "experience":
        return (
          <ContentPane
            key="experience"
            variants={pageTransitionVariants}
            initial="initial"
            animate="animate"
            exit="exit"
          >
            <div>
              <Eyebrow>Career Timeline</Eyebrow>
              <SectionHeading>Work Experience</SectionHeading>
            </div>
            <Timeline>
              {experienceData.map((exp) => (
                <TimelineItem key={exp.company}>
                  <span style={{ fontFamily: theme.fonts.mono, fontSize: "0.74rem", color: theme.colors.accent }}>
                    {exp.period}
                  </span>
                  <h3 style={{ fontSize: "1.12rem", margin: "0.25rem 0 0.2rem" }}>{exp.role}</h3>
                  <p style={{ color: theme.colors.accentBlue, fontSize: "0.9rem", marginBottom: "0.5rem" }}>
                    {exp.company}
                  </p>
                  <p style={{ color: theme.colors.muted, fontSize: "0.92rem", lineHeight: 1.65 }}>
                    {exp.summary}
                  </p>
                </TimelineItem>
              ))}
            </Timeline>
          </ContentPane>
        );
      case "projects":
      default:
        return (
          <ContentPane
            key="projects"
            variants={pageTransitionVariants}
            initial="initial"
            animate="animate"
            exit="exit"
          >
            <div>
              <Eyebrow>Selected Work</Eyebrow>
              <SectionHeading>Projects &amp; Case Studies</SectionHeading>
            </div>
            <MutedText>
              Select a project to inspect the problem, architecture, features, and outcome.
            </MutedText>
            <ProjectGrid>
              {projectsData.map((project) => (
                <ProjectFolderCard
                  key={project.id}
                  onClick={() => onSelectProject(project)}
                >
                  <ProjectCardImgWrap>
                    <img src={project.image} alt={project.title} loading="lazy" decoding="async" />
                  </ProjectCardImgWrap>
                  <FolderCode>{project.folderName}</FolderCode>
                  <FolderTitle>{project.title}</FolderTitle>
                  <MutedText style={{ fontSize: "0.83rem", lineHeight: 1.5 }}>{project.subtitle}</MutedText>
                  <TagRow style={{ marginTop: "0.2rem" }}>
                    {project.technology.slice(0, 3).map((t) => (
                      <TechBadge key={t} style={{ fontSize: "0.68rem", padding: "0.2rem 0.5rem" }}>
                        {t}
                      </TechBadge>
                    ))}
                  </TagRow>
                  <DeviceTag>More Info →</DeviceTag>
                </ProjectFolderCard>
              ))}
            </ProjectGrid>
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

        <WindowBody ref={windowBodyRef}>
          {isLaptopView && (
            <LaptopShell>
              <FileSidebar $mobileOpen={mobileNavOpen} aria-label="Portfolio file explorer">
                <SidebarHeader>
                  <span>~/portfolio</span>
                  <MobileSidebarToggle
                    type="button"
                    onClick={() => setMobileNavOpen((prev) => !prev)}
                    aria-expanded={mobileNavOpen}
                    aria-label="Toggle portfolio sections"
                  >
                    <span>{laptopTab}</span>
                    <span>{mobileNavOpen ? "✕" : "▾"}</span>
                  </MobileSidebarToggle>
                </SidebarHeader>
                <SidebarItemsWrap $mobileOpen={mobileNavOpen}>
                <FolderItem
                  $active={!selectedProject && laptopTab === "about"}
                  onClick={() => {
                    onSelectProject(null);
                    onSelectSection("about");
                    setMobileNavOpen(false);
                  }}
                >
                  <span>about</span>
                </FolderItem>
                <FolderItem
                  $active={!selectedProject && laptopTab === "skills"}
                  onClick={() => {
                    onSelectProject(null);
                    onSelectSection("skills");
                    setMobileNavOpen(false);
                  }}
                >
                  <span>skills</span>
                </FolderItem>
                <FolderItem
                  $active={Boolean(selectedProject) || laptopTab === "projects"}
                  onClick={() => {
                    onSelectProject(null);
                    onSelectSection("projects");
                    setMobileNavOpen(false);
                  }}
                >
                  <span>projects</span>
                </FolderItem>
                <FolderItem
                  $active={!selectedProject && laptopTab === "experience"}
                  onClick={() => {
                    onSelectProject(null);
                    onSelectSection("experience");
                    setMobileNavOpen(false);
                  }}
                >
                  <span>experience</span>
                </FolderItem>
                <FolderItem
                  onClick={() => {
                    onSelectProject(null);
                    onSelectSection("resume");
                    setMobileNavOpen(false);
                  }}
                >
                  <span>resume.pdf</span>
                </FolderItem>
                <FolderItem
                  onClick={() => {
                    onSelectProject(null);
                    onSelectSection("contact");
                    setMobileNavOpen(false);
                  }}
                >
                  <span>contact</span>
                </FolderItem>
                </SidebarItemsWrap>
              </FileSidebar>

              <AnimatePresence mode="wait" onExitComplete={resetScroll}>
                {renderLaptopContent()}
              </AnimatePresence>
            </LaptopShell>
          )}

          {activeSection === "monitor" && (
            <ContentPane>
              <div>
                <Eyebrow>Main Workstation</Eyebrow>
                <SectionHeading>Coding Identity &amp; Stack</SectionHeading>
              </div>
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
              <ProjectGrid>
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
                      <ProjectCardImgWrap>
                        <img src={p.image} alt={p.title} loading="lazy" />
                      </ProjectCardImgWrap>
                      <FolderCode>{p.folderName}</FolderCode>
                      <FolderTitle>{p.title}</FolderTitle>
                      <MutedText style={{ fontSize: "0.83rem" }}>{p.subtitle}</MutedText>
                    </ProjectFolderCard>
                  ))}
              </ProjectGrid>
            </ContentPane>
          )}

          {activeSection === "phone" && (() => {
            const filteredPhoneProjects =
              phoneFilter === "all"
                ? projectsData
                : projectsData.filter((p) => p.previewDevice === phoneFilter);

            const filterTabs: {
              id: "all" | "phone" | "laptop" | "monitor";
              label: string;
              icon: React.ReactNode;
            }[] = [
              { id: "all", label: "All", icon: renderIcon(FaLayerGroup) },
              { id: "phone", label: "Mobile", icon: renderIcon(FaMobileAlt) },
              { id: "laptop", label: "Web", icon: renderIcon(FaLaptopCode) },
              { id: "monitor", label: "Apps", icon: renderIcon(FaDesktop) },
            ];

            return (
              <PhoneFrame>
                <PhoneTopBar>
                  <span>9:41</span>
                  <PhoneDynamicIsland />
                  <span>5G</span>
                </PhoneTopBar>

                <PhoneAppHeader>
                  <span style={{ fontFamily: theme.fonts.headings, fontWeight: 600, fontSize: "0.92rem" }}>
                    {phonePreviewProject ? "Project Detail" : "Projects"}
                  </span>
                  <span style={{ fontFamily: theme.fonts.mono, fontSize: "0.66rem", color: theme.colors.accent }}>
                    {phonePreviewProject
                      ? phonePreviewProject.folderName
                      : `${filteredPhoneProjects.length} items`}
                  </span>
                </PhoneAppHeader>

                <PhoneScrollViewport ref={phoneScrollRef}>
                  {phonePreviewProject ? (
                    <motion.div
                      key={phonePreviewProject.id}
                      initial={{ opacity: 0, y: 8 }}
                      animate={{ opacity: 1, y: 0 }}
                      transition={{ duration: 0.25 }}
                      style={{ display: "flex", flexDirection: "column", gap: "0.65rem" }}
                    >
                      <button
                        onClick={() => setPhonePreviewProject(null)}
                        style={{
                          alignSelf: "flex-start",
                          fontFamily: theme.fonts.mono,
                          fontSize: "0.72rem",
                          color: theme.colors.accent,
                          padding: "0.25rem 0",
                        }}
                      >
                        ← Back to Mobile Feed
                      </button>

                      <img
                        src={phonePreviewProject.image}
                        alt={phonePreviewProject.title}
                        decoding="async"
                        style={{
                          width: "100%",
                          height: "145px",
                          objectFit: "cover",
                          borderRadius: "10px",
                          border: `1px solid ${theme.colors.border}`,
                        }}
                      />

                      <div>
                        <span style={{ fontFamily: theme.fonts.mono, fontSize: "0.66rem", color: theme.colors.accentBlue }}>
                          {phonePreviewProject.folderName} · {phonePreviewProject.previewDevice.toUpperCase()}
                        </span>
                        <h3 style={{ fontSize: "1.05rem", marginTop: "0.15rem" }}>
                          {phonePreviewProject.title}
                        </h3>
                        <p style={{ fontSize: "0.78rem", color: theme.colors.muted, marginTop: "0.2rem" }}>
                          {phonePreviewProject.subtitle}
                        </p>
                      </div>

                      <TagRow>
                        {phonePreviewProject.technology.map((tech) => (
                          <TechBadge key={tech} style={{ fontSize: "0.65rem", padding: "0.2rem 0.45rem" }}>
                            {tech}
                          </TechBadge>
                        ))}
                      </TagRow>

                      <div
                        style={{
                          background: "rgba(11, 13, 17, 0.72)",
                          border: `1px solid ${theme.colors.border}`,
                          borderRadius: "8px",
                          padding: "0.65rem",
                          fontSize: "0.78rem",
                          color: theme.colors.muted,
                          lineHeight: 1.55,
                        }}
                      >
                        {phonePreviewProject.solution}
                      </div>

                      <div style={{ display: "flex", gap: "0.5rem", flexWrap: "wrap", paddingBottom: "0.25rem" }}>
                        <button
                          onClick={() => {
                            onSelectSection("projects");
                            onSelectProject(phonePreviewProject);
                          }}
                          style={{
                            flex: 1,
                            fontFamily: theme.fonts.mono,
                            fontSize: "0.72rem",
                            fontWeight: 600,
                            padding: "0.5rem 0.7rem",
                            borderRadius: "7px",
                            background: theme.colors.accent,
                            color: theme.colors.bg,
                          }}
                        >
                          Full Case Study →
                        </button>
                        <a
                          href={phonePreviewProject.github}
                          target="_blank"
                          rel="noopener noreferrer"
                          style={{
                            fontFamily: theme.fonts.mono,
                            fontSize: "0.72rem",
                            padding: "0.5rem 0.7rem",
                            borderRadius: "7px",
                            background: theme.colors.surfaceSecondary,
                            border: `1px solid ${theme.colors.border}`,
                            color: theme.colors.text,
                          }}
                        >
                          GitHub ↗
                        </a>
                      </div>
                    </motion.div>
                  ) : (
                    filteredPhoneProjects.map((p) => (
                      <div
                        key={p.id}
                        onClick={() => setPhonePreviewProject(p)}
                        role="button"
                        tabIndex={0}
                        onKeyDown={(e) => {
                          if (e.key === "Enter" || e.key === " ") {
                            e.preventDefault();
                            setPhonePreviewProject(p);
                          }
                        }}
                        style={{
                          padding: "0.65rem",
                          background: "rgba(11, 13, 17, 0.75)",
                          borderRadius: "10px",
                          border: `1px solid ${theme.colors.border}`,
                          cursor: "pointer",
                        }}
                      >
                        <img
                          src={p.image}
                          alt={p.title}
                          loading="lazy"
                          decoding="async"
                          style={{
                            width: "100%",
                            height: "105px",
                            objectFit: "cover",
                            borderRadius: "7px",
                            marginBottom: "0.45rem",
                          }}
                        />
                        <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", gap: "0.4rem" }}>
                          <span style={{ fontWeight: 600, fontSize: "0.86rem", color: theme.colors.text }}>
                            {p.title}
                          </span>
                          <span style={{ fontFamily: theme.fonts.mono, fontSize: "0.62rem", color: theme.colors.accentBlue }}>
                            {p.previewDevice}
                          </span>
                        </div>
                        <div style={{ fontSize: "0.74rem", color: theme.colors.muted, margin: "0.2rem 0 0.4rem" }}>
                          {p.subtitle}
                        </div>
                        <span
                          style={{
                            fontFamily: theme.fonts.mono,
                            fontSize: "0.7rem",
                            color: theme.colors.accent,
                          }}
                        >
                          Open Preview →
                        </span>
                      </div>
                    ))
                  )}
                </PhoneScrollViewport>

                <PhoneBottomNav aria-label="Mobile app navigation">
                  {filterTabs.map((tab) => (
                    <PhoneNavBtn
                      key={tab.id}
                      $active={!phonePreviewProject && phoneFilter === tab.id}
                      onClick={() => {
                        setPhonePreviewProject(null);
                        setPhoneFilter(tab.id);
                      }}
                    >
                      {tab.icon}
                      <span>{tab.label}</span>
                    </PhoneNavBtn>
                  ))}
                </PhoneBottomNav>

                <PhoneHomeBar />
              </PhoneFrame>
            );
          })()}

          {activeSection === "resume" && (
            <ContentPane>
              <ResumeHeader>
                <div>
                  <Eyebrow>Document Viewer</Eyebrow>
                  <SectionHeading>{developerProfile.resumeFileName}</SectionHeading>
                </div>
                <ResumeActions>
                  <SecondaryBtn
                    href={`${process.env.PUBLIC_URL}/resume.pdf`}
                    target="_blank"
                    rel="noopener noreferrer"
                  >
                    Open in Tab ↗
                  </SecondaryBtn>
                  <PrimaryBtn
                    href={`${process.env.PUBLIC_URL}/resume.pdf`}
                    download={developerProfile.resumeFileName}
                  >
                    Download PDF ↓
                  </PrimaryBtn>
                </ResumeActions>
              </ResumeHeader>
              <ResumeFrameWrap>
                <ResumeFrame
                  src={`${process.env.PUBLIC_URL}/resume.pdf?v=3#toolbar=0&navpanes=0&zoom=page-width`}
                  title="Kaviya Venkatesh Resume"
                />
              </ResumeFrameWrap>

              <MobileResumeImgWrap
                href={`${process.env.PUBLIC_URL}/resume.pdf`}
                target="_blank"
                rel="noopener noreferrer"
                aria-label="Open full Kaviya Venkatesh Resume PDF"
              >
                <img
                  src={`${process.env.PUBLIC_URL}/resume-mobile.png`}
                  alt="Kaviya Venkatesh Resume"
                  decoding="async"
                />
              </MobileResumeImgWrap>
            </ContentPane>
          )}

          {activeSection === "learning" && (
            <ContentPane>
              <div>
                <Eyebrow>Continuous Growth</Eyebrow>
                <SectionHeading>Currently Learning &amp; Exploring</SectionHeading>
              </div>
              <CaseBlock>
                <h4>Active Focus</h4>
                <ul>
                  {developerProfile.currentlyLearning.map((item) => (
                    <li key={item}>{item}</li>
                  ))}
                </ul>
              </CaseBlock>
              <CaseBlock>
                <h4>Engineering Mindset</h4>
                <ul>
                  {developerProfile.philosophy.map((item) => (
                    <li key={item}>{item}</li>
                  ))}
                </ul>
              </CaseBlock>
            </ContentPane>
          )}

          {activeSection === "contact" && <ContactTerminal />}
          {activeSection === "form" && <FormSubmissions />}
        </WindowBody>
      </PanelWindow>
    </OverlayBackdrop>
  );
};

export default WorkspacePanels;
