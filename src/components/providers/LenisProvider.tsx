"use client";

import Lenis from "lenis";
import { useEffect, useLayoutEffect, useRef } from "react";
import { usePathname } from "next/navigation";

const RESTORE_PRODUCTS_SCROLL_KEY = "restore_products_scroll";

export default function LenisProvider({ children }: { children: React.ReactNode }) {
  const lenisRef = useRef<Lenis | null>(null);
  const pathname = usePathname();
  const isPopStateRef = useRef(false);
  const scrollPositionsRef = useRef<Record<string, number>>({});

  useEffect(() => {
    // Disable native automatic scroll restoration so it doesn't fight Lenis
    if (typeof window !== "undefined" && "scrollRestoration" in window.history) {
      window.history.scrollRestoration = "manual";
    }

    const lenis = new Lenis({
      duration: 1.2,
      easing: (t) => Math.min(1, 1.001 - Math.pow(2, -10 * t)),
    });

    lenisRef.current = lenis;

    function raf(time: number) {
      lenis.raf(time);
      requestAnimationFrame(raf);
    }

    requestAnimationFrame(raf);

    const handlePopState = () => {
      isPopStateRef.current = true;
    };

    window.addEventListener("popstate", handlePopState);

    return () => {
      window.removeEventListener("popstate", handlePopState);
      lenis.destroy();
      lenisRef.current = null;
    };
  }, []);

  // Save scroll position for the active pathname
  useEffect(() => {
    const handleScroll = () => {
      scrollPositionsRef.current[pathname] = window.scrollY;
      try {
        sessionStorage.setItem(`scroll_${pathname}`, window.scrollY.toString());
      } catch {
        // ignore quota errors
      }
    };

    window.addEventListener("scroll", handleScroll, { passive: true });
    return () => window.removeEventListener("scroll", handleScroll);
  }, [pathname]);

  // Handle route change scroll before the destination is painted. Restoring in
  // an effect after paint causes a visible frame at the top of the page.
  useLayoutEffect(() => {
    let shouldRestore = isPopStateRef.current;
    isPopStateRef.current = false;

    if (pathname === "/products") {
      try {
        shouldRestore =
          shouldRestore ||
          sessionStorage.getItem(RESTORE_PRODUCTS_SCROLL_KEY) === "true";
        sessionStorage.removeItem(RESTORE_PRODUCTS_SCROLL_KEY);
      } catch {
        // Continue with the in-memory position when storage is unavailable.
      }
    }

    if (shouldRestore) {
      const savedPos =
        scrollPositionsRef.current[pathname] ??
        (typeof window !== "undefined"
          ? Number(sessionStorage.getItem(`scroll_${pathname}`) || 0)
          : 0);

      lenisRef.current?.scrollTo(savedPos, { immediate: true });
      window.scrollTo(0, savedPos);
      return;
    }

    // Scroll to top on fresh/forward route change
    window.scrollTo(0, 0);
    lenisRef.current?.scrollTo(0, { immediate: true });
  }, [pathname]);

  return <>{children}</>;
}
