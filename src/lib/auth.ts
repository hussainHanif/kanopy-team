import "server-only";
import { cookies } from "next/headers";
import { createSessionToken, verifySessionToken, SESSION_COOKIE } from "./session";
import type { SessionUser, WhitelistUser } from "./types";

function getWhitelist(): WhitelistUser[] {
  try {
    return JSON.parse(process.env.WHITELIST_USERS ?? "[]") as WhitelistUser[];
  } catch {
    return [];
  }
}

/** Validates credentials against the env whitelist; returns the user or null. */
export function authenticate(username: string, password: string): SessionUser | null {
  const match = getWhitelist().find(
    (u) => u.username.toLowerCase() === username.trim().toLowerCase() && u.password === password
  );
  return match ? { username: match.username, name: match.name } : null;
}

export async function createSession(user: SessionUser): Promise<void> {
  const token = await createSessionToken(user);
  (await cookies()).set(SESSION_COOKIE, token, {
    httpOnly: true,
    sameSite: "lax",
    secure: process.env.NODE_ENV === "production",
    path: "/",
    maxAge: 60 * 60 * 24 * 7, // 7 days
  });
}

export async function destroySession(): Promise<void> {
  (await cookies()).delete(SESSION_COOKIE);
}

export async function getSession(): Promise<SessionUser | null> {
  const token = (await cookies()).get(SESSION_COOKIE)?.value;
  return verifySessionToken(token);
}
