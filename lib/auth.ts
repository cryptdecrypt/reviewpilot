import "server-only";
import { randomBytes } from "crypto";
import { cookies } from "next/headers";
import { prisma } from "./prisma";

export const SESSION_COOKIE = "rp_session";
const SESSION_TTL_MS = 1000 * 60 * 60 * 24 * 30; // 30 days

export async function createSessionToken(userId: string): Promise<string> {
  const token = randomBytes(32).toString("hex");
  await prisma.session.create({
    data: { userId, token, expiresAt: new Date(Date.now() + SESSION_TTL_MS) },
  });
  const jar = await cookies();
  jar.set(SESSION_COOKIE, token, {
    httpOnly: true,
    secure: process.env.NODE_ENV === "production",
    sameSite: "lax",
    maxAge: SESSION_TTL_MS / 1000,
    path: "/",
  });
  return token;
}

export async function getCurrentUser() {
  const jar = await cookies();
  const token = jar.get(SESSION_COOKIE)?.value;
  if (!token) return null;
  const session = await prisma.session.findUnique({
    where: { token },
    include: { user: true },
  });
  if (!session || session.expiresAt < new Date()) return null;
  return session.user;
}

export async function getCurrentTenant() {
  const user = await getCurrentUser();
  if (!user) return null;
  const membership = await prisma.membership.findFirst({
    where: { userId: user.id },
    include: { tenant: true },
  });
  return membership?.tenant ?? null;
}

export async function createMagicToken(email: string): Promise<string> {
  const token = randomBytes(24).toString("hex");
  await prisma.session.deleteMany({ where: { token: { startsWith: "magic:" }, userId: email } });
  await prisma.session.create({
    data: {
      userId: email,
      token: `magic:${token}`,
      expiresAt: new Date(Date.now() + 1000 * 60 * 15),
    },
  });
  return token;
}

export async function consumeMagicToken(email: string, token: string) {
  const record = await prisma.session.findUnique({
    where: { token: `magic:${token}` },
  });
  if (!record || record.userId !== email || record.expiresAt < new Date()) return null;
  await prisma.session.delete({ where: { id: record.id } });
  return email;
}

export async function getOrCreateUser(email: string) {
  return prisma.user.upsert({
    where: { email },
    update: {},
    create: { email },
  });
}
