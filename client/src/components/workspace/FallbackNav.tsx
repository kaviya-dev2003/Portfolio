import React, { useEffect, useRef, useState } from "react";
import styled from "styled-components";
import { theme } from "../../styles/theme";
import { developerProfile, WorkspaceSection } from "../../data/portfolioData";

interface FallbackNavProps {
  activeSection: WorkspaceSection;
  focusMode: boolean;
  onNavigate: (section: WorkspaceSection) => void;
  onOpenQuickNav: () => void;
  onToggleFocus: () => void;
}

const NavBar = styled.header`
  position: fixed;
  top: 0;
  left: 0;
  right: 0;
  z-index: 80;
  height: 58px;
  padding: 0 1.5rem;
  display: flex;
  align-items: center;
  justify-content: space-between;
  background: rgba(15, 17, 21, 0.85);
  backdrop-filter: blur(10px);
  border-bottom: 1px solid ${theme.colors.border};

  @media (max-width: 640px) {
    padding: 0 1rem;
  }
`;

const BrandButton = styled.button`
  display: flex;
  align-items: center;
  gap: 0.75rem;
  font-family: ${theme.fonts.headings};
  font-weight: 600;
  font-size: 0.98rem;
  color: ${theme.colors.text};
`;

const StatusPill = styled.span`
  font-family: ${theme.fonts.mono};
  font-size: 0.7rem;
  color: ${theme.colors.accent};
  background: rgba(101, 246, 193, 0.1);
  border: 1px solid rgba(101, 246, 193, 0.25);
  padding: 0.2rem 0.55rem;
  border-radius: 999px;
  display: inline-flex;
  align-items: center;
  gap: 0.35rem;

  &::before {
    content: "";
    width: 6px;
    height: 6px;
    border-radius: 50%;
    background: ${theme.colors.accent};
  }

  @media (max-width: 720px) {
    display: none;
  }
`;

const RightGroup = styled.div`
  display: flex;
  align-items: center;
  gap: 0.65rem;
  position: relative;

  @media (max-width: 768px) {
    .hide-mobile {
      display: none;
    }
  }

  @media (max-width: 580px) {
    .hide-xs {
      display: none;
    }
  }
`;

const UtilityBtn = styled.button<{ $active?: boolean }>`
  font-family: ${theme.fonts.mono};
  font-size: 0.75rem;
  padding: 0.4rem 0.7rem;
  border-radius: 6px;
  background: ${(p) =>
    p.$active ? "rgba(101, 246, 193, 0.14)" : theme.colors.surface};
  border: 1px solid
    ${(p) => (p.$active ? theme.colors.accent : theme.colors.border)};
  color: ${(p) => (p.$active ? theme.colors.accent : theme.colors.muted)};

  &:hover {
    color: ${theme.colors.text};
    border-color: ${theme.colors.borderHover};
  }
`;

const ContactCta = styled.button`
  font-family: ${theme.fonts.mono};
  font-size: 0.75rem;
  font-weight: 600;
  padding: 0.42rem 0.85rem;
  border-radius: 6px;
  background: ${theme.colors.warmLight};
  color: ${theme.colors.bg};

  &:hover {
    filter: brightness(1.06);
  }
`;

const MenuDropdown = styled.nav`
  position: absolute;
  top: 46px;
  right: 0;
  width: 210px;
  background: ${theme.colors.surface};
  border: 1px solid ${theme.colors.border};
  border-radius: ${theme.radii.md};
  box-shadow: ${theme.shadows.panel};
  padding: 0.45rem;
  display: flex;
  flex-direction: column;
  gap: 0.2rem;
`;

const MenuItem = styled.button<{ $active?: boolean }>`
  text-align: left;
  font-family: ${theme.fonts.mono};
  font-size: 0.82rem;
  padding: 0.55rem 0.75rem;
  border-radius: 6px;
  color: ${(p) => (p.$active ? theme.colors.accent : theme.colors.text)};
  background: ${(p) =>
    p.$active ? "rgba(101, 246, 193, 0.08)" : "transparent"};

  &:hover {
    background: rgba(255, 255, 255, 0.05);
  }
`;

const FallbackNav: React.FC<FallbackNavProps> = ({
  activeSection,
  focusMode,
  onNavigate,
  onOpenQuickNav,
  onToggleFocus,
}) => {
  const [menuOpen, setMenuOpen] = useState(false);
  const menuGroupRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    setMenuOpen(false);
  }, [activeSection]);

  useEffect(() => {
    if (!menuOpen) return;
    const handleOutside = (e: MouseEvent | TouchEvent) => {
      if (
        menuGroupRef.current &&
        !menuGroupRef.current.contains(e.target as Node)
      ) {
        setMenuOpen(false);
      }
    };
    const handleEsc = (e: KeyboardEvent) => {
      if (e.key === "Escape") setMenuOpen(false);
    };
    document.addEventListener("mousedown", handleOutside);
    document.addEventListener("touchstart", handleOutside);
    window.addEventListener("keydown", handleEsc);
    return () => {
      document.removeEventListener("mousedown", handleOutside);
      document.removeEventListener("touchstart", handleOutside);
      window.removeEventListener("keydown", handleEsc);
    };
  }, [menuOpen]);

  const navItems: { label: string; section: WorkspaceSection }[] = [
    { label: "Workspace", section: "desk" },
    { label: "About", section: "about" },
    { label: "Skills", section: "skills" },
    { label: "Projects", section: "projects" },
    { label: "Experience", section: "experience" },
    { label: "Resume", section: "resume" },
    { label: "Contact", section: "contact" },
  ];

  return (
    <NavBar>
      <BrandButton
        onClick={() => {
          setMenuOpen(false);
          onNavigate("desk");
        }}
        aria-label="Return to developer workspace"
      >
        <span>{developerProfile.name}</span>
        <StatusPill>STATUS: AVAILABLE</StatusPill>
      </BrandButton>

      <RightGroup ref={menuGroupRef}>
        <UtilityBtn
          onClick={onToggleFocus}
          $active={focusMode}
          aria-label="Toggle Focus Mode"
          title="Headphones Focus Mode"
          className="hide-mobile"
        >
          {focusMode ? "FOCUS: ON" : "FOCUS: OFF"}
        </UtilityBtn>

        <UtilityBtn
          onClick={onOpenQuickNav}
          aria-label="Open Quick Navigation (Ctrl+K)"
          className="hide-xs"
        >
          CTRL+K
        </UtilityBtn>

        <UtilityBtn
          onClick={() => onNavigate("resume")}
          $active={activeSection === "resume"}
          aria-label="Open Resume"
          className="hide-xs"
        >
          Resume
        </UtilityBtn>

        <ContactCta
          onClick={() => {
            setMenuOpen(false);
            onNavigate("contact");
          }}
          className="hide-mobile"
        >
          Contact
        </ContactCta>

        <UtilityBtn
          onClick={() => setMenuOpen((prev) => !prev)}
          aria-expanded={menuOpen}
          aria-label="Open navigation menu"
        >
          MENU {menuOpen ? "✕" : "☰"}
        </UtilityBtn>

        {menuOpen && (
          <MenuDropdown aria-label="Fallback navigation menu">
            <div
              style={{
                display: "flex",
                justifyContent: "space-between",
                alignItems: "center",
                padding: "0.25rem 0.55rem 0.4rem",
                borderBottom: `1px solid ${theme.colors.border}`,
                marginBottom: "0.2rem",
              }}
            >
              <span style={{ fontFamily: theme.fonts.mono, fontSize: "0.7rem", color: theme.colors.muted }}>
                NAVIGATION
              </span>
              <button
                onClick={() => setMenuOpen(false)}
                aria-label="Close navigation menu"
                style={{ fontFamily: theme.fonts.mono, fontSize: "0.75rem", color: theme.colors.accent, padding: "0.15rem 0.35rem" }}
              >
                ✕
              </button>
            </div>
            {navItems.map((item) => (
              <MenuItem
                key={item.section}
                $active={activeSection === item.section}
                className={item.section === "desk" ? "hide-mobile" : undefined}
                onClick={() => {
                  onNavigate(item.section);
                  setMenuOpen(false);
                }}
              >
                {item.label}
              </MenuItem>
            ))}
          </MenuDropdown>
        )}
      </RightGroup>
    </NavBar>
  );
};

export default FallbackNav;
