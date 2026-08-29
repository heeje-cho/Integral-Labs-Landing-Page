import { useEffect } from "react";

interface ScrollTargetRoot {
  getElementById(id: string): { scrollIntoView(): void } | null;
}

export function scrollToHash(
  hash: string,
  root: ScrollTargetRoot,
): boolean {
  if (!hash.startsWith("#") || hash.length === 1) {
    return false;
  }

  const target = root.getElementById(hash.slice(1));
  if (!target) {
    return false;
  }

  target.scrollIntoView();
  return true;
}

export function useScrollToHash(pathname: string) {
  useEffect(() => {
    if (pathname !== "/" || typeof window === "undefined") {
      return;
    }

    const frame = window.requestAnimationFrame(() => {
      scrollToHash(window.location.hash, document);
    });

    return () => window.cancelAnimationFrame(frame);
  }, [pathname]);
}
