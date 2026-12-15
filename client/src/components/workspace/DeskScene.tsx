import React, { useEffect, useState } from "react";
import styled, { keyframes } from "styled-components";
import { motion, useMotionValue, useReducedMotion, useSpring, useTransform } from "framer-motion";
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

/* --- KEYFRAME ANIMATIONS --- */
const steamRise = keyframes`
  0% { opacity: 0; transform: translateY(4px) translateX(0) scaleX(0.85); }
  35% { opacity: 0.6; transform: translateY(-6px) translateX(2px) scaleX(1.05); }
  70% { opacity: 0.3; transform: translateY(-14px) translateX(-2px) scaleX(0.95); }
  100% { opacity: 0; transform: translateY(-24px) translateX(1px) scaleX(1.15); }
`;

const blink = keyframes`
  0%, 49% { opacity: 1; }
  50%, 100% { opacity: 0; }
`;

const statusPulse = keyframes`
  0%, 100% { opacity: 1; box-shadow: 0 0 0 0 rgba(101, 246, 193, 0.55); }
  50% { opacity: 0.75; box-shadow: 0 0 0 5px rgba(101, 246, 193, 0); }
`;

const lampGlowPulse = keyframes`
  0%, 100% { opacity: 0.92; }
  50% { opacity: 1; }
`;

const sheenSweep = keyframes`
  0%, 75% { transform: translateX(-140%) skewX(-20deg); }
  100% { transform: translateX(240%) skewX(-20deg); }
`;

const soundWave = keyframes`
  0%, 100% { transform: scale(1); opacity: 0.55; }
  50% { transform: scale(1.18); opacity: 0; }
`;

const itemVariants = {
  hidden: { opacity: 0, y: 18, scale: 0.96 },
  visible: (custom: number) => ({
    opacity: 1,
    y: 0,
    scale: 1,
    transition: {
      delay: custom * 0.05,
      duration: 0.5,
      ease: [0.22, 1, 0.36, 1] as [number, number, number, number],
    },
  }),
};

/* --- SCENE & DESK ENVIRONMENT --- */
const SceneWrapper = styled.main<{ $focusMode: boolean; $lampOn: boolean }>`
  min-height: 100vh;
  padding: 4.75rem 2rem 1.5rem;
  position: relative;
  overflow: hidden;
  display: flex;
  flex-direction: column;
  align-items: center;
  justify-content: center;
  perspective: 1400px;
  background: ${(p) =>
    p.$lampOn
      ? `radial-gradient(circle at 78% 20%, rgba(244, 201, 138, 0.24) 0%, transparent 46%),
         radial-gradient(circle at 50% 28%, rgba(110, 168, 254, 0.09) 0%, transparent 52%),
         ${theme.colors.bg}`
      : `radial-gradient(circle at 50% 28%, rgba(110, 168, 254, 0.09) 0%, transparent 52%),
         radial-gradient(circle at 50% 62%, rgba(101, 246, 193, 0.05) 0%, transparent 45%),
         ${theme.colors.bg}`};
  filter: ${(p) => (p.$focusMode ? "brightness(0.84) contrast(1.06)" : "none")};
  transition: filter 0.4s ease, background 0.5s ease;

  @media (max-width: 768px) {
    padding: 6rem 1rem 2rem;
    justify-content: flex-start;
  }
`;

const SubtleHintBar = styled.div`
  width: 100%;
  max-width: 1200px;
  display: flex;
  justify-content: space-between;
  align-items: center;
  margin-bottom: 0.85rem;
  font-family: ${theme.fonts.mono};
  font-size: 0.75rem;
  color: ${theme.colors.muted};

  @media (max-width: 768px) {
    display: none;
  }
`;

const DeskCanvas = styled(motion.section) <{ $lampOn: boolean; $paused: boolean }>`
  width: 100%;
  max-width: 1200px;
  min-height: 635px;
  position: relative;
  border-radius: 22px;
  border: 1px solid rgba(244, 244, 240, 0.09);
  transform-style: preserve-3d;
  background:
    radial-gradient(ellipse 68% 36% at 50% 82%, rgba(14, 17, 23, 0.78) 0%, transparent 72%),
    ${(p) =>
    p.$lampOn
      ? "radial-gradient(circle at 84% 26%, rgba(244, 201, 138, 0.16) 0%, transparent 44%),"
      : ""}
    linear-gradient(
      180deg,
      #0e1117 0%,
      #121620 36%,
      #090b0f 37%,
      #202531 38%,
      #1a1e28 72%,
      #131720 96%,
      #0b0d12 100%
    );
  box-shadow:
    0 34px 90px rgba(0, 0, 0, 0.78),
    inset 0 1px 0 rgba(255, 255, 255, 0.06),
    inset 0 -8px 18px rgba(0, 0, 0, 0.55);
  padding: 1.75rem 2.25rem 1.5rem;
  display: grid;
  grid-template-columns: 245px 1fr 245px;
  grid-template-rows: auto auto auto;
  gap: 1.4rem 2.25rem;
  align-items: center;
  overflow: visible;

  &::before {
    content: "";
    position: absolute;
    inset: 38% 0 0 0;
    border-radius: 0 0 22px 22px;
    background-image: repeating-linear-gradient(
      90deg,
      rgba(255, 255, 255, 0.012) 0px,
      rgba(255, 255, 255, 0.012) 1px,
      transparent 1px,
      transparent 18px
    );
    pointer-events: none;
  }

  &::after {
    content: "";
    position: absolute;
    left: 16px;
    right: 16px;
    bottom: -7px;
    height: 7px;
    border-radius: 0 0 14px 14px;
    background: linear-gradient(180deg, #1b1f29 0%, #090b0f 100%);
    box-shadow: 0 12px 26px rgba(0, 0, 0, 0.7);
    pointer-events: none;
  }

  @media (max-width: 1080px) {
    grid-template-columns: 205px 1fr 205px;
    gap: 1.15rem;
    padding: 1.35rem;
  }

  @media (max-width: 768px) {
    display: none;
  }

  ${(p) =>
    p.$paused &&
    `
    *, *::before, *::after {
      animation-play-state: paused !important;
    }
  `}
`;

const DeskMat = styled.div`
  position: absolute;
  left: 50%;
  bottom: 22px;
  transform: translateX(-50%);
  width: 74%;
  height: 220px;
  border-radius: 14px;
  background: linear-gradient(180deg, rgba(18, 22, 30, 0.84) 0%, rgba(13, 16, 22, 0.94) 100%);
  border: 1px dashed rgba(244, 244, 240, 0.08);
  box-shadow:
    inset 0 2px 12px rgba(0, 0, 0, 0.45),
    0 2px 6px rgba(0, 0, 0, 0.35);
  pointer-events: none;
  z-index: 0;
`;

const HoverLabel = styled.span`
  position: absolute;
  top: -30px;
  left: 50%;
  transform: translateX(-50%) translateY(6px);
  background: rgba(14, 18, 25, 0.95);
  border: 1px solid ${theme.colors.borderHover};
  color: ${theme.colors.accent};
  font-family: ${theme.fonts.mono};
  font-size: 0.68rem;
  padding: 0.22rem 0.6rem;
  border-radius: 999px;
  white-space: nowrap;
  opacity: 0;
  pointer-events: none;
  box-shadow: 0 8px 18px rgba(0, 0, 0, 0.45);
  transition: opacity 0.2s ease, transform 0.2s ease;
  z-index: 30;
`;

const InteractiveObject = styled(motion.button)`
  position: relative;
  z-index: 2;
  display: flex;
  flex-direction: column;
  align-items: center;
  justify-content: center;
  cursor: pointer;

  &:hover ${HoverLabel}, &:focus-visible ${HoverLabel} {
    opacity: 1;
    transform: translateX(-50%) translateY(0);
  }
`;

const InteractiveSurface = styled(motion.div)`
  position: relative;
  z-index: 2;
  display: flex;
  flex-direction: column;
  align-items: center;
  justify-content: center;
  cursor: pointer;

  &:hover ${HoverLabel}, &:focus-visible ${HoverLabel} {
    opacity: 1;
    transform: translateX(-50%) translateY(0);
  }
`;

/* --- 1. CINEMA MONITOR WITH CODE EDITOR --- */
const MonitorUnit = styled(InteractiveObject)`
  grid-column: 2;
  grid-row: 1;
  justify-self: center;
  width: 100%;
  max-width: 495px;
`;

const MonitorBezel = styled.div`
  width: 100%;
  background: linear-gradient(160deg, #1a1f28 0%, #090b0f 100%);
  border: 2px solid #353d4d;
  border-bottom-width: 10px;
  border-bottom-color: #1c212b;
  border-radius: 12px;
  padding: 0.6rem 0.6rem 0.5rem;
  box-shadow:
    0 22px 45px rgba(0, 0, 0, 0.72),
    inset 0 1px 0 rgba(255, 255, 255, 0.12),
    ${theme.shadows.glowBlue};
  position: relative;

  &::before {
    content: "";
    position: absolute;
    top: 3px;
    left: 50%;
    transform: translateX(-50%);
    width: 5px;
    height: 5px;
    border-radius: 50%;
    background: #10141c;
    border: 1px solid #3c4658;
  }

  &::after {
    content: "";
    position: absolute;
    bottom: -7px;
    right: 18px;
    width: 5px;
    height: 5px;
    border-radius: 50%;
    background: ${theme.colors.accent};
    box-shadow: 0 0 8px ${theme.colors.accent};
  }
`;

const MonitorScreen = styled.div`
  position: relative;
  overflow: hidden;
  background: linear-gradient(145deg, #0d1118 0%, #090c11 100%);
  border-radius: 5px;
  text-align: left;
  font-family: ${theme.fonts.mono};
  font-size: 0.72rem;
  line-height: 1.55;
  color: ${theme.colors.text};
  border: 1px solid rgba(110, 168, 254, 0.24);
  box-shadow: inset 0 0 24px rgba(0, 0, 0, 0.65);

  &::after {
    content: "";
    position: absolute;
    inset: 0;
    background: linear-gradient(
      115deg,
      rgba(255, 255, 255, 0.045) 0%,
      rgba(255, 255, 255, 0.01) 36%,
      transparent 38%
    );
    pointer-events: none;
  }
`;

const EditorTabBar = styled.div`
  display: flex;
  align-items: center;
  justify-content: space-between;
  padding: 0.38rem 0.75rem;
  background: #121722;
  border-bottom: 1px solid rgba(255, 255, 255, 0.06);
  font-size: 0.65rem;
  color: ${theme.colors.muted};
`;

const EditorBody = styled.div`
  padding: 0.65rem 0.85rem 0.75rem;
`;

const CodeLine = styled.div`
  display: flex;
  gap: 0.65rem;
`;

const LineNum = styled.span`
  color: rgba(156, 163, 175, 0.35);
  user-select: none;
  min-width: 14px;
`;

const MonitorStandNeck = styled.div`
  width: 58px;
  height: 24px;
  background: linear-gradient(90deg, #1d222c 0%, #374050 48%, #1d222c 100%);
  border-left: 1px solid rgba(255, 255, 255, 0.06);
  border-right: 1px solid rgba(0, 0, 0, 0.5);
  position: relative;

  &::after {
    content: "";
    position: absolute;
    top: 5px;
    left: 50%;
    transform: translateX(-50%);
    width: 14px;
    height: 11px;
    border-radius: 99px;
    background: #0d1016;
    border: 1px solid rgba(255, 255, 255, 0.08);
  }
`;

const MonitorStandBase = styled.div`
  width: 162px;
  height: 10px;
  background: linear-gradient(180deg, #3c4556 0%, #202530 100%);
  border-radius: 6px 6px 10px 10px;
  border-top: 1px solid rgba(255, 255, 255, 0.14);
  box-shadow: 0 10px 18px rgba(0, 0, 0, 0.65);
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

/* --- 2. REALISTIC LAPTOP WITH PROJECT EXPLORER --- */
const LaptopUnit = styled(InteractiveSurface)`
  grid-column: 2;
  grid-row: 2;
  justify-self: center;
  width: 100%;
  max-width: 410px;
`;

const LaptopLid = styled.div`
  width: 90%;
  background: linear-gradient(160deg, #1b2029 0%, #0b0d12 100%);
  border: 2.5px solid #3a4252;
  border-bottom: none;
  border-radius: 12px 12px 0 0;
  padding: 0.58rem 0.58rem 0.45rem;
  box-shadow:
    inset 0 1px 0 rgba(255, 255, 255, 0.14),
    0 -4px 28px rgba(101, 246, 193, 0.12);
  position: relative;

  &::before {
    content: "";
    position: absolute;
    top: 3px;
    left: 50%;
    transform: translateX(-50%);
    width: 4px;
    height: 4px;
    border-radius: 50%;
    background: #222936;
  }
`;

const LaptopDisplay = styled.div`
  position: relative;
  overflow: hidden;
  background: linear-gradient(155deg, #10161f 0%, #0c1016 100%);
  border-radius: 5px;
  padding: 0.6rem 0.72rem;
  text-align: left;
  font-family: ${theme.fonts.mono};
  font-size: 0.71rem;
  border: 1px solid rgba(101, 246, 193, 0.25);

  &::after {
    content: "";
    position: absolute;
    inset: 0;
    background: linear-gradient(120deg, rgba(255, 255, 255, 0.04) 0%, transparent 40%);
    pointer-events: none;
  }
`;

const LaptopProjectGrid = styled.div`
  display: grid;
  grid-template-columns: repeat(2, 1fr);
  gap: 0.38rem;
  margin-top: 0.45rem;
`;

const LaptopProjectChip = styled.div`
  background: rgba(255, 255, 255, 0.045);
  border: 1px solid rgba(255, 255, 255, 0.07);
  border-radius: 5px;
  padding: 0.28rem 0.45rem;
  font-size: 0.67rem;
  color: ${theme.colors.text};
  display: flex;
  justify-content: space-between;
  align-items: center;
  gap: 0.35rem;
  transition: background 0.2s ease, border-color 0.2s ease, color 0.2s ease;

  &:hover {
    background: rgba(101, 246, 193, 0.14);
    border-color: rgba(101, 246, 193, 0.42);
    color: ${theme.colors.accent};
  }
`;

const LaptopDeck = styled.div`
  width: 98%;
  height: 16px;
  background: linear-gradient(180deg, #3e4656 0%, #2a303d 100%);
  clip-path: polygon(3% 0%, 97% 0%, 100% 100%, 0% 100%);
  display: flex;
  flex-direction: column;
  align-items: center;
  justify-content: center;
  gap: 2px;
  padding: 2px 24px;
  border-top: 1px solid rgba(255, 255, 255, 0.14);
`;

const LaptopKeyStrip = styled.div`
  width: 78%;
  height: 4px;
  border-radius: 2px;
  background: repeating-linear-gradient(
    90deg,
    #141820 0px,
    #141820 10px,
    transparent 10px,
    transparent 13px
  );
  opacity: 0.85;
`;

const LaptopTrackpad = styled.div`
  width: 26%;
  height: 4px;
  border-radius: 2px;
  background: rgba(16, 20, 27, 0.55);
  border: 1px solid rgba(255, 255, 255, 0.08);
`;

const LaptopBase = styled.div`
  width: 100%;
  height: 9px;
  background: linear-gradient(180deg, #363e4d 0%, #1d222c 100%);
  border-radius: 2px 2px 10px 10px;
  position: relative;
  box-shadow: 0 14px 26px rgba(0, 0, 0, 0.72);

  &::after {
    content: "";
    position: absolute;
    top: 0;
    left: 50%;
    transform: translateX(-50%);
    width: 52px;
    height: 4px;
    border-radius: 0 0 6px 6px;
    background: #171b23;
  }
`;

/* --- 3. REALISTIC PAPER STICKY NOTES --- */
const StickyCluster = styled(motion.div)`
  grid-column: 1;
  grid-row: 1;
  display: grid;
  grid-template-columns: 1fr 1fr;
  gap: 0.8rem;
  align-self: start;
  z-index: 2;
`;

const StickyPaper = styled(motion.button) <{ $tint: string; $tilt: string }>`
  position: relative;
  text-align: left;
  background: linear-gradient(165deg, #232834 0%, #191d26 100%);
  border: 1px solid rgba(255, 255, 255, 0.09);
  border-top: 5px solid ${(p) => p.$tint};
  border-radius: 3px 3px 12px 3px;
  padding: 0.7rem 0.65rem 0.75rem;
  transform: rotate(${(p) => p.$tilt});
  box-shadow:
    0 10px 18px rgba(0, 0, 0, 0.45),
    inset 0 8px 12px rgba(255, 255, 255, 0.02);
  cursor: pointer;

  &::before {
    content: "";
    position: absolute;
    top: -7px;
    left: 50%;
    transform: translateX(-50%);
    width: 8px;
    height: 8px;
    border-radius: 50%;
    background: radial-gradient(circle at 30% 30%, #ffffff, ${(p) => p.$tint});
    box-shadow: 0 2px 4px rgba(0, 0, 0, 0.6);
  }

  &::after {
    content: "";
    position: absolute;
    right: 3px;
    bottom: 2px;
    width: 14px;
    height: 14px;
    background: linear-gradient(135deg, transparent 50%, rgba(255, 255, 255, 0.07) 50%);
    border-radius: 0 0 8px 0;
    pointer-events: none;
  }
`;

/* --- 4. REALISTIC RESUME FILE FOLDER --- */
const FolderUnit = styled(InteractiveObject)`
  grid-column: 1;
  grid-row: 2;
  justify-self: start;
  align-self: center;
  width: 200px;
`;

const FolderTab = styled.div`
  align-self: flex-start;
  margin-left: 10px;
  width: 78px;
  height: 13px;
  background: linear-gradient(180deg, #353d4d 0%, #29303d 100%);
  border-radius: 6px 6px 0 0;
  border: 1px solid rgba(244, 244, 240, 0.14);
  border-bottom: none;
`;

const FolderPaperPeek = styled.div`
  position: absolute;
  top: -7px;
  right: 14px;
  width: 112px;
  height: 22px;
  background: linear-gradient(180deg, #f3f3ee 0%, #d5d7d0 100%);
  border-radius: 3px 3px 0 0;
  box-shadow: 0 -2px 8px rgba(0, 0, 0, 0.35);
  transition: transform 0.28s cubic-bezier(0.22, 1, 0.36, 1);
  z-index: 0;

  &::before {
    content: "";
    position: absolute;
    top: 5px;
    left: 10px;
    right: 14px;
    height: 2px;
    background: rgba(20, 24, 32, 0.32);
    box-shadow: 0 5px 0 rgba(20, 24, 32, 0.22);
  }

  ${FolderUnit}:hover & {
    transform: translateY(-7px) rotate(1.5deg);
  }
`;

const FolderBody = styled.div`
  width: 100%;
  background: linear-gradient(160deg, #2d3443 0%, #1e232e 100%);
  border: 1px solid rgba(244, 244, 240, 0.15);
  border-top: 1px solid rgba(255, 255, 255, 0.2);
  border-radius: 4px 10px 10px 10px;
  padding: 0.9rem 1rem;
  text-align: left;
  box-shadow:
    0 16px 28px rgba(0, 0, 0, 0.58),
    inset 0 1px 0 rgba(255, 255, 255, 0.08);
  position: relative;
  z-index: 1;

  &::after {
    content: "";
    position: absolute;
    left: 12px;
    right: 12px;
    bottom: 8px;
    height: 1px;
    background: rgba(255, 255, 255, 0.06);
  }
`;

/* --- 5. REALISTIC ARTICULATED DESK LAMP --- */
const LampUnit = styled(InteractiveObject) <{ $lampOn: boolean }>`
  grid-column: 3;
  grid-row: 1;
  justify-self: end;
  align-self: start;
  width: 190px;
`;

const LampCone = styled.div<{ $lampOn: boolean }>`
  width: 165px;
  height: 76px;
  background: radial-gradient(
    ellipse at 45% 0%,
    rgba(244, 201, 138, ${(p) => (p.$lampOn ? "0.45" : "0.06")}) 0%,
    rgba(244, 201, 138, ${(p) => (p.$lampOn ? "0.14" : "0")}) 45%,
    transparent 76%
  );
  margin-top: -12px;
  pointer-events: none;
  transition: background 0.35s ease;
  animation: ${lampGlowPulse} 3.5s ease-in-out infinite;
`;

/* --- 6. REALISTIC SMARTPHONE WITH PROJECT SCREENSHOT --- */
const PhoneUnit = styled(InteractiveObject)`
  grid-column: 3;
  grid-row: 2;
  justify-self: center;
  width: 138px;
`;

const PhoneBody = styled.div`
  width: 100%;
  background: linear-gradient(145deg, #2b3240 0%, #0e1117 100%);
  border: 2px solid #414a5c;
  border-radius: 24px;
  padding: 0.42rem;
  box-shadow:
    0 18px 34px rgba(0, 0, 0, 0.68),
    inset 0 1px 0 rgba(255, 255, 255, 0.18),
    ${theme.shadows.glowBlue};
  position: relative;

  &::after {
    content: "";
    position: absolute;
    right: -4px;
    top: 46px;
    width: 3px;
    height: 22px;
    border-radius: 0 3px 3px 0;
    background: #4b5567;
  }

  &::before {
    content: "";
    position: absolute;
    left: -4px;
    top: 40px;
    width: 3px;
    height: 16px;
    border-radius: 3px 0 0 3px;
    background: #4b5567;
    box-shadow: 0 22px 0 #4b5567;
  }
`;

const PhoneScreen = styled.div`
  position: relative;
  overflow: hidden;
  background: linear-gradient(165deg, #161f2c 0%, #0d1117 100%);
  border-radius: 18px;
  padding: 0.5rem 0.5rem 0.65rem;
  text-align: left;
  min-height: 158px;
  display: flex;
  flex-direction: column;
  justify-content: space-between;
  border: 1px solid rgba(255, 255, 255, 0.08);

  &::after {
    content: "";
    position: absolute;
    top: 0;
    left: 0;
    width: 45%;
    height: 100%;
    background: linear-gradient(90deg, transparent, rgba(255, 255, 255, 0.07), transparent);
    animation: ${sheenSweep} 5.5s ease-in-out infinite;
    pointer-events: none;
  }
`;

const PhoneNotch = styled.div`
  width: 40px;
  height: 7px;
  border-radius: 99px;
  background: #07090d;
  border: 1px solid rgba(255, 255, 255, 0.08);
  margin: 0 auto 0.35rem;
`;

const PhonePreviewImg = styled.img`
  width: 100%;
  height: 62px;
  object-fit: cover;
  border-radius: 7px;
  border: 1px solid rgba(255, 255, 255, 0.1);
  margin: 0.3rem 0;
`;

const LiveDot = styled.span`
  display: inline-block;
  width: 6px;
  height: 6px;
  border-radius: 50%;
  background: ${theme.colors.accent};
  margin-right: 4px;
  animation: ${statusPulse} 2.2s infinite;
`;

/* --- 7. BOTTOM DESK ROW (Headphones, Keyboard, Mouse, Coffee) --- */
const DeskFrontRow = styled.div`
  grid-column: 1 / -1;
  grid-row: 3;
  display: flex;
  align-items: flex-end;
  justify-content: space-between;
  gap: 1.5rem;
  padding-top: 0.35rem;
  position: relative;
  z-index: 2;
`;

const HeadphonePulse = styled.span`
  position: absolute;
  top: 6px;
  width: 52px;
  height: 44px;
  border-radius: 50%;
  border: 1.5px solid ${theme.colors.accent};
  animation: ${soundWave} 2s ease-out infinite;
  pointer-events: none;
`;

const KeyboardUnit = styled(InteractiveObject)`
  flex: 1;
  max-width: 355px;
`;

const KeyboardCable = styled.div`
  width: 3px;
  height: 16px;
  background: linear-gradient(180deg, #1b2029, #3b4454);
  margin-bottom: -2px;
  border-radius: 2px;
`;

const KeyboardDeck = styled.div`
  width: 100%;
  background: linear-gradient(180deg, #272d3a 0%, #171b24 100%);
  border: 1.5px solid #3c4557;
  border-bottom-width: 4px;
  border-bottom-color: #12151c;
  border-radius: 10px;
  padding: 0.55rem 0.65rem 0.6rem;
  box-shadow:
    0 14px 26px rgba(0, 0, 0, 0.65),
    inset 0 1px 0 rgba(255, 255, 255, 0.14),
    0 0 22px rgba(101, 246, 193, 0.09);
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
  height: 12px;
  border-radius: 3px;
  background: ${(p) =>
    p.$accent
      ? "linear-gradient(180deg, rgba(101, 246, 193, 0.65) 0%, rgba(101, 246, 193, 0.36) 100%)"
      : "linear-gradient(180deg, #323948 0%, #232833 100%)"};
  border-top: 1px solid rgba(255, 255, 255, 0.16);
  border-bottom: 2.5px solid rgba(0, 0, 0, 0.65);
  box-shadow: 0 2px 3px rgba(0, 0, 0, 0.35);
  transition: transform 0.12s ease;

  ${KeyboardUnit}:hover & {
    transform: translateY(0.5px);
  }
`;

const MousePad = styled.div`
  padding: 8px 12px;
  border-radius: 14px;
  background: rgba(15, 18, 25, 0.85);
  border: 1px dashed rgba(255, 255, 255, 0.09);
  box-shadow: inset 0 2px 8px rgba(0, 0, 0, 0.5);
  display: flex;
  align-items: center;
  justify-content: center;
`;

const MouseWrap = styled(motion.div)`
  position: relative;
  display: flex;
  flex-direction: column;
  align-items: center;
  cursor: pointer;

  &:hover ${HoverLabel} {
    opacity: 1;
    transform: translateX(-50%) translateY(0);
  }
`;

const MouseShell = styled.div`
  width: 46px;
  height: 70px;
  background: linear-gradient(180deg, #353d4d 0%, #1c212b 100%);
  border: 1.5px solid #475266;
  border-radius: 22px 22px 19px 19px;
  box-shadow:
    0 12px 22px rgba(0, 0, 0, 0.68),
    inset 0 1px 0 rgba(255, 255, 255, 0.18);
  position: relative;

  &::before {
    content: "";
    position: absolute;
    top: 11px;
    left: 50%;
    transform: translateX(-50%);
    width: 5px;
    height: 13px;
    border-radius: 99px;
    background: ${theme.colors.accent};
    box-shadow: 0 0 8px rgba(101, 246, 193, 0.55);
  }

  &::after {
    content: "";
    position: absolute;
    top: 28px;
    left: 6px;
    right: 6px;
    height: 1px;
    background: rgba(0, 0, 0, 0.45);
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
  justify-content: center;
  padding: 6px;
  border-radius: 50%;
  background: radial-gradient(circle, #382c24 0%, #241c17 100%);
  border: 1px solid rgba(244, 201, 138, 0.18);
  box-shadow: 0 8px 16px rgba(0, 0, 0, 0.55);
`;

const Mug = styled.div`
  width: 46px;
  height: 46px;
  border-radius: 50%;
  background: linear-gradient(145deg, #323947 0%, #20252f 100%);
  border: 3px solid #485266;
  display: flex;
  align-items: center;
  justify-content: center;
  box-shadow:
    inset 0 2px 5px rgba(0, 0, 0, 0.6),
    0 6px 14px rgba(0, 0, 0, 0.5);
  position: relative;

  &::before {
    content: "";
    width: 31px;
    height: 31px;
    border-radius: 50%;
    background: radial-gradient(circle at 38% 38%, #a67b5b 0%, #6f4e37 35%, #342014 82%);
  }

  &::after {
    content: "";
    position: absolute;
    right: -13px;
    width: 12px;
    height: 17px;
    border: 3px solid #485266;
    border-left: none;
    border-radius: 0 9px 9px 0;
    box-shadow: 2px 2px 6px rgba(0, 0, 0, 0.4);
  }
`;

const SteamWrap = styled.div<{ $active?: boolean }>`
  position: absolute;
  top: -22px;
  left: 50%;
  transform: translateX(-50%);
  display: flex;
  gap: 5px;
  pointer-events: none;
  opacity: ${(p) => (p.$active ? 1 : 0.45)};
  transition: opacity 0.3s ease;

  span {
    width: 3px;
    height: 15px;
    border-radius: 99px;
    background: ${theme.colors.warmLight};
    filter: blur(0.6px);
    animation: ${steamRise} 2.2s infinite ease-in-out;
  }
  span:nth-child(2) {
    animation-delay: 0.5s;
    height: 18px;
  }
  span:nth-child(3) {
    animation-delay: 1s;
  }
`;

const CoffeeBubble = styled(motion.div)`
  position: absolute;
  bottom: 125%;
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
  z-index: 35;
`;

/* --- MOBILE WORKSPACE --- */
const MobileWorkspace = styled.section`
  display: none;
  width: 100%;
  max-width: 520px;
  flex-direction: column;
  gap: 0.75rem;

  @media (max-width: 768px) {
    display: flex;
  }
`;

const MobileDeskSurface = styled.div<{ $lampOn: boolean }>`
  width: 100%;
  border-radius: 18px;
  border: 1px solid rgba(244, 244, 240, 0.09);
  padding: 0.9rem 0.75rem 0.85rem;
  display: flex;
  flex-direction: column;
  gap: 0.95rem;
  position: relative;
  overflow: hidden;
  background:
    ${(p) =>
      p.$lampOn
        ? "radial-gradient(circle at 82% 16%, rgba(244, 201, 138, 0.2) 0%, transparent 45%),"
        : ""}
    linear-gradient(
      180deg,
      #0e1117 0%,
      #121620 30%,
      #090b0f 31%,
      #202531 32%,
      #181c26 75%,
      #11151d 100%
    );
  box-shadow: 0 24px 60px rgba(0, 0, 0, 0.7), inset 0 1px 0 rgba(255, 255, 255, 0.06);
`;

const MobileDeskRow = styled.div`
  display: flex;
  align-items: center;
  justify-content: space-between;
  gap: 0.65rem;
  width: 100%;
`;

const MobileStickyGrid = styled(motion.div)`
  display: grid;
  grid-template-columns: 1fr 1fr;
  gap: 0.4rem;
  flex: 1;
`;

const MobileSticky = styled(motion.button)<{ $tint: string; $tilt: string }>`
  text-align: left;
  background: linear-gradient(165deg, #232834 0%, #191d26 100%);
  border: 1px solid rgba(255, 255, 255, 0.09);
  border-top: 3px solid ${(p) => p.$tint};
  border-radius: 3px 3px 8px 3px;
  padding: 0.38rem 0.42rem;
  transform: rotate(${(p) => p.$tilt});
  box-shadow: 0 6px 12px rgba(0, 0, 0, 0.4);
  font-size: 0.62rem;
  line-height: 1.25;
  color: ${theme.colors.text};
`;

const TERMINAL_STATUS = "✓ Server running  ✓ Database connected  ✓ API ready";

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
  const [typedLength, setTypedLength] = useState(0);
  const prefersReducedMotion = useReducedMotion();

  const pointerX = useMotionValue(0);
  const pointerY = useMotionValue(0);
  const smoothX = useSpring(pointerX, { stiffness: 120, damping: 24 });
  const smoothY = useSpring(pointerY, { stiffness: 120, damping: 24 });
  const rotateY = useTransform(smoothX, [-0.5, 0.5], [-1.8, 1.8]);
  const rotateX = useTransform(smoothY, [-0.5, 0.5], [1.4, -1.4]);

  useEffect(() => {
    if (prefersReducedMotion) {
      setTypedLength(TERMINAL_STATUS.length);
      return;
    }
    let idx = 0;
    const timer = window.setInterval(() => {
      idx += 1;
      setTypedLength(idx);
      if (idx >= TERMINAL_STATUS.length) {
        window.clearInterval(timer);
      }
    }, 32);
    return () => window.clearInterval(timer);
  }, [prefersReducedMotion]);

  const featuredProject = projectsData[0];
  const mobilePreviewProject =
    projectsData.find((p) => p.previewDevice === "phone") || projectsData[0];
  const laptopProjects = projectsData.slice(0, 4);
  const cameraScale = activeSection === "desk" ? 1 : 1.03;
  const tilts = ["-2.8deg", "2.1deg", "-1.4deg", "2.4deg"];

  const handleMouseMove = (e: React.MouseEvent<HTMLElement>) => {
    if (prefersReducedMotion) return;
    const rect = e.currentTarget.getBoundingClientRect();
    pointerX.set((e.clientX - rect.left) / rect.width - 0.5);
    pointerY.set((e.clientY - rect.top) / rect.height - 0.5);
  };

  const handleMouseLeave = () => {
    pointerX.set(0);
    pointerY.set(0);
  };

  return (
    <SceneWrapper
      $focusMode={focusMode}
      $lampOn={lampOn}
      onMouseMove={handleMouseMove}
      onMouseLeave={handleMouseLeave}
    >
      <SubtleHintBar>
        <span>Explore the objects on the desk to inspect projects, skills &amp; contact</span>
        <span style={{ color: theme.colors.accent }}>
          {focusMode ? "FOCUS MODE: ON" : "ENTER · ESC · CTRL+K"}
        </span>
      </SubtleHintBar>

      {/* Spacious 2.5D Visual Workspace with Subtle Mouse Parallax */}
      <DeskCanvas
        $lampOn={lampOn}
        $paused={activeSection !== "desk"}
        style={prefersReducedMotion ? undefined : { rotateX, rotateY }}
        animate={{ scale: cameraScale }}
        transition={{ duration: 0.45, ease: [0.22, 1, 0.36, 1] }}
        aria-label="Interactive developer desk"
      >
        <DeskMat aria-hidden="true" />

        {/* Top-Left: Meaningful Developer Sticky Notes */}
        <StickyCluster
          aria-label="Sticky notes"
          initial="hidden"
          animate="visible"
          variants={itemVariants}
          custom={0}
        >
          {stickyNotesData.map((note, idx) => (
            <StickyPaper
              key={note.id}
              $tint={note.color}
              $tilt={tilts[idx % tilts.length]}
              onClick={() => onSelectSection(note.target)}
              whileHover={{ rotate: 0, y: -6, scale: 1.05 }}
              whileTap={{ scale: 0.97 }}
              transition={{ type: "spring", stiffness: 320, damping: 20 }}
            >
              <div
                style={{
                  fontFamily: theme.fonts.mono,
                  fontSize: "0.62rem",
                  color: note.color,
                  marginBottom: "0.22rem",
                }}
              >
                {note.label}
              </div>
              <div style={{ fontSize: "0.75rem", fontWeight: 500, color: theme.colors.text, lineHeight: 1.35 }}>
                {note.title}
              </div>
            </StickyPaper>
          ))}
        </StickyCluster>

        {/* Top-Center: Realistic Cinema Monitor with Syntax-Highlighted Code Editor */}
        <MonitorUnit
          onClick={() => onSelectSection("monitor")}
          aria-label="Inspect External Monitor (Skills and Terminal)"
          initial="hidden"
          animate="visible"
          variants={itemVariants}
          custom={1}
          whileHover={{ y: -5, scale: 1.015 }}
          whileTap={{ scale: 0.99 }}
          transition={{ type: "spring", stiffness: 280, damping: 22 }}
        >
          <HoverLabel>Monitor · Coding Identity</HoverLabel>
          <MonitorBezel>
            <MonitorScreen>
              <EditorTabBar>
                <span style={{ color: theme.colors.accentBlue }}>developer.config.ts</span>
                <span style={{ color: theme.colors.accent }}>● TypeScript</span>
              </EditorTabBar>
              <EditorBody>
                <CodeLine>
                  <LineNum>01</LineNum>
                  <span>
                    <span style={{ color: "#C792EA" }}>const</span>{" "}
                    <span style={{ color: theme.colors.accentBlue }}>developer</span> = &#123;
                  </span>
                </CodeLine>
                <CodeLine>
                  <LineNum>02</LineNum>
                  <span style={{ paddingLeft: "0.75rem" }}>
                    <span style={{ color: theme.colors.muted }}>frontend:</span> [
                    <span style={{ color: theme.colors.warmLight }}>&quot;React&quot;</span>,{" "}
                    <span style={{ color: theme.colors.warmLight }}>&quot;TypeScript&quot;</span>],
                  </span>
                </CodeLine>
                <CodeLine>
                  <LineNum>03</LineNum>
                  <span style={{ paddingLeft: "0.75rem" }}>
                    <span style={{ color: theme.colors.muted }}>backend:</span> [
                    <span style={{ color: theme.colors.warmLight }}>&quot;Node.js&quot;</span>,{" "}
                    <span style={{ color: theme.colors.warmLight }}>&quot;Laravel&quot;</span>],
                  </span>
                </CodeLine>
                <CodeLine>
                  <LineNum>04</LineNum>
                  <span style={{ paddingLeft: "0.75rem" }}>
                    <span style={{ color: theme.colors.muted }}>database:</span> [
                    <span style={{ color: theme.colors.warmLight }}>&quot;MySQL&quot;</span>,{" "}
                    <span style={{ color: theme.colors.warmLight }}>&quot;MongoDB&quot;</span>],
                  </span>
                </CodeLine>
                <CodeLine>
                  <LineNum>05</LineNum>
                  <span style={{ paddingLeft: "0.75rem" }}>
                    <span style={{ color: theme.colors.muted }}>mindset:</span>{" "}
                    <span style={{ color: theme.colors.accent }}>&quot;Build. Learn. Improve.&quot;</span>
                  </span>
                </CodeLine>
                <CodeLine>
                  <LineNum>06</LineNum>
                  <span>&#125;;</span>
                </CodeLine>
                <div style={{ marginTop: "0.45rem", color: theme.colors.accent, fontSize: "0.69rem" }}>
                  {TERMINAL_STATUS.slice(0, typedLength)}
                  <Cursor />
                </div>
              </EditorBody>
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
          initial="hidden"
          animate="visible"
          variants={itemVariants}
          custom={2}
          whileHover={{ y: -4, rotate: -1.5 }}
          whileTap={{ scale: 0.97 }}
          transition={{ type: "spring", stiffness: 260, damping: 18 }}
        >
          <HoverLabel>{lampOn ? "Lamp ON · Contact" : "Click Lamp · Contact"}</HoverLabel>
          <svg width="132" height="96" viewBox="0 0 132 96" fill="none" aria-hidden="true">
            <ellipse cx="96" cy="88" rx="22" ry="5" fill="#171C24" />
            <path d="M78 86C78 81 86 78 96 78C106 78 114 81 114 86Z" fill="#3B4354" stroke="#576278" strokeWidth="1.5" />
            <path d="M96 79L114 48L72 22" stroke="#4D576B" strokeWidth="4.5" strokeLinecap="round" strokeLinejoin="round" />
            <path d="M96 79L114 48L72 22" stroke="#7A869E" strokeWidth="1.2" strokeLinecap="round" strokeLinejoin="round" opacity="0.5" />
            <circle cx="114" cy="48" r="4" fill="#D4A662" stroke="#222733" strokeWidth="1.5" />
            <circle cx="96" cy="79" r="3.5" fill="#D4A662" />
            <circle cx="72" cy="22" r="3.5" fill="#D4A662" />
            <path
              d="M42 36C42 22 54 15 68 18L76 32L38 43L42 36Z"
              fill={lampOn ? "#E8BA78" : "#2D3442"}
              stroke="#5A667D"
              strokeWidth="2"
            />
            <circle cx="54" cy="40" r="5.5" fill={lampOn ? "#FFFBEB" : "#6B7280"} />
          </svg>
          <LampCone $lampOn={lampOn} />
          <span
            style={{
              fontFamily: theme.fonts.mono,
              fontSize: "0.72rem",
              color: theme.colors.warmLight,
              marginTop: "-18px",
            }}
          >
            LET&apos;S BUILD SOMETHING
          </span>
        </LampUnit>

        {/* Mid-Left: Physical Resume File Folder */}
        <FolderUnit
          onClick={() => onSelectSection("resume")}
          aria-label="Open Resume File Folder"
          initial="hidden"
          animate="visible"
          variants={itemVariants}
          custom={3}
          whileHover={{ y: -5, rotate: -1 }}
          whileTap={{ scale: 0.98 }}
          transition={{ type: "spring", stiffness: 280, damping: 20 }}
        >
          <HoverLabel>Resume · View / Download</HoverLabel>
          <FolderTab />
          <div style={{ position: "relative", width: "100%" }}>
            <FolderPaperPeek />
            <FolderBody>
              <div style={{ fontFamily: theme.fonts.mono, fontSize: "0.76rem", color: theme.colors.accent }}>
                KAVIYA_RESUME.pdf
              </div>
              <div style={{ fontSize: "0.72rem", color: theme.colors.muted, marginTop: "0.2rem" }}>
                Click to inspect resume
              </div>
            </FolderBody>
          </div>
        </FolderUnit>

        {/* Center: Realistic Laptop with Live Project Explorer */}
        <LaptopUnit
          role="button"
          tabIndex={0}
          onClick={() => onSelectSection("laptop")}
          onKeyDown={(e) => {
            if (e.key === "Enter" || e.key === " ") {
              e.preventDefault();
              onSelectSection("laptop");
            }
          }}
          aria-label="Open Laptop Portfolio Explorer"
          initial="hidden"
          animate="visible"
          variants={itemVariants}
          custom={4}
          whileHover={{ y: -5, scale: 1.015 }}
          whileTap={{ scale: 0.99 }}
          transition={{ type: "spring", stiffness: 280, damping: 22 }}
        >
          <HoverLabel>Laptop · Project Explorer</HoverLabel>
          <LaptopLid>
            <LaptopDisplay>
              <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center" }}>
                <span style={{ color: theme.colors.accent }}>~/portfolio/projects</span>
                <span style={{ color: theme.colors.muted, fontSize: "0.62rem" }}>{projectsData.length} repos</span>
              </div>
              <LaptopProjectGrid>
                {laptopProjects.map((proj) => (
                  <LaptopProjectChip
                    key={proj.id}
                    role="button"
                    tabIndex={0}
                    onClick={(e) => {
                      e.stopPropagation();
                      onSelectSection("projects");
                      onSelectProject(proj);
                    }}
                    onKeyDown={(e) => {
                      if (e.key === "Enter" || e.key === " ") {
                        e.preventDefault();
                        e.stopPropagation();
                        onSelectSection("projects");
                        onSelectProject(proj);
                      }
                    }}
                  >
                    <span style={{ overflow: "hidden", textOverflow: "ellipsis", whiteSpace: "nowrap" }}>
                      {proj.title}
                    </span>
                    <span style={{ color: theme.colors.accentBlue, fontSize: "0.6rem" }}>→</span>
                  </LaptopProjectChip>
                ))}
              </LaptopProjectGrid>
            </LaptopDisplay>
          </LaptopLid>
          <LaptopDeck>
            <LaptopKeyStrip />
            <LaptopTrackpad />
          </LaptopDeck>
          <LaptopBase />
        </LaptopUnit>

        {/* Mid-Right: Realistic 3D Smartphone with Actual Project Preview */}
        <PhoneUnit
          onClick={() => onSelectSection("phone")}
          aria-label="Mobile Phone — Open Mobile Project Preview"
          initial="hidden"
          animate="visible"
          variants={itemVariants}
          custom={5}
          whileHover={{ y: -6, rotate: 2.5, scale: 1.02 }}
          whileTap={{ scale: 0.97 }}
          transition={{ type: "spring", stiffness: 300, damping: 20 }}
        >
          <HoverLabel>Phone · Mobile Preview</HoverLabel>
          <PhoneBody>
            <PhoneScreen>
              <PhoneNotch />
              <div>
                <div style={{ fontFamily: theme.fonts.mono, fontSize: "0.58rem", color: theme.colors.accent }}>
                  <LiveDot />
                  MOBILE BUILD
                </div>
                <PhonePreviewImg
                  src={mobilePreviewProject.image}
                  alt={mobilePreviewProject.title}
                  loading="lazy"
                  decoding="async"
                />
                <div style={{ fontSize: "0.72rem", fontWeight: 600, color: theme.colors.text }}>
                  {mobilePreviewProject.title}
                </div>
              </div>
              <div style={{ fontFamily: theme.fonts.mono, fontSize: "0.58rem", color: theme.colors.muted, marginTop: "0.2rem" }}>
                Tap to inspect →
              </div>
            </PhoneScreen>
          </PhoneBody>
        </PhoneUnit>

        {/* Front Desk Row: Headphones, Mechanical Keyboard, Mouse, Coffee Cup */}
        <DeskFrontRow>
          <InteractiveObject
            onClick={onToggleFocus}
            aria-label="Headphones — Toggle Focus Mode"
            style={{ width: "96px" }}
            initial="hidden"
            animate="visible"
            variants={itemVariants}
            custom={6}
            whileHover={{ y: -5, rotate: -3 }}
            whileTap={{ scale: 0.95 }}
          >
            <HoverLabel>{focusMode ? "Focus ON" : "Focus Mode"}</HoverLabel>
            {focusMode && <HeadphonePulse />}
            <svg width="64" height="58" viewBox="0 0 64 58" fill="none" aria-hidden="true">
              <path
                d="M12 34C12 20 20.5 10 32 10C43.5 10 52 20 52 34"
                stroke={focusMode ? "#65F6C1" : "#5A657A"}
                strokeWidth="5"
                strokeLinecap="round"
              />
              <path
                d="M17 20C21 13.5 26 10 32 10C38 10 43 13.5 47 20"
                stroke="#2C3342"
                strokeWidth="7"
                strokeLinecap="round"
              />
              <rect x="9" y="25" width="4" height="8" rx="1.5" fill="#8B96AC" />
              <rect x="51" y="25" width="4" height="8" rx="1.5" fill="#8B96AC" />
              <rect x="5" y="29" width="12" height="20" rx="5" fill="#232936" stroke={focusMode ? "#65F6C1" : "#4E596E"} strokeWidth="2" />
              <rect x="47" y="29" width="12" height="20" rx="5" fill="#232936" stroke={focusMode ? "#65F6C1" : "#4E596E"} strokeWidth="2" />
              <rect x="14" y="32" width="3" height="14" rx="1.5" fill="#131720" />
              <rect x="47" y="32" width="3" height="14" rx="1.5" fill="#131720" />
            </svg>
            <span style={{ fontFamily: theme.fonts.mono, fontSize: "0.66rem", color: focusMode ? theme.colors.accent : theme.colors.muted }}>
              {focusMode ? "FOCUS ON" : "HEADPHONES"}
            </span>
          </InteractiveObject>

          <KeyboardUnit
            onClick={onOpenQuickNav}
            aria-label="Mechanical Keyboard — Open Quick Navigation"
            initial="hidden"
            animate="visible"
            variants={itemVariants}
            custom={7}
            whileHover={{ y: -4, scale: 1.02 }}
            whileTap={{ scale: 0.98 }}
          >
            <HoverLabel>Keyboard · CTRL+K</HoverLabel>
            <KeyboardCable aria-hidden="true" />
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

          <MousePad>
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
              initial="hidden"
              animate="visible"
              variants={itemVariants}
              custom={8}
              whileHover={{ y: -4, scale: 1.04 }}
              whileTap={{ scale: 0.95 }}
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
          </MousePad>

          <InteractiveObject
            onClick={() => {
              setCoffeeMessage(true);
              window.setTimeout(() => setCoffeeMessage(false), 3200);
            }}
            aria-label="Coffee Cup — Easter Egg"
            style={{ width: "90px" }}
            initial="hidden"
            animate="visible"
            variants={itemVariants}
            custom={9}
            whileHover={{ y: -5, rotate: -4 }}
            whileTap={{ scale: 0.94 }}
          >
            <HoverLabel>Coffee</HoverLabel>
            <CoffeeMugWrap>
              <SteamWrap $active={coffeeMessage} aria-hidden="true">
                <span />
                <span />
                <span />
              </SteamWrap>
              {coffeeMessage && (
                <CoffeeBubble
                  initial={{ opacity: 0, y: 6, scale: 0.92 }}
                  animate={{ opacity: 1, y: 0, scale: 1 }}
                  exit={{ opacity: 0 }}
                >
                  Powered by curiosity + coffee.
                </CoffeeBubble>
              )}
              <Mug />
            </CoffeeMugWrap>
            <span style={{ fontFamily: theme.fonts.mono, fontSize: "0.66rem", color: theme.colors.warmLight, marginTop: "4px" }}>
              COFFEE
            </span>
          </InteractiveObject>
        </DeskFrontRow>
      </DeskCanvas>

      {/* Mobile Interactive 2.5D Desk Scene (Objects, not list cards) */}
      <MobileWorkspace aria-label="Mobile interactive developer desk">
        <MobileDeskSurface $lampOn={lampOn}>
          {/* Top Wall Row: Sticky Notes + Desk Lamp */}
          <MobileDeskRow style={{ alignItems: "flex-start" }}>
            <MobileStickyGrid
              initial="hidden"
              animate="visible"
              variants={itemVariants}
              custom={0}
            >
              {stickyNotesData.map((note, idx) => (
                <MobileSticky
                  key={note.id}
                  $tint={note.color}
                  $tilt={tilts[idx % tilts.length]}
                  whileTap={{ scale: 0.95, rotate: 0 }}
                  onClick={() => onSelectSection(note.target)}
                >
                  <div style={{ fontFamily: theme.fonts.mono, fontSize: "0.52rem", color: note.color }}>
                    {note.label}
                  </div>
                  <div style={{ fontWeight: 500 }}>{note.title}</div>
                </MobileSticky>
              ))}
            </MobileStickyGrid>

            <InteractiveObject
              onClick={() => {
                onToggleLamp();
                onSelectSection("contact");
              }}
              aria-label="Desk Lamp — Open Contact"
              style={{ width: "82px", flexShrink: 0 }}
              initial="hidden"
              animate="visible"
              variants={itemVariants}
              custom={1}
              whileTap={{ scale: 0.94 }}
            >
              <svg width="78" height="62" viewBox="0 0 132 96" fill="none" aria-hidden="true">
                <ellipse cx="96" cy="88" rx="22" ry="5" fill="#171C24" />
                <path d="M78 86C78 81 86 78 96 78C106 78 114 81 114 86Z" fill="#3B4354" stroke="#576278" strokeWidth="1.5" />
                <path d="M96 79L114 48L72 22" stroke="#4D576B" strokeWidth="4.5" strokeLinecap="round" strokeLinejoin="round" />
                <circle cx="114" cy="48" r="4" fill="#D4A662" />
                <path d="M42 36C42 22 54 15 68 18L76 32L38 43L42 36Z" fill={lampOn ? "#E8BA78" : "#2D3442"} stroke="#5A667D" strokeWidth="2" />
                <circle cx="54" cy="40" r="5.5" fill={lampOn ? "#FFFBEB" : "#6B7280"} />
              </svg>
              <span style={{ fontFamily: theme.fonts.mono, fontSize: "0.54rem", color: theme.colors.warmLight, marginTop: "-6px" }}>
                CONTACT
              </span>
            </InteractiveObject>
          </MobileDeskRow>

          {/* Center: Cinema Monitor */}
          <InteractiveObject
            onClick={() => onSelectSection("monitor")}
            aria-label="Monitor — Coding Identity"
            style={{ width: "100%" }}
            initial="hidden"
            animate="visible"
            variants={itemVariants}
            custom={2}
            whileTap={{ scale: 0.98 }}
          >
            <MonitorBezel>
              <MonitorScreen style={{ fontSize: "0.62rem" }}>
                <EditorTabBar style={{ fontSize: "0.58rem", padding: "0.28rem 0.55rem" }}>
                  <span style={{ color: theme.colors.accentBlue }}>developer.config.ts</span>
                  <span style={{ color: theme.colors.accent }}>● TS</span>
                </EditorTabBar>
                <EditorBody style={{ padding: "0.45rem 0.6rem" }}>
                  <div>
                    <span style={{ color: "#C792EA" }}>const</span>{" "}
                    <span style={{ color: theme.colors.accentBlue }}>dev</span> = &#123;{" "}
                    <span style={{ color: theme.colors.warmLight }}>React</span>,{" "}
                    <span style={{ color: theme.colors.warmLight }}>Node</span>,{" "}
                    <span style={{ color: theme.colors.warmLight }}>Laravel</span> &#125;;
                  </div>
                  <div style={{ marginTop: "0.25rem", color: theme.colors.accent, fontSize: "0.58rem" }}>
                    {TERMINAL_STATUS.slice(0, typedLength)}
                    <Cursor />
                  </div>
                </EditorBody>
              </MonitorScreen>
            </MonitorBezel>
            <MonitorStandNeck style={{ height: "14px", width: "40px" }} />
            <MonitorStandBase style={{ width: "110px", height: "7px" }} />
          </InteractiveObject>

          {/* Mid Desk Row: Laptop + Smartphone */}
          <MobileDeskRow style={{ alignItems: "flex-end" }}>
            <InteractiveSurface
              role="button"
              tabIndex={0}
              onClick={() => onSelectSection("laptop")}
              style={{ flex: 1, minWidth: 0 }}
              initial="hidden"
              animate="visible"
              variants={itemVariants}
              custom={3}
              whileTap={{ scale: 0.97 }}
            >
              <LaptopLid style={{ width: "94%", padding: "0.4rem 0.4rem 0.3rem" }}>
                <LaptopDisplay style={{ padding: "0.45rem 0.5rem", fontSize: "0.6rem" }}>
                  <div style={{ color: theme.colors.accent, marginBottom: "0.25rem" }}>~/portfolio/projects</div>
                  <LaptopProjectGrid style={{ gridTemplateColumns: "1fr", gap: "0.25rem" }}>
                    {laptopProjects.slice(0, 2).map((proj) => (
                      <LaptopProjectChip
                        key={proj.id}
                        style={{ fontSize: "0.58rem", padding: "0.2rem 0.35rem" }}
                        onClick={(e) => {
                          e.stopPropagation();
                          onSelectSection("projects");
                          onSelectProject(proj);
                        }}
                      >
                        <span style={{ overflow: "hidden", textOverflow: "ellipsis", whiteSpace: "nowrap" }}>
                          {proj.title}
                        </span>
                        <span style={{ color: theme.colors.accentBlue }}>→</span>
                      </LaptopProjectChip>
                    ))}
                  </LaptopProjectGrid>
                </LaptopDisplay>
              </LaptopLid>
              <LaptopDeck style={{ height: "10px" }} />
              <LaptopBase style={{ height: "6px" }} />
            </InteractiveSurface>

            <InteractiveObject
              onClick={() => onSelectSection("phone")}
              aria-label="Phone — Mobile Project Showcase"
              style={{ width: "66px", flexShrink: 0 }}
              initial="hidden"
              animate="visible"
              variants={itemVariants}
              custom={4}
              whileTap={{ scale: 0.96 }}
            >
              <PhoneBody style={{ borderRadius: "16px", padding: "0.24rem" }}>
                <PhoneScreen style={{ minHeight: "122px", borderRadius: "12px", padding: "0.3rem 0.28rem 0.35rem" }}>
                  <div style={{ display: "flex", alignItems: "center", justifyContent: "space-between", fontFamily: theme.fonts.mono, fontSize: "0.42rem", color: theme.colors.muted, marginBottom: "0.2rem" }}>
                    <span>9:41</span>
                    <PhoneNotch style={{ width: "20px", height: "4px", margin: 0 }} />
                    <span>5G</span>
                  </div>
                  <img
                    src={mobilePreviewProject.image}
                    alt={mobilePreviewProject.title}
                    loading="lazy"
                    decoding="async"
                    style={{ width: "100%", height: "46px", objectFit: "cover", borderRadius: "4px" }}
                  />
                  <div style={{ fontFamily: theme.fonts.mono, fontSize: "0.46rem", color: theme.colors.accent, marginTop: "0.25rem", textAlign: "center" }}>
                    MOBILE UI →
                  </div>
                </PhoneScreen>
              </PhoneBody>
            </InteractiveObject>
          </MobileDeskRow>

          {/* Front Desk Row: Resume Folder + Keyboard + Coffee */}
          <MobileDeskRow style={{ alignItems: "flex-end", paddingTop: "0.2rem", gap: "0.45rem" }}>
            <InteractiveObject
              onClick={() => onSelectSection("resume")}
              aria-label="Resume Folder"
              style={{ width: "76px", flexShrink: 0 }}
              initial="hidden"
              animate="visible"
              variants={itemVariants}
              custom={5}
              whileTap={{ scale: 0.96 }}
            >
              <FolderTab style={{ width: "36px", height: "7px", marginLeft: "5px" }} />
              <FolderBody style={{ padding: "0.4rem 0.45rem", borderRadius: "4px 7px 7px 7px" }}>
                <div style={{ fontFamily: theme.fonts.mono, fontSize: "0.5rem", color: theme.colors.accent }}>
                  RESUME.pdf
                </div>
              </FolderBody>
            </InteractiveObject>

            <InteractiveObject
              onClick={() => onSelectSection("experience")}
              aria-label="Keyboard — Experience & Quick Nav"
              style={{ flex: 1, minWidth: 0 }}
              initial="hidden"
              animate="visible"
              variants={itemVariants}
              custom={6}
              whileTap={{ scale: 0.97 }}
            >
              <KeyboardDeck style={{ width: "100%", boxSizing: "border-box", padding: "0.35rem 0.35rem", gap: "3px" }}>
                <KeyRow style={{ gap: "2px" }}>
                  <KeyCap $accent style={{ height: "7px", minWidth: 0 }} />
                  <KeyCap style={{ height: "7px", minWidth: 0 }} />
                  <KeyCap style={{ height: "7px", minWidth: 0 }} />
                  <KeyCap style={{ height: "7px", minWidth: 0 }} />
                  <KeyCap style={{ height: "7px", minWidth: 0 }} />
                </KeyRow>
                <KeyRow style={{ gap: "2px" }}>
                  <KeyCap style={{ height: "7px", minWidth: 0 }} />
                  <KeyCap $wide={3} style={{ height: "7px", minWidth: 0 }} />
                  <KeyCap $accent style={{ height: "7px", minWidth: 0 }} />
                </KeyRow>
              </KeyboardDeck>
            </InteractiveObject>

            <InteractiveObject
              onClick={() => {
                setCoffeeMessage(true);
                window.setTimeout(() => setCoffeeMessage(false), 2600);
              }}
              aria-label="Coffee Cup"
              style={{ width: "40px", flexShrink: 0 }}
              initial="hidden"
              animate="visible"
              variants={itemVariants}
              custom={7}
              whileTap={{ scale: 0.94 }}
            >
              <CoffeeMugWrap style={{ padding: "4px" }}>
                <SteamWrap $active={coffeeMessage} aria-hidden="true" style={{ top: "-16px" }}>
                  <span style={{ height: "10px" }} />
                  <span style={{ height: "12px" }} />
                </SteamWrap>
                {coffeeMessage && (
                  <CoffeeBubble
                    initial={{ opacity: 0, y: 4 }}
                    animate={{ opacity: 1, y: 0 }}
                    style={{ fontSize: "0.6rem", padding: "0.25rem 0.45rem" }}
                  >
                    Coffee + Code
                  </CoffeeBubble>
                )}
                <Mug style={{ width: "30px", height: "30px", borderWidth: "2px" }} />
              </CoffeeMugWrap>
            </InteractiveObject>
          </MobileDeskRow>
        </MobileDeskSurface>
      </MobileWorkspace>
    </SceneWrapper>
  );
};

export default DeskScene;
