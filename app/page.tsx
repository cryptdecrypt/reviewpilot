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
        🚧 MVP in active development — v1.0 coming soon
      </span>
    </main>
  );
}
