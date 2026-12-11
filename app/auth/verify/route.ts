import { NextResponse } from "next/server";
import { getOrCreateUser, createSessionToken, consumeMagicToken } from "@/lib/auth";

export async function GET(request: Request) {
  const url = new URL(request.url);
  const email = url.searchParams.get("email") ?? "";
  const token = url.searchParams.get("token") ?? "";

  const verifiedEmail = await consumeMagicToken(email, token);
  if (!verifiedEmail) {
    return NextResponse.redirect(new URL("/login?error=expired", url.origin));
  }
  const user = await getOrCreateUser(verifiedEmail);
  await createSessionToken(user.id);
  return NextResponse.redirect(new URL("/onboarding", url.origin));
}
