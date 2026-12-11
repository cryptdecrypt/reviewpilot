import { NextResponse } from "next/server";
import { getOrCreateUser, createSessionToken, consumeMagicToken } from "@/lib/auth";

export async function GET(request: Request) {
  const url = new URL(request.url);
  const email = url.searchParams.get("email") ?? "";
  const token = url.searchParams.get("token") ?? "";

  const verifiedEmail = await consumeMagicToken(email, token);
  if (!verifiedEmail) {
    // Relative Location: always stays on the host the user is browsing.
    return new NextResponse(null, { status: 303, headers: { Location: "/login?error=expired" } });
  }
  const user = await getOrCreateUser(verifiedEmail);
  const secure = request.headers.get("x-forwarded-proto") === "https" ||
    url.protocol === "https:";
  await createSessionToken(user.id, secure);
  return new NextResponse(null, { status: 303, headers: { Location: "/onboarding" } });
}
