import React, { useEffect, useState } from "react";
import styled from "styled-components";
import { motion } from "framer-motion";
import { theme } from "../../styles/theme";
import { developerProfile } from "../../data/portfolioData";

interface IntroSequenceProps {
  onEnter: () => void;
}

const Overlay = styled(motion.div)`
  position: fixed;
  inset: 0;
  z-index: 1000;
  background: radial-gradient(
      circle at 50% 35%,
      rgba(101, 246, 193, 0.08) 0%,
      rgba(110, 168, 254, 0.04) 35%,
      transparent 70%
    ),
    ${theme.colors.bg};
  display: flex;
  align-items: center;
  justify-content: center;
  padding: 1.5rem;
`;

const TerminalBox = styled(motion.div)`
  width: 100%;
  max-width: 680px;
  background: ${theme.colors.surface};
  border: 1px solid ${theme.colors.border};
  border-radius: ${theme.radii.lg};
  box-shadow: ${theme.shadows.panel};
  overflow: hidden;
`;

const TerminalHeader = styled.div`
  display: flex;
  align-items: center;
  justify-content: space-between;
  padding: 0.85rem 1.25rem;
  background: ${theme.colors.surfaceSecondary};
  border-bottom: 1px solid ${theme.colors.border};
`;

const Dots = styled.div`
  display: flex;
  gap: 0.45rem;
  span {
    width: 10px;
    height: 10px;
    border-radius: 50%;
    background: rgba(244, 244, 240, 0.2);
  }
  span:nth-child(1) {
    background: #f87171;
  }
  span:nth-child(2) {
    background: #f4c98a;
  }
  span:nth-child(3) {
    background: #65f6c1;
  }
`;

const SkipBtn = styled.button`
  font-family: ${theme.fonts.mono};
  font-size: 0.78rem;
  color: ${theme.colors.muted};
  padding: 0.25rem 0.6rem;
  border-radius: 6px;
  border: 1px solid transparent;

  &:hover {
    color: ${theme.colors.text};
    border-color: ${theme.colors.border};
    background: rgba(255, 255, 255, 0.04);
  }
`;

const TerminalBody = styled.div`
  padding: 2rem;

  @media (max-width: 600px) {
    padding: 1.4rem;
  }
`;

const BootLines = styled.div`
  font-family: ${theme.fonts.mono};
  font-size: 0.88rem;
  line-height: 1.75;
  margin-bottom: 1.75rem;
  min-height: 155px;
`;

const BootLine = styled(motion.div)<{ $accent?: boolean; $blue?: boolean }>`
  color: ${(p) =>
    p.$accent
      ? theme.colors.accent
      : p.$blue
      ? theme.colors.accentBlue
      : theme.colors.muted};
`;

const HeroIdentity = styled(motion.div)`
  border-top: 1px solid ${theme.colors.border};
  padding-top: 1.5rem;
`;

const DevName = styled.h1`
  font-size: clamp(1.85rem, 4vw, 2.5rem);
  margin-bottom: 0.35rem;
  color: ${theme.colors.text};
`;

const DevRole = styled.p`
  font-family: ${theme.fonts.mono};
  font-size: 0.92rem;
  color: ${theme.colors.accent};
  margin-bottom: 0.85rem;
`;

const ValueProp = styled.p`
  font-size: 0.98rem;
  color: ${theme.colors.muted};
  margin-bottom: 1.65rem;
  max-width: 56ch;
`;

const ActionRow = styled.div`
  display: flex;
  flex-wrap: wrap;
  align-items: center;
  gap: 1rem;
`;

const EnterButton = styled.button`
  background: ${theme.colors.accent};
  color: ${theme.colors.bg};
  font-family: ${theme.fonts.mono};
  font-weight: 600;
  font-size: 0.9rem;
  padding: 0.85rem 1.45rem;
  border-radius: ${theme.radii.sm};
  display: inline-flex;
  align-items: center;
  gap: 0.6rem;
  box-shadow: ${theme.shadows.glowMint};

  &:hover {
    transform: translateY(-2px);
    filter: brightness(1.05);
  }
`;

const KeyHint = styled.span`
  font-family: ${theme.fonts.mono};
  font-size: 0.78rem;
  color: ${theme.colors.muted};
`;

const BOOT_SEQUENCE = [
  { text: "INITIALIZING WORKSPACE...", delay: 0 },
  { text: "LOADING PROJECTS...", delay: 220 },
  { text: "LOADING SKILLS...", delay: 440 },
  { text: "LOADING EXPERIENCE...", delay: 660 },
  { text: "> SYSTEM READY", delay: 920, accent: true },
  { text: "> WELCOME", delay: 1140, blue: true },
];

const IntroSequence: React.FC<IntroSequenceProps> = ({ onEnter }) => {
  const [visibleCount, setVisibleCount] = useState(1);

  useEffect(() => {
    const timers = BOOT_SEQUENCE.slice(1).map((step, idx) =>
      window.setTimeout(() => setVisibleCount(idx + 2), step.delay)
    );
    return () => timers.forEach(clearTimeout);
  }, []);

  useEffect(() => {
    const handleKey = (e: KeyboardEvent) => {
      if (e.key === "Enter" || e.key === " ") {
        e.preventDefault();
        onEnter();
      }
    };
    window.addEventListener("keydown", handleKey);
    return () => window.removeEventListener("keydown", handleKey);
  }, [onEnter]);

  return (
    <Overlay
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0, transition: { duration: 0.35 } }}
      role="dialog"
      aria-label="Workspace initialization"
    >
      <TerminalBox
        initial={{ y: 16, opacity: 0 }}
        animate={{ y: 0, opacity: 1 }}
        transition={{ duration: 0.35 }}
      >
        <TerminalHeader>
          <Dots>
            <span />
            <span />
            <span />
          </Dots>
          <SkipBtn onClick={onEnter} aria-label="Skip intro and explore directly">
            Skip intro →
          </SkipBtn>
        </TerminalHeader>

        <TerminalBody>
          <BootLines aria-live="polite">
            {BOOT_SEQUENCE.slice(0, visibleCount).map((line) => (
              <BootLine
                key={line.text}
                $accent={line.accent}
                $blue={line.blue}
                initial={{ opacity: 0, x: -6 }}
                animate={{ opacity: 1, x: 0 }}
                transition={{ duration: 0.2 }}
              >
                {line.text}
              </BootLine>
            ))}
          </BootLines>

          <HeroIdentity
            initial={{ opacity: 0, y: 8 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.35, delay: 0.2 }}
          >
            <DevName>{developerProfile.name}</DevName>
            <DevRole>{developerProfile.role}</DevRole>
            <ValueProp>{developerProfile.tagline}</ValueProp>

            <ActionRow>
              <EnterButton onClick={onEnter}>
                ENTER WORKSPACE ↵
              </EnterButton>
              <KeyHint>PRESS ENTER TO EXPLORE</KeyHint>
            </ActionRow>
          </HeroIdentity>
        </TerminalBody>
      </TerminalBox>
    </Overlay>
  );
};

export default IntroSequence;
