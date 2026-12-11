import { redirect } from "next/navigation";
import { getCurrentUser, getCurrentTenant } from "@/lib/auth";
import { createTenantAction } from "@/app/actions/onboarding";

const INDUSTRIES = ["general", "restaurant", "cafe", "salon", "clinic", "automotive", "retail", "hotel"];

export default async function OnboardingPage() {
  const user = await getCurrentUser();
  if (!user) redirect("/login");
  const tenant = await getCurrentTenant();
  if (tenant) redirect("/dashboard");

  return (
    <main style={{ minHeight: "100vh", padding: 40, background: "#f8fafc" }}>
      <div style={card}>
        <h1 style={{ fontSize: 26, margin: "0 0 8px" }}>Set up your business</h1>
        <p style={{ color: "#666", margin: "0 0 24px" }}>
          Two quick questions and you&apos;re in.
        </p>
        <form action={createTenantAction} style={{ display: "flex", flexDirection: "column", gap: 14 }}>
          <label style={label}>
            Business name
            <input name="businessName" required placeholder="Warung Bu Sari" style={input} />
          </label>
          <label style={label}>
            Industry
            <select name="industry" style={input} defaultValue="general">
              {INDUSTRIES.map((i) => (
                <option key={i} value={i}>
                  {i.charAt(0).toUpperCase() + i.slice(1)}
                </option>
              ))}
            </select>
          </label>
          <label style={label}>
            Main location name (optional)
            <input name="locationName" placeholder="Main branch" style={input} />
          </label>
          <button type="submit" style={btn}>
            Create my dashboard →
          </button>
        </form>
      </div>
    </main>
  );
}

const card: React.CSSProperties = {
  background: "#fff",
  border: "1px solid #e5e7eb",
  borderRadius: 16,
  padding: 32,
  maxWidth: 480,
  margin: "60px auto",
  boxShadow: "0 4px 24px rgba(0,0,0,0.06)",
};
const label: React.CSSProperties = { display: "flex", flexDirection: "column", gap: 6, fontSize: 14, fontWeight: 600 };
const input: React.CSSProperties = {
  padding: "11px 14px",
  borderRadius: 8,
  border: "1px solid #d1d5db",
  fontSize: 15,
  fontWeight: 400,
};
const btn: React.CSSProperties = {
  background: "#4f46e5",
  color: "#fff",
  border: "none",
  borderRadius: 8,
  padding: "12px 16px",
  fontSize: 15,
  fontWeight: 600,
  cursor: "pointer",
};
