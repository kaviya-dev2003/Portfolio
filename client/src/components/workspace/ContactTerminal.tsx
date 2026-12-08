import React, { useState } from "react";
import styled from "styled-components";
import { theme } from "../../styles/theme";
import { developerProfile } from "../../data/portfolioData";

const ContactGrid = styled.div`
  display: grid;
  grid-template-columns: 1fr 1.35fr;
  gap: 2rem;

  @media (max-width: 820px) {
    grid-template-columns: 1fr;
  }
`;

const LeftInfo = styled.div`
  display: flex;
  flex-direction: column;
  gap: 1.25rem;
`;

const Headline = styled.h2`
  font-size: 1.75rem;
  line-height: 1.2;
  color: ${theme.colors.warmLight};
`;

const SubCopy = styled.p`
  color: ${theme.colors.muted};
  font-size: 0.95rem;
`;

const ServiceList = styled.ul`
  list-style: none;
  display: flex;
  flex-direction: column;
  gap: 0.5rem;
  font-family: ${theme.fonts.mono};
  font-size: 0.85rem;

  li {
    color: ${theme.colors.text};
    display: flex;
    align-items: center;
    gap: 0.55rem;
  }

  li::before {
    content: "✓";
    color: ${theme.colors.accent};
  }
`;

const DirectLinks = styled.div`
  display: flex;
  flex-wrap: wrap;
  gap: 0.65rem;
  margin-top: 0.5rem;
`;

const ActionLink = styled.a`
  font-family: ${theme.fonts.mono};
  font-size: 0.78rem;
  font-weight: 600;
  padding: 0.55rem 0.9rem;
  border-radius: ${theme.radii.sm};
  background: ${theme.colors.surfaceSecondary};
  border: 1px solid ${theme.colors.border};
  color: ${theme.colors.text};

  &:hover {
    border-color: ${theme.colors.warmLight};
    color: ${theme.colors.warmLight};
  }
`;

const FormCard = styled.form`
  background: ${theme.colors.surfaceSecondary};
  border: 1px solid ${theme.colors.border};
  border-radius: ${theme.radii.lg};
  padding: 1.5rem;
  display: flex;
  flex-direction: column;
  gap: 1rem;
`;

const FormHeader = styled.div`
  font-family: ${theme.fonts.mono};
  font-size: 0.82rem;
  color: ${theme.colors.accent};
  letter-spacing: 0.06em;
  border-bottom: 1px solid ${theme.colors.border};
  padding-bottom: 0.65rem;
`;

const FieldGroup = styled.div`
  display: flex;
  flex-direction: column;
  gap: 0.35rem;
`;

const Label = styled.label`
  font-family: ${theme.fonts.mono};
  font-size: 0.75rem;
  color: ${theme.colors.muted};
  letter-spacing: 0.05em;
`;

const inputStyles = `
  background: ${theme.colors.bg};
  border: 1px solid rgba(244, 244, 240, 0.12);
  border-radius: 8px;
  padding: 0.75rem 0.9rem;
  color: ${theme.colors.text};
  font-family: ${theme.fonts.body};
  font-size: 0.92rem;
  transition: border-color 0.2s ease;

  &:focus {
    outline: none;
    border-color: ${theme.colors.accent};
  }

  &::placeholder {
    color: rgba(156, 163, 175, 0.55);
  }
`;

const Input = styled.input`
  ${inputStyles}
`;

const Select = styled.select`
  ${inputStyles}
`;

const TextArea = styled.textarea`
  ${inputStyles}
  min-height: 110px;
  resize: vertical;
`;

const SubmitBtn = styled.button`
  background: ${theme.colors.accent};
  color: ${theme.colors.bg};
  font-family: ${theme.fonts.mono};
  font-weight: 600;
  font-size: 0.86rem;
  padding: 0.85rem 1.2rem;
  border-radius: ${theme.radii.sm};
  margin-top: 0.25rem;

  &:hover:not(:disabled) {
    filter: brightness(1.08);
    transform: translateY(-1px);
  }

  &:disabled {
    opacity: 0.65;
    cursor: not-allowed;
  }
`;

const TerminalLog = styled.div<{ $state: "idle" | "sending" | "success" | "error" }>`
  background: ${theme.colors.bg};
  border: 1px solid
    ${(p) =>
      p.$state === "success"
        ? "rgba(101, 246, 193, 0.4)"
        : p.$state === "error"
        ? "rgba(248, 113, 113, 0.4)"
        : theme.colors.border};
  border-radius: ${theme.radii.sm};
  padding: 0.9rem 1rem;
  font-family: ${theme.fonts.mono};
  font-size: 0.8rem;
  line-height: 1.65;
  color: ${theme.colors.muted};
`;

const ContactTerminal: React.FC = () => {
  const [formData, setFormData] = useState({
    name: "",
    email: "",
    projectType: "Web Application",
    message: "",
    website: "", // Honeypot
  });

  const [status, setStatus] = useState<"idle" | "sending" | "success" | "error">("idle");
  const [logLines, setLogLines] = useState<string[]>([]);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setStatus("sending");
    setLogLines([
      "$ send-message",
      "Validating...",
      `✓ Name valid (${formData.name.trim()})`,
      `✓ Email valid (${formData.email.trim()})`,
      "Connecting...",
      "Sending...",
    ]);

    try {
      const apiBase = process.env.REACT_APP_API_URL || "";
      const response = await fetch(`${apiBase}/api/contact`, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(formData),
      });

      const data = await response.json().catch(() => ({}));

      if (response.ok && data.success) {
        setStatus("success");
        setLogLines((prev) => [
          ...prev,
          "✓ MESSAGE DELIVERED",
          "Thanks! I'll get back to you soon.",
        ]);
        setFormData({
          name: "",
          email: "",
          projectType: "Web Application",
          message: "",
          website: "",
        });
      } else {
        setStatus("error");
        setLogLines((prev) => [
          ...prev,
          "✕ MESSAGE FAILED",
          data.message || "Please try again.",
        ]);
      }
    } catch {
      setStatus("error");
      setLogLines((prev) => [
        ...prev,
        "✕ MESSAGE FAILED",
        "Please try again.",
      ]);
    }
  };

  return (
    <ContactGrid>
      <LeftInfo>
        <div>
          <Headline>LET&apos;S BUILD SOMETHING.</Headline>
          <SubCopy style={{ marginTop: "0.6rem" }}>
            Desk lamp is on. Ready to collaborate on your next product, website, or full-stack system.
          </SubCopy>
        </div>

        <div>
          <Label style={{ display: "block", marginBottom: "0.5rem" }}>
            AVAILABLE FOR
          </Label>
          <ServiceList>
            <li>Web Development</li>
            <li>Frontend Engineering</li>
            <li>Backend &amp; APIs</li>
            <li>Full Stack Projects</li>
          </ServiceList>
        </div>

        <DirectLinks>
          <ActionLink href={`mailto:${developerProfile.email}`}>
            EMAIL ME
          </ActionLink>
          <ActionLink
            href={developerProfile.linkedin}
            target="_blank"
            rel="noopener noreferrer"
          >
            LINKEDIN
          </ActionLink>
          <ActionLink
            href={developerProfile.github}
            target="_blank"
            rel="noopener noreferrer"
          >
            GITHUB
          </ActionLink>
        </DirectLinks>
      </LeftInfo>

      <FormCard onSubmit={handleSubmit}>
        <FormHeader>LET&apos;S BUILD YOUR NEXT PROJECT</FormHeader>

        {/* Honeypot anti-spam field */}
        <input
          type="text"
          name="website"
          value={formData.website}
          onChange={(e) => setFormData({ ...formData, website: e.target.value })}
          tabIndex={-1}
          autoComplete="off"
          style={{ position: "absolute", left: "-9999px", opacity: 0 }}
          aria-hidden="true"
        />

        <FieldGroup>
          <Label htmlFor="contact-name">NAME</Label>
          <Input
            id="contact-name"
            type="text"
            placeholder="Your name"
            required
            minLength={2}
            value={formData.name}
            onChange={(e) => setFormData({ ...formData, name: e.target.value })}
          />
        </FieldGroup>

        <FieldGroup>
          <Label htmlFor="contact-email">EMAIL</Label>
          <Input
            id="contact-email"
            type="email"
            placeholder="your@email.com"
            required
            value={formData.email}
            onChange={(e) => setFormData({ ...formData, email: e.target.value })}
          />
        </FieldGroup>

        <FieldGroup>
          <Label htmlFor="contact-type">PROJECT TYPE</Label>
          <Select
            id="contact-type"
            value={formData.projectType}
            onChange={(e) =>
              setFormData({ ...formData, projectType: e.target.value })
            }
          >
            <option value="Website">Website</option>
            <option value="Web Application">Web Application</option>
            <option value="Full Stack Project">Full Stack Project</option>
            <option value="Backend / API">Backend / API</option>
            <option value="Other">Other</option>
          </Select>
        </FieldGroup>

        <FieldGroup>
          <Label htmlFor="contact-message">MESSAGE</Label>
          <TextArea
            id="contact-message"
            placeholder="Tell me about your project..."
            required
            minLength={10}
            value={formData.message}
            onChange={(e) =>
              setFormData({ ...formData, message: e.target.value })
            }
          />
        </FieldGroup>

        <SubmitBtn type="submit" disabled={status === "sending"}>
          {status === "sending" ? "SENDING..." : "[ SEND MESSAGE ]"}
        </SubmitBtn>

        {logLines.length > 0 && (
          <TerminalLog $state={status} aria-live="polite">
            {logLines.map((line, i) => (
              <div
                key={i}
                style={{
                  color: line.startsWith("✓")
                    ? theme.colors.accent
                    : line.startsWith("✕")
                    ? theme.colors.danger
                    : undefined,
                }}
              >
                {line}
              </div>
            ))}
          </TerminalLog>
        )}
      </FormCard>
    </ContactGrid>
  );
};

export default ContactTerminal;
