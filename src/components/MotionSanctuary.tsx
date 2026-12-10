"use client";

import { useEffect, useRef, useState } from "react";
import { Locale } from "@/lib/i18n";

/**
 * Subtle continuous gold progress thread pinned along the top edge of the viewport.
 * Driven solely by GPU `scaleX` transforms inside `requestAnimationFrame`.
 */
export function ScrollProgressThread({ locale }: { locale: Locale }) {
  const [progress, setProgress] = useState(0);

  useEffect(() => {
    const prefersReduced = window.matchMedia(
      "(prefers-reduced-motion: reduce)"
    ).matches;
    if (prefersReduced) return;

    let rafId = 0;

    const update = () => {
      rafId = 0;
      const scrollTop = window.scrollY;
      const maxScroll =
        document.documentElement.scrollHeight - window.innerHeight;
      const ratio =
        maxScroll > 0 ? Math.min(1, Math.max(0, scrollTop / maxScroll)) : 0;
      setProgress(ratio);
    };

    const onScroll = () => {
      if (rafId) return;
      rafId = window.requestAnimationFrame(update);
    };

    update();
    window.addEventListener("scroll", onScroll, { passive: true });
    window.addEventListener("resize", onScroll, { passive: true });
    return () => {
      if (rafId) window.cancelAnimationFrame(rafId);
      window.removeEventListener("scroll", onScroll);
      window.removeEventListener("resize", onScroll);
    };
  }, []);

  return (
    <div
      aria-hidden="true"
      className="pointer-events-none fixed inset-x-0 top-0 z-50 h-[2px] bg-transparent"
    >
      <div
        className="h-full w-full bg-gradient-to-r from-[#2A8772] via-[#E0B866] to-[#F5DFA4] transition-transform duration-75 ease-out"
        style={{
          transform: `scaleX(${progress})`,
          transformOrigin: locale === "ar" ? "right center" : "left center",
        }}
      />
    </div>
  );
}

/**
 * Progressive scroll-reveal wrapper using a single one-shot IntersectionObserver.
 * SSR content renders visible immediately; elements below the fold animate cleanly into view.
 */
export function ScrollReveal({
  children,
  className = "",
  delayMs = 0,
  variant = "up",
}: {
  children: React.ReactNode;
  className?: string;
  delayMs?: number;
  variant?: "up" | "side" | "line";
}) {
  const ref = useRef<HTMLDivElement>(null);
  const [state, setState] = useState<
    "visible" | "hidden" | "hidden-side"
  >("visible");

  useEffect(() => {
    const el = ref.current;
    if (!el) return;

    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) {
      return;
    }

    const rect = el.getBoundingClientRect();
    // Only stage elements genuinely below the initial viewport so Hero/LCP stays instant
    if (rect.top <= window.innerHeight * 0.94) {
      return;
    }

    const hiddenState =
      variant === "side" ? "hidden-side" : ("hidden" as const);
    let observer: IntersectionObserver | null = null;
    const rafInit = window.requestAnimationFrame(() => {
      setState(hiddenState);

      observer = new IntersectionObserver(
        (entries) => {
          for (const entry of entries) {
            if (entry.isIntersecting) {
              setState("visible");
              observer?.disconnect();
              break;
            }
          }
        },
        {
          rootMargin: "0px 0px -6% 0px",
          threshold: 0.08,
        }
      );

      observer.observe(el);
    });

    return () => {
      window.cancelAnimationFrame(rafInit);
      observer?.disconnect();
    };
  }, [variant]);

  const baseClass =
    variant === "line" ? "sanctuary-line-draw" : "sanctuary-reveal";

  return (
    <div
      ref={ref}
      data-reveal={state}
      style={
        delayMs > 0
          ? { transitionDelay: `${delayMs}ms` }
          : undefined
      }
      className={`${baseClass} ${className}`}
    >
      {children}
    </div>
  );
}

/**
 * Lightweight GPU-only vertical drift wrapper triggered only near the viewport.
 */
export function ParallaxWatermark({
  children,
  speed = 0.09,
  className = "",
}: {
  children: React.ReactNode;
  speed?: number;
  className?: string;
}) {
  const ref = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) {
      return;
    }

    let rafId = 0;

    const update = () => {
      rafId = 0;
      const rect = el.getBoundingClientRect();
      const vh = window.innerHeight;
      if (rect.bottom < -120 || rect.top > vh + 120) return;

      const centerOffset = rect.top + rect.height / 2 - vh / 2;
      const shift = Math.max(-28, Math.min(28, centerOffset * speed));
      el.style.transform = `translate3d(0, ${shift.toFixed(1)}px, 0)`;
    };

    const onScroll = () => {
      if (rafId) return;
      rafId = window.requestAnimationFrame(update);
    };

    update();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => {
      if (rafId) window.cancelAnimationFrame(rafId);
      window.removeEventListener("scroll", onScroll);
    };
  }, [speed]);

  return (
    <div
      ref={ref}
      className={className}
      style={{ willChange: "transform" }}
    >
      {children}
    </div>
  );
}

/**
 * Smooth numeric count-up preserving formatted initial text in SSR HTML.
 */
export function CountUpMetric({
  value,
  className = "",
}: {
  value: string;
  className?: string;
}) {
  const ref = useRef<HTMLSpanElement>(null);
  const hasDigits = /^[0-9,]+$/.test(value.trim());
  const target = hasDigits ? Number.parseInt(value.replace(/,/g, ""), 10) : 0;
  const [display, setDisplay] = useState(value);
  const animatedRef = useRef(false);

  useEffect(() => {
    const el = ref.current;
    if (!el || !hasDigits || target <= 0 || animatedRef.current) return;
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) {
      return;
    }

    const startAnimation = () => {
      if (animatedRef.current) return;
      animatedRef.current = true;
      const duration = target > 1000 ? 900 : 520;
      const start = performance.now();

      const tick = (now: number) => {
        const t = Math.min(1, (now - start) / duration);
        const eased = 1 - Math.pow(1 - t, 3);
        const current = Math.round(eased * target);
        setDisplay(current.toLocaleString("en-US"));
        if (t < 1) {
          window.requestAnimationFrame(tick);
        } else {
          setDisplay(value);
        }
      };

      window.requestAnimationFrame(tick);
    };

    const observer = new IntersectionObserver(
      (entries) => {
        if (entries.some((e) => e.isIntersecting)) {
          startAnimation();
          observer.disconnect();
        }
      },
      { threshold: 0.25 }
    );

    observer.observe(el);
    return () => observer.disconnect();
  }, [hasDigits, target, value]);

  return (
    <span ref={ref} className={className}>
      {display}
    </span>
  );
}
