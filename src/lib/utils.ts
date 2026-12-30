import { clsx, type ClassValue } from "clsx";
import { twMerge } from "tailwind-merge";

/**
 * Merge class names (shadcn/ui convention).
 *
 * `clsx` resolves conditional/array/object inputs into one string, then
 * `tailwind-merge` deduplicates conflicting Tailwind utilities — the **last**
 * one wins (e.g. `cn("p-2", "p-4")` → `"p-4"`), which is what lets component
 * consumers override default styles via a `className` prop.
 */
export function cn(...inputs: ClassValue[]) {
  return twMerge(clsx(inputs));
}
