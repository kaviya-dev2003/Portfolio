import React, { useState } from "react";
import styled, { keyframes } from "styled-components";
import { motion } from "framer-motion";
import { theme } from "../../styles/theme";
import {
  ProjectCaseStudy,
  projectsData,
  stickyNotesData,
  WorkspaceSection,
} from "../../data/portfolioData";

interface DeskSceneProps {
  activeSection: WorkspaceSection;
  focusMode: boolean;
  lampOn: boolean;
  onSelectSection: (section: WorkspaceSection) => void;
  onSelectProject: (project: ProjectCaseStudy) => void;
  onToggleFocus: () => void;
  onToggleLamp: () => void;
  onOpenQuickNav: () => void;
}

const steamRise = keyframes`
  0% { opacity: 0; transform: translateY(4px) scale(0.9); }
  50% { opacity: 0.85; transform: translateY(-8px) scale(1); }
  100% { opacity: 0; transform: translateY(-18px) scale(1.1); }
`;

const blink = keyframes`
  0%, 49% { opacity: 1; }
  50%, 100% { opacity: 0; }
`;

const SceneWrapper = styled.main<{ $focusMode: boolean; $lampOn: boolean }>`
  min-height: 100vh;
  padding: 4.75rem 2rem 1.5rem;
  position: relative;
  overflow: hidden;
  display: flex;
  flex-direction: column;
  align-items: center;
  justify-content: center;
  background: ${(p) =>
    p.$lampOn
      ? `radial-gradient(circle at 80% 22%, rgba(244, 201, 138, 0.22) 0%, transparent 48%),
         radial-gradient(circle at 50% 28%, rgba(110, 168, 254, 0.08) 0%, transparent 52%),
         ${theme.colors.bg}`
      : `radial-gradient(circle at 50% 28%, rgba(110, 168, 254, 0.09) 0%, transparent 52%),
         radial-gradient(circle at 50% 62%, rgba(101, 246, 193, 0.05) 0%, transparent 45%),
         ${theme.colors.bg}`};
  filter: ${(p) => (p.$focusMode ? "brightness(0.84) contrast(1.04)" : "none")};
  transition: filter 0.4s ease, background 0.5s ease;
`;

const SubtleHintBar = styled.div`
  width: 100%;
  max-width: 1200px;
  display: flex;
  justify-content: space-between;
  align-items: center;
  margin-bottom: 0.85rem;
  font-family: ${theme.fonts.mono};
  font-size: 0.76rem;
  color: ${theme.colors.muted};

  @media (max-width: 768px) {
    display: none;
  }
`;

/* Spacious 2.5D Desk Canvas */
const DeskCanvas = styled(motion.section)`
  width: 100%;
  max-width: 1200px;
  min-height: 620px;
  position: relative;
  border-radius: 20px;
  border: 1px solid rgba(244, 244, 240, 0.07);
  background:
    /* Subtle desk surface plane at bottom 62% */
    linear-gradient(
      180deg,
      rgba(15, 17, 21, 0.96) 0%,
      rgba(18, 21, 28, 0.96) 38%,
      rgba(26, 30, 39, 0.98) 38.5%,
      #14171e 100%
    );
  box-shadow: 0 30px 80px rgba(0, 0, 0, 0.65);
  padding: 1.75rem 2.25rem;
  display: grid;
  grid-template-columns: 240px 1fr 240px;
  grid-template-rows: auto auto auto;
  gap: 1.5rem 2.25rem;
  align-items: center;

  @media (max-width: 1080px) {
    grid-template-columns: 200px 1fr 200px;
    gap: 1.25rem;
    padding: 1.4rem;
  }

  @media (max-width: 768px) {
    display: none;
  }
`;

const HoverLabel = styled.span`
  position: absolute;
  top: -28px;
  left: 50%;
  transform: translateX(-50%) translateY(4px);
  background: ${theme.colors.surfaceSecondary};
  border: 1px solid ${theme.colors.borderHover};
  color: ${theme.colors.accent};
  font-family: ${theme.fonts.mono};
  font-size: 0.68rem;
  padding: 0.2rem 0.55rem;
  border-radius: 999px;
  white-space: nowrap;
  opacity: 0;
  pointer-events: none;
  transition: opacity 0.2s ease, transform 0.2s ease;
  z-index: 20;
`;

const InteractiveObject = styled.button`
  position: relative;
  display: flex;
  flex-direction: column;
  align-items: center;
  justify-content: center;
  transition: transform 0.25s cubic-bezier(0.22, 1, 0.36, 1);

  &:hover {
    transform: translateY(-4px);
  }

  &:hover ${HoverLabel}, &:focus-visible ${HoverLabel} {
    opacity: 1;
    transform: translateX(-50%) translateY(0);
  }
`;

/* --- 1. EXTERNAL MONITOR --- */
const MonitorUnit = styled(InteractiveObject)`
  grid-column: 2;
  grid-row: 1;
  justify-self: center;
  width: 100%;
  max-width: 470px;
`;

const MonitorBezel = styled.div`
  width: 100%;
  background: #0b0d11;
  border: 3px solid #2a303c;
  border-radius: 12px;
  padding: 0.7rem 0.7rem 0.9rem;
  box-shadow: 0 18px 45px rgba(0, 0, 0, 0.6), ${theme.shadows.glowBlue};
  position: relative;

  &::after {
    content: "";
    position: absolute;
    bottom: 4px;
    left: 50%;
    transform: translateX(-50%);
    width: 6px;
    height: 6px;
    border-radius: 50%;
    background: ${theme.colors.accentBlue};
    opacity: 0.75;
  }
`;

const MonitorScreen = styled.div`
  background: #0f131a;
  border-radius: 6px;
  padding: 0.85rem 1rem;
  text-align: left;
  font-family: ${theme.fonts.mono};
  font-size: 0.73rem;
  line-height: 1.55;
  color: ${theme.colors.text};
  border: 1px solid rgba(110, 168, 254, 0.22);
`;

const MonitorStandNeck = styled.div`
  width: 54px;
  height: 22px;
  background: linear-gradient(180deg, #252b36 0%, #1c2029 100%);
`;

const MonitorStandBase = styled.div`
  width: 145px;
  height: 8px;
  background: #2b3240;
  border-radius: 999px;
  box-shadow: 0 6px 14px rgba(0, 0, 0, 0.5);
`;

const Cursor = styled.span`
  display: inline-block;
  width: 7px;
  height: 12px;
  background: ${theme.colors.accent};
  vertical-align: middle;
  margin-left: 4px;
  animation: ${blink} 1s infinite;
`;

/* --- 2. LAPTOP --- */
const LaptopUnit = styled(InteractiveObject)`
  grid-column: 2;
  grid-row: 2;
  justify-self: center;
  width: 100%;
  max-width: 380px;
`;

const LaptopLid = styled.div`
  width: 92%;
  background: #0c0e13;
  border: 2.5px solid #303746;
  border-bottom: none;
  border-radius: 10px 10px 0 0;
  padding: 0.65rem;
  box-shadow: ${theme.shadows.glowMint};
`;

const LaptopDisplay = styled.div`
  background: #10141b;
  border-radius: 5px;
  padding: 0.65rem 0.75rem;
  text-align: left;
  font-family: ${theme.fonts.mono};
  font-size: 0.72rem;
  border: 1px solid rgba(101, 246, 193, 0.24);
`;

const LaptopFolders = styled.div`
  display: grid;
  grid-template-columns: repeat(3, 1fr);
  gap: 0.35rem;
  margin-top: 0.45rem;

  span {
    background: rgba(255, 255, 255, 0.04);
    border-radius: 4px;
    padding: 0.22rem 0.38rem;
    font-size: 0.68rem;
    color: ${theme.colors.text};
  }
`;

const LaptopBase = styled.div`
  width: 100%;
  height: 18px;
  background: linear-gradient(180deg, #323947 0%, #202530 100%);
  border-radius: 2px 2px 10px 10px;
  position: relative;
  box-shadow: 0 10px 22px rgba(0, 0, 0, 0.55);

  &::after {
    content: "";
    position: absolute;
    top: 3px;
    left: 50%;
    transform: translateX(-50%);
    width: 56px;
    height: 4px;
    border-radius: 99px;
    background: rgba(255, 255, 255, 0.14);
  }
`;

/* --- 3. STICKY NOTES (WALL / LEFT) --- */
const StickyCluster = styled.div`
  grid-column: 1;
  grid-row: 1;
  display: grid;
  grid-template-columns: 1fr 1fr;
  gap: 0.75rem;
  align-self: start;
`;

const StickyPaper = styled.button<{ $tint: string; $tilt: string }>`
  text-align: left;
  background: #1c2028;
  border: 1px solid rgba(255, 255, 255, 0.08);
  border-top: 4px solid ${(p) => p.$tint};
  border-radius: 4px 4px 10px 4px;
  padding: 0.65rem;
  transform: rotate(${(p) => p.$tilt});
  box-shadow: 0 10px 20px rgba(0, 0, 0, 0.35);
  transition: transform 0.25s ease, box-shadow 0.25s ease;

  &:hover {
    transform: rotate(0deg) translateY(-4px) scale(1.03);
    box-shadow: 0 14px 26px rgba(0, 0, 0, 0.5);
  }
`;

/* --- 4. RESUME FILE FOLDER (LEFT DESK) --- */
const FolderUnit = styled(InteractiveObject)`
  grid-column: 1;
  grid-row: 2;
  justify-self: start;
  align-self: center;
  width: 190px;
`;

const FolderTab = styled.div`
  align-self: flex-start;
  margin-left: 10px;
  width: 72px;
  height: 12px;
  background: #2c3340;
  border-radius: 6px 6px 0 0;
  border: 1px solid rgba(244, 244, 240, 0.1);
  border-bottom: none;
`;

const FolderBody = styled.div`
  width: 100%;
  background: linear-gradient(160deg, #252b37 0%, #1c2029 100%);
  border: 1px solid rgba(244, 244, 240, 0.12);
  border-radius: 4px 10px 10px 10px;
  padding: 0.85rem 1rem;
  text-align: left;
  box-shadow: 0 12px 24px rgba(0, 0, 0, 0.45);
  position: relative;

  &::before {
    content: "";
    position: absolute;
    top: -5px;
    right: 14px;
    width: 44px;
    height: 6px;
    background: #f4f4f0;
    opacity: 0.75;
    border-radius: 2px 2px 0 0;
  }
`;

/* --- 5. DESK LAMP (TOP RIGHT) --- */
const LampUnit = styled(InteractiveObject)<{ $lampOn: boolean }>`
  grid-column: 3;
  grid-row: 1;
  justify-self: end;
  align-self: start;
  width: 185px;
`;

const LampCone = styled.div<{ $lampOn: boolean }>`
  width: 140px;
  height: 55px;
  background: radial-gradient(
    ellipse at top,
    rgba(244, 201, 138, ${(p) => (p.$lampOn ? "0.42" : "0.08")}) 0%,
    transparent 75%
  );
  margin-top: -4px;
  pointer-events: none;
  transition: background 0.35s ease;
`;

/* --- 6. SMARTPHONE (RIGHT DESK) --- */
const PhoneUnit = styled(InteractiveObject)`
  grid-column: 3;
  grid-row: 2;
  justify-self: center;
  width: 128px;
`;

const PhoneBody = styled.div`
  width: 100%;
  background: #0b0d11;
  border: 2.5px solid #323947;
  border-radius: 22px;
  padding: 0.45rem;
  box-shadow: 0 14px 30px rgba(0, 0, 0, 0.55), ${theme.shadows.glowBlue};
`;

const PhoneScreen = styled.div`
  background: linear-gradient(165deg, #141b26 0%, #0e1218 100%);
  border-radius: 16px;
  padding: 0.65rem 0.55rem 0.75rem;
  text-align: left;
  min-height: 142px;
  display: flex;
  flex-direction: column;
  justify-content: space-between;
`;

const PhoneNotch = styled.div`
  width: 38px;
  height: 5px;
  border-radius: 99px;
  background: #28303d;
  margin: 0 auto 0.5rem;
`;

/* --- 7. BOTTOM DESK ROW (Headphones, Keyboard, Mouse, Coffee, Chair) --- */
const DeskFrontRow = styled.div`
  grid-column: 1 / -1;
  grid-row: 3;
  display: flex;
  align-items: center;
  justify-content: space-between;
  gap: 1.5rem;
  padding-top: 0.5rem;
`;

const KeyboardUnit = styled(InteractiveObject)`
  flex: 1;
  max-width: 340px;
`;

const KeyboardDeck = styled.div`
  width: 100%;
  background: #1b2029;
  border: 1.5px solid #2e3543;
  border-radius: 10px;
  padding: 0.55rem 0.7rem;
  box-shadow: 0 10px 22px rgba(0, 0, 0, 0.5), 0 0 18px rgba(101, 246, 193, 0.08);
  display: flex;
  flex-direction: column;
  gap: 4px;
`;

const KeyRow = styled.div`
  display: flex;
  gap: 4px;
`;

const KeyCap = styled.span<{ $wide?: number; $accent?: boolean }>`
  flex: ${(p) => p.$wide || 1};
  height: 11px;
  border-radius: 3px;
  background: ${(p) =>
    p.$accent ? "rgba(101, 246, 193, 0.4)" : "rgba(244, 244, 240, 0.14)"};
  border-bottom: 2px solid rgba(0, 0, 0, 0.45);
`;

const MouseWrap = styled.div`
  position: relative;
  display: flex;
  flex-direction: column;
  align-items: center;
  cursor: pointer;
  transition: transform 0.25s ease;

  &:hover {
    transform: translateY(-4px);
  }
  &:hover ${HoverLabel} {
    opacity: 1;
    transform: translateX(-50%) translateY(0);
  }
`;

const MouseShell = styled.div`
  width: 44px;
  height: 68px;
  background: linear-gradient(180deg, #2b3240 0%, #1b2029 100%);
  border: 1.5px solid #394254;
  border-radius: 22px 22px 18px 18px;
  box-shadow: 0 10px 20px rgba(0, 0, 0, 0.5);
  position: relative;

  &::before {
    content: "";
    position: absolute;
    top: 12px;
    left: 50%;
    transform: translateX(-50%);
    width: 4px;
    height: 12px;
    border-radius: 99px;
    background: ${theme.colors.accent};
  }
`;

const ContextMenu = styled.div`
  position: absolute;
  bottom: 115%;
  left: 50%;
  transform: translateX(-50%);
  z-index: 40;
  width: 175px;
  background: ${theme.colors.surfaceSecondary};
  border: 1px solid ${theme.colors.border};
  border-radius: 8px;
  box-shadow: ${theme.shadows.panel};
  padding: 0.35rem;
  display: flex;
  flex-direction: column;
  gap: 0.15rem;

  button {
    text-align: left;
    font-family: ${theme.fonts.mono};
    font-size: 0.74rem;
    padding: 0.45rem 0.6rem;
    border-radius: 5px;
    color: ${theme.colors.text};

    &:hover {
      background: rgba(101, 246, 193, 0.14);
      color: ${theme.colors.accent};
    }
  }
`;

const CoffeeMugWrap = styled.div`
  position: relative;
  display: flex;
  align-items: center;
`;

const Mug = styled.div`
  width: 46px;
  height: 46px;
  border-radius: 50%;
  background: #272d38;
  border: 3px solid #3a4252;
  display: flex;
  align-items: center;
  justify-content: center;
  box-shadow: 0 10px 20px rgba(0, 0, 0, 0.45);
  position: relative;

  &::before {
    content: "";
    width: 30px;
    height: 30px;
    border-radius: 50%;
    background: radial-gradient(circle, #6f4e37 0%, #3b2618 75%);
  }

  &::after {
    content: "";
    position: absolute;
    right: -12px;
    width: 12px;
    height: 16px;
    border: 3px solid #3a4252;
    border-left: none;
    border-radius: 0 8px 8px 0;
  }
`;

const SteamWrap = styled.div`
  position: absolute;
  top: -22px;
  left: 50%;
  transform: translateX(-50%);
  display: flex;
  gap: 4px;

  span {
    width: 3px;
    height: 14px;
    border-radius: 99px;
    background: ${theme.colors.warmLight};
    animation: ${steamRise} 1.5s infinite ease-in-out;
  }
  span:nth-child(2) {
    animation-delay: 0.3s;
  }
  span:nth-child(3) {
    animation-delay: 0.6s;
  }
`;

const CoffeeBubble = styled.div`
  position: absolute;
  bottom: 120%;
  right: 0;
  background: ${theme.colors.surfaceSecondary};
  border: 1px solid ${theme.colors.warmLight};
  color: ${theme.colors.warmLight};
  font-family: ${theme.fonts.mono};
  font-size: 0.72rem;
  padding: 0.35rem 0.65rem;
  border-radius: 8px;
  white-space: nowrap;
  box-shadow: ${theme.shadows.soft};
`;

/* --- MOBILE WORKSPACE --- */
const MobileWorkspace = styled.section`
  display: none;
  width: 100%;
  max-width: 560px;
  flex-direction: column;
  gap: 0.85rem;

  @media (max-width: 768px) {
    display: flex;
  }
`;

const MobileCard = styled.button`
  text-align: left;
  background: ${theme.colors.surface};
  border: 1px solid ${theme.colors.border};
  border-radius: ${theme.radii.lg};
  padding: 1rem 1.15rem;
  display: flex;
  flex-direction: column;
  gap: 0.25rem;
`;

const MobileContactBanner = styled.button`
  width: 100%;
  background: ${theme.colors.warmLight};
  color: ${theme.colors.bg};
  font-family: ${theme.fonts.mono};
  font-weight: 700;
  font-size: 0.88rem;
  padding: 0.95rem 1.1rem;
  border-radius: ${theme.radii.md};
  display: flex;
  justify-content: space-between;
  align-items: center;
`;

const DeskScene: React.FC<DeskSceneProps> = ({
  activeSection,
  focusMode,
  lampOn,
  onSelectSection,
  onSelectProject,
  onToggleFocus,
  onToggleLamp,
  onOpenQuickNav,
}) => {
  const [mouseMenuOpen, setMouseMenuOpen] = useState(false);
  const [coffeeMessage, setCoffeeMessage] = useState(false);

  const featuredProject = projectsData[0];
  const cameraScale = activeSection === "desk" ? 1 : 1.03;
  const tilts = ["-2.5deg", "1.8deg", "-1.2deg", "2.2deg"];

  return (
    <SceneWrapper $focusMode={focusMode} $lampOn={lampOn}>
      <SubtleHintBar>
        <span>Explore the objects on the desk to discover projects, skills &amp; contact</span>
        <span style={{ color: theme.colors.accent }}>
          {focusMode ? "🎧 FOCUS MODE: ON" : "⌨️ ENTER · ESC · CTRL+K"}
        </span>
      </SubtleHintBar>

      {/* Spacious 2.5D Visual Workspace */}
      <DeskCanvas
        animate={{ scale: cameraScale }}
        transition={{ duration: 0.45, ease: [0.22, 1, 0.36, 1] }}
        aria-label="Interactive developer desk"
      >
        {/* Top-Left: Tactile Sticky Notes */}
        <StickyCluster aria-label="Sticky notes">
          {stickyNotesData.map((note, idx) => (
            <StickyPaper
              key={note.id}
              $tint={note.color}
              $tilt={tilts[idx % tilts.length]}
              onClick={() => onSelectSection(note.target)}
            >
              <div
                style={{
                  fontFamily: theme.fonts.mono,
                  fontSize: "0.65rem",
                  color: note.color,
                  marginBottom: "0.2rem",
                }}
              >
                {note.label}
              </div>
              <div style={{ fontSize: "0.75rem", color: theme.colors.text, lineHeight: 1.35 }}>
                {note.title}
              </div>
            </StickyPaper>
          ))}
        </StickyCluster>

        {/* Top-Center: Physical External Monitor */}
        <MonitorUnit
          onClick={() => onSelectSection("monitor")}
          aria-label="Inspect External Monitor (Skills and Terminal)"
        >
          <HoverLabel>Monitor · Coding Identity</HoverLabel>
          <MonitorBezel>
            <MonitorScreen>
              <div style={{ color: theme.colors.accentBlue }}>const developer = &#123;</div>
              <div style={{ paddingLeft: "0.75rem" }}>
                frontend: [&quot;React&quot;, &quot;JavaScript&quot;, &quot;Bootstrap&quot;],
              </div>
              <div style={{ paddingLeft: "0.75rem" }}>
                backend: [&quot;Node.js&quot;, &quot;Express&quot;, &quot;Laravel&quot;],
              </div>
              <div style={{ paddingLeft: "0.75rem" }}>
                database: [&quot;MongoDB&quot;, &quot;MySQL&quot;],
              </div>
              <div style={{ paddingLeft: "0.75rem" }}>
                mindset: &quot;Build. Learn. Improve.&quot;
              </div>
              <div style={{ color: theme.colors.accentBlue }}>&#125;;</div>
              <div style={{ marginTop: "0.4rem", color: theme.colors.accent }}>
                ✓ Server running &nbsp; ✓ Database connected &nbsp; ✓ API ready
                <Cursor />
              </div>
            </MonitorScreen>
          </MonitorBezel>
          <MonitorStandNeck />
          <MonitorStandBase />
        </MonitorUnit>

        {/* Top-Right: Articulated Desk Lamp */}
        <LampUnit
          $lampOn={lampOn}
          onClick={() => {
            onToggleLamp();
            onSelectSection("contact");
          }}
          aria-label="Desk Lamp — Open Contact Experience"
        >
          <HoverLabel>{lampOn ? "Lamp ON · Contact" : "Click Lamp · Contact"}</HoverLabel>
          <svg width="110" height="86" viewBox="0 0 110 86" fill="none" aria-hidden="true">
            <path d="M84 80H56" stroke="#3A4252" strokeWidth="6" strokeLinecap="round" />
            <path d="M72 78L88 42L56 18" stroke="#4B5565" strokeWidth="4" strokeLinecap="round" strokeLinejoin="round" />
            <path
              d="M36 28C36 18 46 12 58 14L64 26L34 34L36 28Z"
              fill={lampOn ? "#F4C98A" : "#2D3442"}
              stroke="#4B5565"
              strokeWidth="2"
            />
            <circle cx="46" cy="31" r="4" fill={lampOn ? "#FFFBEB" : "#6B7280"} />
          </svg>
          <LampCone $lampOn={lampOn} />
          <span
            style={{
              fontFamily: theme.fonts.mono,
              fontSize: "0.72rem",
              color: theme.colors.warmLight,
              marginTop: "-14px",
            }}
          >
            LET&apos;S BUILD SOMETHING
          </span>
        </LampUnit>

        {/* Mid-Left: Physical Resume File Folder */}
        <FolderUnit
          onClick={() => onSelectSection("resume")}
          aria-label="Open Resume File Folder"
        >
          <HoverLabel>Resume · View / Download</HoverLabel>
          <FolderTab />
          <FolderBody>
            <div style={{ fontFamily: theme.fonts.mono, fontSize: "0.76rem", color: theme.colors.accent }}>
              KAVIYA_RESUME.pdf
            </div>
            <div style={{ fontSize: "0.72rem", color: theme.colors.muted, marginTop: "0.2rem" }}>
              Click to inspect resume
            </div>
          </FolderBody>
        </FolderUnit>

        {/* Center: Physical Laptop */}
        <LaptopUnit
          onClick={() => onSelectSection("laptop")}
          aria-label="Open Laptop Portfolio Explorer"
        >
          <HoverLabel>Laptop · Main Portfolio</HoverLabel>
          <LaptopLid>
            <LaptopDisplay>
              <div style={{ color: theme.colors.accent }}>~/portfolio</div>
              <LaptopFolders>
                <span>📁 about</span>
                <span>📁 skills</span>
                <span>📁 projects</span>
                <span>📁 experience</span>
                <span>📄 resume</span>
                <span>📄 contact</span>
              </LaptopFolders>
            </LaptopDisplay>
          </LaptopLid>
          <LaptopBase />
        </LaptopUnit>

        {/* Mid-Right: Physical Smartphone */}
        <PhoneUnit
          onClick={() => onSelectSection("phone")}
          aria-label="Mobile Phone — Open Mobile Project Preview"
        >
          <HoverLabel>Phone · Mobile Preview</HoverLabel>
          <PhoneBody>
            <PhoneScreen>
              <PhoneNotch />
              <div>
                <div style={{ fontFamily: theme.fonts.mono, fontSize: "0.62rem", color: theme.colors.accent }}>
                  ● NEW PROJECT
                </div>
                <div style={{ fontSize: "0.78rem", fontWeight: 600, color: theme.colors.text, marginTop: "0.2rem" }}>
                  Mobile &amp; Responsive UI
                </div>
              </div>
              <div style={{ fontFamily: theme.fonts.mono, fontSize: "0.62rem", color: theme.colors.muted }}>
                Tap to unlock →
              </div>
            </PhoneScreen>
          </PhoneBody>
        </PhoneUnit>

        {/* Front Desk Row: Headphones, Mechanical Keyboard, Mouse, Coffee Cup, Chair */}
        <DeskFrontRow>
          <InteractiveObject
            onClick={onToggleFocus}
            aria-label="Headphones — Toggle Focus Mode"
            style={{ width: "92px" }}
          >
            <HoverLabel>{focusMode ? "Focus ON" : "Focus Mode"}</HoverLabel>
            <svg width="56" height="52" viewBox="0 0 56 52" fill="none" aria-hidden="true">
              <path
                d="M10 30C10 18.954 18.059 10 28 10C37.941 10 46 18.954 46 30"
                stroke={focusMode ? "#65F6C1" : "#4B5565"}
                strokeWidth="4"
                strokeLinecap="round"
              />
              <rect x="6" y="26" width="9" height="16" rx="4" fill="#252B37" stroke={focusMode ? "#65F6C1" : "#4B5565"} strokeWidth="2" />
              <rect x="41" y="26" width="9" height="16" rx="4" fill="#252B37" stroke={focusMode ? "#65F6C1" : "#4B5565"} strokeWidth="2" />
            </svg>
            <span style={{ fontFamily: theme.fonts.mono, fontSize: "0.66rem", color: focusMode ? theme.colors.accent : theme.colors.muted }}>
              {focusMode ? "FOCUS ON" : "HEADPHONES"}
            </span>
          </InteractiveObject>

          <InteractiveObject
            onClick={() => onSelectSection("experience")}
            aria-label="Chair — Work Identity and Experience"
            style={{ width: "86px" }}
          >
            <HoverLabel>Work Identity</HoverLabel>
            <svg width="54" height="48" viewBox="0 0 54 48" fill="none" aria-hidden="true">
              <rect x="13" y="6" width="28" height="24" rx="7" fill="#202530" stroke="#3A4252" strokeWidth="2" />
              <path d="M18 36H36M27 30V42M19 42H35" stroke="#4B5565" strokeWidth="2.5" strokeLinecap="round" />
            </svg>
            <span style={{ fontFamily: theme.fonts.mono, fontSize: "0.66rem", color: theme.colors.accentBlue }}>
              WORK MODE
            </span>
          </InteractiveObject>

          <KeyboardUnit
            onClick={onOpenQuickNav}
            aria-label="Mechanical Keyboard — Open Quick Navigation"
          >
            <HoverLabel>Keyboard · CTRL+K</HoverLabel>
            <KeyboardDeck>
              <KeyRow>
                <KeyCap $accent />
                <KeyCap />
                <KeyCap />
                <KeyCap />
                <KeyCap />
                <KeyCap />
                <KeyCap />
                <KeyCap />
                <KeyCap />
                <KeyCap />
              </KeyRow>
              <KeyRow>
                <KeyCap $wide={1.4} />
                <KeyCap />
                <KeyCap />
                <KeyCap />
                <KeyCap />
                <KeyCap />
                <KeyCap />
                <KeyCap />
                <KeyCap $wide={1.6} $accent />
              </KeyRow>
              <KeyRow>
                <KeyCap $wide={1.3} />
                <KeyCap />
                <KeyCap $wide={4.5} />
                <KeyCap />
                <KeyCap $wide={1.3} />
              </KeyRow>
            </KeyboardDeck>
          </KeyboardUnit>

          <MouseWrap
            onClick={() => {
              onSelectSection("projects");
              onSelectProject(featuredProject);
            }}
            onDoubleClick={() => {
              onSelectSection("projects");
              onSelectProject(featuredProject);
            }}
            onContextMenu={(e) => {
              e.preventDefault();
              setMouseMenuOpen((prev) => !prev);
            }}
            role="button"
            tabIndex={0}
            aria-label="Mouse — Click to inspect featured project"
          >
            <HoverLabel>CLICK TO INSPECT</HoverLabel>
            <MouseShell />
            <span style={{ fontFamily: theme.fonts.mono, fontSize: "0.66rem", color: theme.colors.muted, marginTop: "4px" }}>
              MOUSE
            </span>

            {mouseMenuOpen && (
              <ContextMenu onClick={(e) => e.stopPropagation()}>
                <button
                  onClick={() => {
                    onSelectSection("projects");
                    onSelectProject(featuredProject);
                    setMouseMenuOpen(false);
                  }}
                >
                  Open Project
                </button>
                <button
                  onClick={() => {
                    onSelectSection("projects");
                    setMouseMenuOpen(false);
                  }}
                >
                  View All Projects
                </button>
                <button
                  onClick={() => {
                    window.open(featuredProject.github, "_blank", "noopener,noreferrer");
                    setMouseMenuOpen(false);
                  }}
                >
                  View Source
                </button>
                <button onClick={() => setMouseMenuOpen(false)}>Close</button>
              </ContextMenu>
            )}
          </MouseWrap>

          <InteractiveObject
            onClick={() => {
              setCoffeeMessage(true);
              window.setTimeout(() => setCoffeeMessage(false), 3200);
            }}
            aria-label="Coffee Cup — Easter Egg"
            style={{ width: "86px" }}
          >
            <HoverLabel>Coffee</HoverLabel>
            <CoffeeMugWrap>
              {coffeeMessage && (
                <>
                  <SteamWrap aria-hidden="true">
                    <span />
                    <span />
                    <span />
                  </SteamWrap>
                  <CoffeeBubble>Powered by curiosity + coffee.</CoffeeBubble>
                </>
              )}
              <Mug />
            </CoffeeMugWrap>
            <span style={{ fontFamily: theme.fonts.mono, fontSize: "0.66rem", color: theme.colors.warmLight, marginTop: "4px" }}>
              COFFEE
            </span>
          </InteractiveObject>
        </DeskFrontRow>
      </DeskCanvas>

      {/* Mobile Interactive Object Cards */}
      <MobileWorkspace aria-label="Mobile workspace navigation">
        <MobileContactBanner onClick={() => onSelectSection("contact")}>
          <span>💡 Let&apos;s Work Together — Contact</span>
          <span>→</span>
        </MobileContactBanner>

        <MobileCard onClick={() => onSelectSection("laptop")}>
          <span style={{ fontFamily: theme.fonts.mono, fontSize: "0.72rem", color: theme.colors.accent }}>
            LAPTOP · ~/portfolio
          </span>
          <strong>Explore Portfolio &amp; Projects</strong>
          <span style={{ fontSize: "0.82rem", color: theme.colors.muted }}>
            About, skills, experience, and full case studies.
          </span>
        </MobileCard>

        <MobileCard onClick={() => onSelectSection("monitor")}>
          <span style={{ fontFamily: theme.fonts.mono, fontSize: "0.72rem", color: theme.colors.accentBlue }}>
            MONITOR · IDE
          </span>
          <strong>Technical Stack &amp; Coding Identity</strong>
          <span style={{ fontSize: "0.82rem", color: theme.colors.muted }}>
            React, Node.js, Express, Laravel, Java, MongoDB &amp; MySQL.
          </span>
        </MobileCard>

        <MobileCard onClick={() => onSelectSection("phone")}>
          <span style={{ fontFamily: theme.fonts.mono, fontSize: "0.72rem", color: theme.colors.accentBlue }}>
            PHONE · MOBILE UI
          </span>
          <strong>Mobile Project Showcase</strong>
        </MobileCard>

        <MobileCard onClick={() => onSelectSection("resume")}>
          <span style={{ fontFamily: theme.fonts.mono, fontSize: "0.72rem", color: theme.colors.muted }}>
            FILE FOLDER · PDF
          </span>
          <strong>KAVIYA_RESUME.pdf</strong>
        </MobileCard>

        <MobileCard onClick={() => onSelectSection("learning")}>
          <span style={{ fontFamily: theme.fonts.mono, fontSize: "0.72rem", color: theme.colors.warmLight }}>
            STICKY NOTES
          </span>
          <strong>Currently Learning &amp; Philosophy</strong>
        </MobileCard>
      </MobileWorkspace>
    </SceneWrapper>
  );
};

export default DeskScene;
