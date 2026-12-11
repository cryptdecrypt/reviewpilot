import { redirect } from "next/navigation";
import { getCurrentUser, getCurrentTenant } from "@/lib/auth";
import { prisma } from "@/lib/prisma";

export default async function DashboardPage() {
  const user = await getCurrentUser();
  if (!user) redirect("/login");
  const tenant = await getCurrentTenant();
  if (!tenant) redirect("/onboarding");

  const reviews = await prisma.review.findMany({
    where: { location: { tenantId: tenant.id } },
    orderBy: { createdAt: "desc" },
    take: 10,
  });
  const [reviewCount, repliedCount, templates] = await Promise.all([
    prisma.review.count({ where: { location: { tenantId: tenant.id } } }),
    prisma.review.count({ where: { location: { tenantId: tenant.id }, status: "REPLIED" } }),
    prisma.replyTemplate.count({ where: { tenantId: tenant.id } }),
  ]);
  const replyRate = reviewCount ? Math.round((repliedCount / reviewCount) * 100) : 0;

  return (
    <main style={{ minHeight: "100vh", padding: 32, background: "#f8fafc" }}>
      <header style={{ display: "flex", justifyContent: "space-between", alignItems: "center", marginBottom: 24 }}>
        <h1 style={{ fontSize: 24, margin: 0 }}>
          {tenant.name} <span style={{ color: "#94a3b8", fontSize: 16 }}>— Dashboard</span>
        </h1>
        <span style={{ color: "#64748b", fontSize: 14 }}>{user.email}</span>
      </header>

      <div style={{ display: "flex", gap: 16, flexWrap: "wrap", marginBottom: 28 }}>
        <Stat label="Total reviews" value={reviewCount} />
        <Stat label="Replied" value={repliedCount} />
        <Stat label="Reply rate" value={`${replyRate}%`} />
        <Stat label="Reply templates" value={templates} />
      </div>

      <section style={panel}>
        <h2 style={{ fontSize: 18, margin: "0 0 12px" }}>Recent reviews</h2>
        {reviews.length === 0 ? (
          <p style={{ color: "#64748b" }}>
            No reviews yet. Add your first review from the inbox, or share your review
            link with customers. (Inbox &amp; QR generator arrive in the next update.)
          </p>
        ) : (
          <ul style={{ listStyle: "none", margin: 0, padding: 0 }}>
            {reviews.map((r) => (
              <li key={r.id} style={{ padding: "10px 0", borderBottom: "1px solid #e2e8f0" }}>
                <strong>{"⭐".repeat(r.rating)}</strong>{" "}
                <span style={{ color: "#475569" }}>{r.author ?? "Anonymous"}</span>
                <span style={{
                  marginLeft: 8, fontSize: 12, padding: "2px 8px", borderRadius: 999,
                  background: r.status === "REPLIED" ? "#dcfce7" : "#fef9c3",
                }}>{r.status}</span>
                <p style={{ margin: "4px 0 0", color: "#334155" }}>{r.body}</p>
              </li>
            ))}
          </ul>
        )}
      </section>
    </main>
  );
}

function Stat({ label, value }: { label: string; value: string | number }) {
  return (
    <div style={{ background: "#fff", border: "1px solid #e5e7eb", borderRadius: 12, padding: "14px 20px", minWidth: 150 }}>
      <div style={{ fontSize: 13, color: "#64748b" }}>{label}</div>
      <div style={{ fontSize: 26, fontWeight: 700 }}>{value}</div>
    </div>
  );
}

const panel: React.CSSProperties = {
  background: "#fff",
  border: "1px solid #e5e7eb",
  borderRadius: 12,
  padding: 20,
  maxWidth: 760,
};
