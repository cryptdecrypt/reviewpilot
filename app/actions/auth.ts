"use server";

import { redirect } from "next/navigation";
import { headers } from "next/headers";
import {
  createMagicToken,
  getOrCreateUser,
  createSessionToken,
  consumeMagicToken,
} from "@/lib/auth";
import { sendMagicLink } from "@/lib/mailer";

async function baseUrl(): Promise<string> {
  if (process.env.NEXT_PUBLIC_APP_URL) return process.env.NEXT_PUBLIC_APP_URL;
  const h = await headers();
  const proto = h.get("x-forwarded-proto") ?? "http";
  const host = h.get("host") ?? "localhost:3000";
  return `${proto}://${host}`;
}

export async function requestLoginAction(
  _prev: { error?: string; devLink?: string; sent?: boolean },
  formData: FormData
) {
  const email = String(formData.get("email") ?? "").trim().toLowerCase();
  if (!/^[^@\s]+@[^@\s]+\.[^@\s]+$/.test(email)) {
    return { error: "Please enter a valid email address." };
  }
  const token = await createMagicToken(email);
  const link = `${await baseUrl()}/auth/verify?email=${encodeURIComponent(email)}&token=${token}`;
  const { delivered } = await sendMagicLink(email, link);
  // Staging fallback: expose the link only when SMTP is not configured.
  return { sent: true, devLink: delivered ? undefined : link };
}

export async function verifyMagicLinkAction(
  email: string,
  token: string
): Promise<{ ok: boolean }> {
  const magicEmail = await consumeMagicToken(email, token);
  if (!magicEmail) return { ok: false };
  const user = await getOrCreateUser(magicEmail);
  await createSessionToken(user.id);
  return { ok: true };
}

export async function signOutAction() {
  redirect("/");
}
