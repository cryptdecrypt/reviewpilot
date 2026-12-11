export default function Landing() {
  return (
    <main
      style={{
        minHeight: "100vh",
        display: "flex",
        flexDirection: "column",
        alignItems: "center",
        justifyContent: "center",
        gap: 16,
        padding: 24,
        textAlign: "center",
      }}
    >
      <h1 style={{ fontSize: 40, margin: 0 }}>ReviewPilot</h1>
      <p style={{ fontSize: 18, maxWidth: 560, color: "#555" }}>
        Collect, monitor, and reply to your Google reviews from one dashboard.
        Open source. From $9/month. No contracts.
      </p>
      <span
        style={{
          background: "#eef",
          color: "#446",
          padding: "6px 14px",
          borderRadius: 999,
          fontSize: 13,
        }}
      >
        🚧 MVP in active development
      </span>
      <a href="/login" style={{ ...cta, textDecoration: "none" }}>
        Sign in / Create account →
      </a>
    </main>
  );
}

const cta: React.CSSProperties = {
  background: "#4f46e5",
  color: "#fff",
  border: "none",
  borderRadius: 8,
  padding: "12px 24px",
  fontSize: 15,
  fontWeight: 600,
};
