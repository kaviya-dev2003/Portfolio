import React, { useCallback, useEffect, useMemo, useState } from "react";
import styled from "styled-components";
import { theme } from "../../styles/theme";

interface FormSubmission {
  id: number | string;
  name: string;
  email: string;
  projectType?: string;
  company?: string | null;
  budget?: string | null;
  timeline?: string | null;
  message: string;
  createdAt?: string;
}

const Container = styled.div`
  display: flex;
  flex-direction: column;
  gap: 1.25rem;
`;

const HeaderRow = styled.div`
  display: flex;
  justify-content: space-between;
  align-items: flex-end;
  flex-wrap: wrap;
  gap: 1rem;
`;

const Eyebrow = styled.span`
  font-family: ${theme.fonts.mono};
  font-size: 0.74rem;
  letter-spacing: 0.08em;
  text-transform: uppercase;
  color: ${theme.colors.accent};
`;

const Heading = styled.h2`
  font-size: 1.6rem;
  color: ${theme.colors.text};
`;

const Controls = styled.div`
  display: flex;
  align-items: center;
  gap: 0.65rem;
  flex-wrap: wrap;
`;

const SearchInput = styled.input`
  background: ${theme.colors.bg};
  border: 1px solid ${theme.colors.border};
  border-radius: ${theme.radii.sm};
  padding: 0.5rem 0.85rem;
  color: ${theme.colors.text};
  font-family: ${theme.fonts.mono};
  font-size: 0.8rem;
  min-width: 220px;

  &:focus {
    outline: none;
    border-color: ${theme.colors.accent};
  }
`;

const RefreshBtn = styled.button`
  font-family: ${theme.fonts.mono};
  font-size: 0.78rem;
  font-weight: 600;
  padding: 0.52rem 0.9rem;
  border-radius: ${theme.radii.sm};
  background: rgba(101, 246, 193, 0.12);
  border: 1px solid rgba(101, 246, 193, 0.32);
  color: ${theme.colors.accent};

  &:hover:not(:disabled) {
    background: rgba(101, 246, 193, 0.2);
  }

  &:disabled {
    opacity: 0.6;
    cursor: not-allowed;
  }
`;

const MetaBar = styled.div`
  display: flex;
  align-items: center;
  justify-content: space-between;
  flex-wrap: wrap;
  gap: 0.5rem;
  font-family: ${theme.fonts.mono};
  font-size: 0.74rem;
  color: ${theme.colors.muted};
  padding: 0.6rem 0.9rem;
  background: rgba(11, 13, 17, 0.65);
  border: 1px solid ${theme.colors.border};
  border-radius: ${theme.radii.sm};
`;

const ListGrid = styled.div`
  display: flex;
  flex-direction: column;
  gap: 0.9rem;
`;

const SubmissionCard = styled.article`
  background: rgba(11, 13, 17, 0.74);
  border: 1px solid ${theme.colors.border};
  border-radius: ${theme.radii.md};
  padding: 1.1rem 1.25rem;
  display: flex;
  flex-direction: column;
  gap: 0.65rem;
  transition: border-color 0.2s ease;

  &:hover {
    border-color: rgba(101, 246, 193, 0.32);
  }
`;

const CardTop = styled.div`
  display: flex;
  justify-content: space-between;
  align-items: flex-start;
  flex-wrap: wrap;
  gap: 0.5rem;
`;

const SenderName = styled.h3`
  font-size: 1.05rem;
  color: ${theme.colors.text};
`;

const SenderEmail = styled.a`
  font-family: ${theme.fonts.mono};
  font-size: 0.8rem;
  color: ${theme.colors.accentBlue};

  &:hover {
    text-decoration: underline;
  }
`;

const BadgeRow = styled.div`
  display: flex;
  align-items: center;
  gap: 0.5rem;
  flex-wrap: wrap;
`;

const TypeBadge = styled.span`
  font-family: ${theme.fonts.mono};
  font-size: 0.7rem;
  padding: 0.22rem 0.55rem;
  border-radius: 999px;
  background: rgba(244, 201, 138, 0.14);
  border: 1px solid rgba(244, 201, 138, 0.35);
  color: ${theme.colors.warmLight};
`;

const TimeStamp = styled.span`
  font-family: ${theme.fonts.mono};
  font-size: 0.72rem;
  color: ${theme.colors.muted};
`;

const MessageBody = styled.p`
  color: ${theme.colors.text};
  font-size: 0.92rem;
  line-height: 1.65;
  white-space: pre-wrap;
`;

const EmptyBox = styled.div`
  text-align: center;
  padding: 2.5rem 1.25rem;
  background: rgba(11, 13, 17, 0.65);
  border: 1px dashed ${theme.colors.border};
  border-radius: ${theme.radii.md};
  color: ${theme.colors.muted};
  font-family: ${theme.fonts.mono};
  font-size: 0.84rem;
`;

const FormSubmissions: React.FC = () => {
  const [submissions, setSubmissions] = useState<FormSubmission[]>([]);
  const [source, setSource] = useState<string>("");
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");
  const [query, setQuery] = useState("");

  const fetchSubmissions = useCallback(async () => {
    setLoading(true);
    setError("");
    try {
      const apiBase = process.env.REACT_APP_API_URL || "";
      const res = await fetch(`${apiBase}/api/form/submissions`);
      const data = await res.json();
      if (!res.ok || !data.success) {
        throw new Error(data.message || "Failed to load submissions");
      }
      setSubmissions(Array.isArray(data.submissions) ? data.submissions : []);
      setSource(data.source || "");
    } catch (err) {
      setError(err instanceof Error ? err.message : "Unable to load form submissions.");
    } finally {
      setLoading(false);
    }
  }, []);

  useEffect(() => {
    fetchSubmissions();
  }, [fetchSubmissions]);

  const filtered = useMemo(() => {
    const q = query.trim().toLowerCase();
    if (!q) return submissions;
    return submissions.filter(
      (s) =>
        s.name.toLowerCase().includes(q) ||
        s.email.toLowerCase().includes(q) ||
        (s.projectType || "").toLowerCase().includes(q) ||
        s.message.toLowerCase().includes(q)
    );
  }, [submissions, query]);

  const formatDate = (iso?: string) => {
    if (!iso) return "Just now";
    const d = new Date(iso);
    if (Number.isNaN(d.getTime())) return iso;
    return d.toLocaleString();
  };

  return (
    <Container>
      <HeaderRow>
        <div>
          <Eyebrow>Inbox · Contact Submissions</Eyebrow>
          <Heading>Form Submissions</Heading>
        </div>

        <Controls>
          <SearchInput
            type="search"
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            placeholder="Filter by name, email, message..."
            aria-label="Filter form submissions"
          />
          <RefreshBtn onClick={fetchSubmissions} disabled={loading}>
            {loading ? "Loading..." : "↻ Refresh"}
          </RefreshBtn>
        </Controls>
      </HeaderRow>

      <MetaBar>
        <span>
          Total: <strong style={{ color: theme.colors.accent }}>{filtered.length}</strong>{" "}
          {query ? `(filtered from ${submissions.length})` : "submissions"}
        </span>
        <span>
          Storage: {source === "postgres" ? "PostgreSQL" : source === "local" ? "Local Store (server/data/submissions.json)" : "—"}
        </span>
      </MetaBar>

      {error && (
        <EmptyBox style={{ color: theme.colors.danger, borderColor: "rgba(248, 113, 113, 0.35)" }}>
          {error}
        </EmptyBox>
      )}

      {!error && loading && submissions.length === 0 && (
        <EmptyBox>Loading form submissions...</EmptyBox>
      )}

      {!error && !loading && filtered.length === 0 && (
        <EmptyBox>
          {query
            ? "No submissions match your search."
            : "No form submissions yet. Messages sent from the Contact form will appear here."}
        </EmptyBox>
      )}

      <ListGrid>
        {filtered.map((item) => (
          <SubmissionCard key={item.id}>
            <CardTop>
              <div>
                <SenderName>{item.name}</SenderName>
                <SenderEmail href={`mailto:${item.email}`}>{item.email}</SenderEmail>
              </div>
              <BadgeRow>
                {item.projectType && <TypeBadge>{item.projectType}</TypeBadge>}
                <TimeStamp>{formatDate(item.createdAt)}</TimeStamp>
              </BadgeRow>
            </CardTop>

            <MessageBody>{item.message}</MessageBody>

            {(item.company || item.budget || item.timeline) && (
              <BadgeRow style={{ fontSize: "0.74rem", color: theme.colors.muted, fontFamily: theme.fonts.mono }}>
                {item.company && <span>Company: {item.company}</span>}
                {item.budget && <span>· Budget: {item.budget}</span>}
                {item.timeline && <span>· Timeline: {item.timeline}</span>}
              </BadgeRow>
            )}
          </SubmissionCard>
        ))}
      </ListGrid>
    </Container>
  );
};

export default FormSubmissions;
