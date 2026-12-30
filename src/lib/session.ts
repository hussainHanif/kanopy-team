/**
 * Stateless session tokens: `base64url(payload).base64url(hmac-sha256(payload))`.
 *
 * Uses only the Web Crypto API and btoa/atob so the SAME code runs in both the
 * Node.js runtime (server actions / pages) and the Edge runtime (middleware).
 * Do not swap in `node:crypto` or `Buffer` here — middleware would break.
 */
import type { SessionUser } from "./types";

/** Name of the HttpOnly cookie that carries the signed session token. */
export const SESSION_COOKIE = "kanopy_session";

function getSecret(): string {
  return process.env.AUTH_SECRET ?? "dev-secret";
}

// base64url helpers that work in both Node.js and the Edge runtime (middleware)
function toBase64Url(bytes: Uint8Array): string {
  let binary = "";
  bytes.forEach((b) => (binary += String.fromCharCode(b)));
  return btoa(binary).replace(/\+/g, "-").replace(/\//g, "_").replace(/=+$/, "");
}

function fromBase64Url(value: string): string {
  const base64 = value.replace(/-/g, "+").replace(/_/g, "/");
  return atob(base64);
}

async function sign(payload: string): Promise<string> {
  const key = await crypto.subtle.importKey(
    "raw",
    new TextEncoder().encode(getSecret()),
    { name: "HMAC", hash: "SHA-256" },
    false,
    ["sign"]
  );
  const sig = await crypto.subtle.sign("HMAC", key, new TextEncoder().encode(payload));
  return toBase64Url(new Uint8Array(sig));
}

/** Serialize a user into a signed token suitable for a cookie value. */
export async function createSessionToken(user: SessionUser): Promise<string> {
  const payload = toBase64Url(new TextEncoder().encode(JSON.stringify(user)));
  const signature = await sign(payload);
  return `${payload}.${signature}`;
}

/**
 * Verify a token's signature and return its user, or `null` for a missing,
 * malformed, or tampered token. Never throws — callers can treat `null` as
 * "not logged in".
 */
export async function verifySessionToken(token: string | undefined): Promise<SessionUser | null> {
  if (!token) return null;
  const [payload, signature] = token.split(".");
  if (!payload || !signature) return null;
  const expected = await sign(payload);
  if (expected !== signature) return null;
  try {
    return JSON.parse(fromBase64Url(payload)) as SessionUser;
  } catch {
    return null;
  }
}
