import { redirect } from "next/navigation";
import { verifyMagicLinkAction } from "@/app/actions/auth";

export default async function VerifyPage({
  searchParams,
}: {
  searchParams: Promise<{ email?: string; token?: string }>;
}) {
  const { email = "", token = "" } = await searchParams;
  const { ok } = await verifyMagicLinkAction(email, token);
  if (!ok) {
    return (
      <main style={{ textAlign: "center", padding: 80 }}>
        <h1>Link invalid or expired</h1>
        <p style={{ color: "#666" }}>
          Please request a new sign-in link from the <a href="/login">login page</a>.
        </p>
      </main>
    );
  }
  redirect("/onboarding");
}
