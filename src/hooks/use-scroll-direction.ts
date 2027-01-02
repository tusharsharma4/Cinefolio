'use client';

import { useEffect, useRef, useState } from 'react';

interface UseScrollHideOptions {
  /** Minimum scroll position from top before hiding is allowed (px). */
  topOffset?: number;
  /** Minimum downward delta before hiding (px). */
  hideThreshold?: number;
  /** Minimum upward delta before showing (px). */
  showThreshold?: number;
  /** Reset visibility whenever this value changes (e.g. pathname). */
  resetKey?: string | null;
  /** Force visible (e.g. when a menu or modal is open). */
  disabled?: boolean;
}

export function useScrollHide({
  topOffset = 56,
  hideThreshold = 10,
  showThreshold = 6,
  resetKey,
  disabled = false,
}: UseScrollHideOptions = {}): boolean {
  const [state, setState] = useState<{ hidden: boolean; key: string | null | undefined }>({
    hidden: false,
    key: resetKey,
  });
  const lastScrollY = useRef(0);
  const ticking = useRef(false);

  useEffect(() => {
    if (disabled) return;

    lastScrollY.current = window.scrollY;

    const onScroll = () => {
      if (ticking.current) return;
      ticking.current = true;

      window.requestAnimationFrame(() => {
        ticking.current = false;
        const maxScroll = Math.max(
          0,
          document.documentElement.scrollHeight - window.innerHeight
        );
        // Clamp against iOS overscroll bounce at top/bottom.
        const currentY = Math.min(Math.max(window.scrollY, 0), maxScroll);
        const delta = currentY - lastScrollY.current;

        if (currentY <= topOffset || maxScroll <= topOffset) {
          setState({ hidden: false, key: resetKey });
          lastScrollY.current = currentY;
          return;
        }

        if (delta > hideThreshold) {
          setState({ hidden: true, key: resetKey });
          lastScrollY.current = currentY;
        } else if (delta < -showThreshold) {
          setState({ hidden: false, key: resetKey });
          lastScrollY.current = currentY;
        }
      });
    };

    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, [disabled, hideThreshold, resetKey, showThreshold, topOffset]);

  if (disabled || state.key !== resetKey) return false;
  return state.hidden;
}
