"use client";

import { useEffect, useMemo, useRef } from "react";

/**
 * Returns a debounced version of `callback`.
 *
 * - The returned function has a **stable identity** across renders (safe to
 *   pass as a prop or use in dependency arrays without re-triggering effects).
 * - Always invokes the **latest** `callback` (kept in a ref), so stale-closure
 *   bugs are avoided even though the debounced wrapper itself never changes.
 * - Any pending invocation is cancelled on unmount, so it never fires against
 *   an unmounted component.
 *
 * @param callback The function to debounce (e.g. a URL/search-param update).
 * @param delay    Quiet period in ms before the callback fires. Default 400.
 * @returns A debounced function with the same arguments as `callback`.
 *
 * @example
 * const debouncedSearch = useDebouncedCallback((q: string) => setParam("q", q), 400);
 * <Input onChange={(e) => debouncedSearch(e.target.value)} />
 */
export function useDebouncedCallback<Args extends unknown[]>(
  callback: (...args: Args) => void,
  delay = 400
): (...args: Args) => void {
  // Latest callback, read at fire time — not at debounce-creation time.
  const callbackRef = useRef(callback);
  const timerRef = useRef<ReturnType<typeof setTimeout> | null>(null);

  useEffect(() => {
    callbackRef.current = callback;
  }, [callback]);

  // Cancel any pending call on unmount.
  useEffect(() => {
    return () => {
      if (timerRef.current) clearTimeout(timerRef.current);
    };
  }, []);

  // Memoized so consumers get the same function reference every render;
  // each call resets the timer, so only the last call within `delay` fires.
  return useMemo(
    () =>
      (...args: Args) => {
        if (timerRef.current) clearTimeout(timerRef.current);
        timerRef.current = setTimeout(() => callbackRef.current(...args), delay);
      },
    [delay]
  );
}
