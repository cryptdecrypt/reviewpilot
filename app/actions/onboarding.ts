"use server";

import { redirect } from "next/navigation";
import { getCurrentUser, getCurrentTenant } from "@/lib/auth";
import { prisma } from "@/lib/prisma";

const SEED_TEMPLATES = [
  { sentiment: "POSITIVE" as const, title: "Thank you — 5 stars", body: "Thank you so much for the wonderful review! We're delighted you had a great experience and we look forward to welcoming you back soon." },
  { sentiment: "POSITIVE" as const, title: "Thank you — mention of staff", body: "Thank you for the kind words! We'll be sure to share your feedback with our team — it means a lot to them. See you next time!" },
  { sentiment: "POSITIVE" as const, title: "Thank you — first-time visitor", body: "Thanks for giving us a try! We're so glad your first visit was a great one, and we'd love to welcome you again soon." },
  { sentiment: "NEUTRAL" as const, title: "3 stars — invite specifics", body: "Thank you for your honest feedback. We'd love to learn more about your experience so we can improve — please reach out to us directly. We hope to see you again!" },
  { sentiment: "NEUTRAL" as const, title: "Mixed experience", body: "Thank you for taking the time to share your experience. We're glad some things went well, and we take your suggestions seriously as we work to improve." },
  { sentiment: "NEGATIVE" as const, title: "Apology — general", body: "We're truly sorry your experience didn't meet expectations. This isn't the standard we aim for. We'd appreciate the chance to make it right — please contact us directly so we can resolve this." },
  { sentiment: "NEGATIVE" as const, title: "Apology — service issue", body: "We sincerely apologize for the service you received. Thank you for bringing it to our attention — we're addressing this with our team immediately and would welcome the chance to make it up to you." },
  { sentiment: "NEGATIVE" as const, title: "Apology — wait time", body: "We're sorry for the long wait you experienced. Your time matters to us, and we're working on improving our process. Please give us another chance to serve you better." },
];

export async function createTenantAction(formData: FormData) {
  const user = await getCurrentUser();
  if (!user) redirect("/login");

  const existing = await getCurrentTenant();
  if (existing) redirect("/dashboard");

  const name = String(formData.get("businessName") ?? "").trim();
  const industry = String(formData.get("industry") ?? "general");
  const locationName = String(formData.get("locationName") ?? "").trim() || name;
  if (!name) redirect("/onboarding?error=name");

  const tenant = await prisma.tenant.create({
    data: {
      name,
      industry,
      members: { create: { userId: user.id, role: "OWNER" } },
      locations: { create: { name: locationName } },
      templates: { create: SEED_TEMPLATES },
      subscription: { create: { plan: "STARTER", status: "TRIALING", trialEndsAt: new Date(Date.now() + 14 * 864e5) } },
    },
  });

  redirect("/dashboard");
}
