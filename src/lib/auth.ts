/**
 * Server-side auth: whitelist lookup + session cookie management.
 * `server-only` makes any accidental client import a build error, so the
 * whitelist (with passwords) can never leak into the browser bundle.
 */
import "server-only";
import { cookies } from "next/headers";
import { createSessionToken, verifySessionToken, SESSION_COOKIE } from "./session";
import type { SessionUser, WhitelistUser } from "./types";

/** Parse the WHITELIST_USERS env JSON; invalid/missing JSON → nobody can log in. */
function getWhitelist(): WhitelistUser[] {
  try {
    return JSON.parse(process.env.WHITELIST_USERS ?? "[]") as WhitelistUser[];
  } catch {
    return [];
  }
}

/**
 * Validate credentials against the env whitelist.
 * Username match is case-insensitive and trimmed; password is exact.
 * @returns The session-safe user (no password) or `null` on failure.
 */
export function authenticate(username: string, password: string): SessionUser | null {
  const match = getWhitelist().find(
    (u) => u.username.toLowerCase() === username.trim().toLowerCase() && u.password === password
  );
  return match ? { username: match.username, name: match.name } : null;
}

/** Sign the user into a 7-day HttpOnly cookie (secure in production). */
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

/** Log out: remove the session cookie. */
export async function destroySession(): Promise<void> {
  (await cookies()).delete(SESSION_COOKIE);
}

/** Current user from the request's cookie, or `null` if absent/invalid. */
export async function getSession(): Promise<SessionUser | null> {
  const token = (await cookies()).get(SESSION_COOKIE)?.value;
  return verifySessionToken(token);
}
