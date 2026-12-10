"use client";

import Link from "next/link";
import { usePathname, useRouter } from "next/navigation";
import { createContext, useCallback, useContext, useEffect, useRef, useState } from "react";
import type { MouseEvent, ReactNode } from "react";
import styles from "./page-transition.module.css";

type Destination = "/" | "/os";
type Transition = { destination: Destination; phase: "entering" | "leaving" };

const TransitionContext = createContext<{ navigate: (destination: Destination) => void } | null>(null);

export function PageTransitionProvider({ children }: { children: ReactNode }) {
  const router = useRouter();
  const pathname = usePathname();
  const [transition, setTransition] = useState<Transition | null>(null);
  const active = useRef(false);
  const timers = useRef<number[]>([]);

  const clearTimers = useCallback(() => {
    timers.current.forEach(window.clearTimeout);
    timers.current = [];
  }, []);

  useEffect(() => () => clearTimers(), [clearTimers]);

  const navigate = useCallback((destination: Destination) => {
    if (active.current || destination === pathname) return;
    active.current = true;
    setTransition({ destination, phase: "entering" });
    const reducedMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    timers.current.push(window.setTimeout(() => router.push(destination), reducedMotion ? 0 : 480));
    timers.current.push(window.setTimeout(() => window.location.assign(destination), 12000));
  }, [pathname, router]);

  useEffect(() => {
    if (!transition || pathname !== transition.destination || transition.phase !== "entering") return;
    const reducedMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    const reveal = window.setTimeout(() => {
      setTransition((current) => current ? { ...current, phase: "leaving" } : null);
      timers.current.push(window.setTimeout(() => {
        clearTimers();
        active.current = false;
        setTransition(null);
      }, reducedMotion ? 0 : 650));
    }, reducedMotion ? 0 : 300);
    timers.current.push(reveal);
  }, [pathname, transition, clearTimers]);

  return (
    <TransitionContext.Provider value={{ navigate }}>
      {children}
      {transition && (
        <div
          className={`${styles.screen} ${transition.phase === "leaving" ? styles.leaving : ""}`}
          role="status"
          aria-live="polite"
          aria-label={transition.destination === "/os" ? "Opening the desktop" : "Returning home"}
        >
          <div className={styles.glow} aria-hidden="true" />
          <div className={styles.loader} aria-hidden="true">
            {Array.from({ length: 20 }, (_, index) => (
              <span key={index} className={styles.pixel} style={{ animationDelay: `${index * 45}ms` }} />
            ))}
          </div>
        </div>
      )}
    </TransitionContext.Provider>
  );
}

export function usePageTransition() {
  const context = useContext(TransitionContext);
  if (!context) throw new Error("usePageTransition must be used inside PageTransitionProvider");
  return context;
}

export function TransitionLink({ href, className, children }: { href: Destination; className?: string; children: ReactNode }) {
  const { navigate } = usePageTransition();

  const onClick = (event: MouseEvent<HTMLAnchorElement>) => {
    if (event.defaultPrevented || event.button !== 0 || event.metaKey || event.ctrlKey || event.shiftKey || event.altKey) return;
    event.preventDefault();
    navigate(href);
  };

  return <Link href={href} className={className} onClick={onClick}>{children}</Link>;
}
