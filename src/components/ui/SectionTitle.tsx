// SectionTitle — fully static, hardcoded colours, zero animation
// Reason: CSS var() and whileInView were both causing invisible headings

interface Props {
  label: string;
  title: string;
  highlight?: string;
  subtitle?: string;
  center?: boolean;
}

export default function SectionTitle({ label, title, highlight, subtitle, center = true }: Props) {
  const align = center ? "center" : "left";

  const renderTitle = () => {
    if (!highlight) {
      return <span style={{ color: "#f0f0f5" }}>{title}</span>;
    }
    const parts = title.split(highlight);
    return (
      <>
        {parts[0] && <span style={{ color: "#f0f0f5" }}>{parts[0]}</span>}
        <span style={{
          background: "linear-gradient(135deg, #818cf8, #6366f1, #22d3ee)",
          WebkitBackgroundClip: "text",
          WebkitTextFillColor: "transparent",
          backgroundClip: "text",
        }}>
          {highlight}
        </span>
        {parts[1] && <span style={{ color: "#f0f0f5" }}>{parts[1]}</span>}
      </>
    );
  };

  return (
    <div style={{ marginBottom: "4rem", textAlign: align }}>

      {/* ── label row ── */}
      <div style={{
        display: "flex",
        alignItems: "center",
        justifyContent: center ? "center" : "flex-start",
        gap: "12px",
        marginBottom: "1.25rem",
      }}>
        <span style={{ display: "block", height: "1px", width: "36px", background: "#6366f1", flexShrink: 0 }} />
        <span style={{
          fontFamily: "'Space Mono', monospace",
          fontSize: "11px",
          fontWeight: 400,
          letterSpacing: "0.26em",
          color: "#6366f1",
          textTransform: "uppercase",
          whiteSpace: "nowrap",
        }}>
          {label}
        </span>
        <span style={{ display: "block", height: "1px", width: "36px", background: "#6366f1", flexShrink: 0 }} />
      </div>

      {/* ── main heading ── */}
      <h2 style={{
        fontFamily: "'Syne', sans-serif",
        fontWeight: 800,
        fontSize: "clamp(2.2rem, 5vw, 3.8rem)",
        lineHeight: 1.1,
        letterSpacing: "-0.03em",
        margin: 0,
        padding: 0,
      }}>
        {renderTitle()}
      </h2>

      {/* ── subtitle ── */}
      {subtitle && (
        <p style={{
          fontFamily: "'DM Sans', sans-serif",
          fontSize: "1rem",
          color: "#8888aa",
          maxWidth: "540px",
          lineHeight: 1.8,
          marginTop: "1.2rem",
          marginBottom: 0,
          marginLeft: center ? "auto" : 0,
          marginRight: center ? "auto" : 0,
        }}>
          {subtitle}
        </p>
      )}
    </div>
  );
}
