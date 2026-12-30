import { PROJECT_STATUSES, PROJECT_TYPES } from "./types";

/** Single source of truth for human-readable labels (DRY). */
export function typeLabel(value: string): string {
  return PROJECT_TYPES.find((t) => t.value === value)?.label ?? value;
}

export function statusLabel(value: string): string {
  return PROJECT_STATUSES.find((s) => s.value === value)?.label ?? value;
}

/**
 * Badge color maps keyed by the raw data values. Both fall back gracefully:
 * an unknown value just renders the default badge style with its raw text.
 */
export const STATUS_BADGE_CLASSES: Record<string, string> = {
  active: "bg-emerald-100 text-emerald-800 border-emerald-200",
  "in-progress": "bg-blue-100 text-blue-800 border-blue-200",
  completed: "bg-neutral-200 text-neutral-700 border-neutral-300",
  "on-hold": "bg-amber-100 text-amber-800 border-amber-200",
};

export const TYPE_BADGE_CLASSES: Record<string, string> = {
  gov: "bg-indigo-100 text-indigo-800 border-indigo-200",
  soft: "bg-rose-100 text-rose-800 border-rose-200",
};
