"use client";

import { useEffect, useRef } from "react";
import Lenis from "lenis";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";

gsap.registerPlugin(ScrollTrigger);

export default function SmoothScroll({ children }: { children: React.ReactNode }) {
  const lenisRef = useRef<Lenis | null>(null);

  useEffect(() => {
    const lenis = new Lenis({
      duration: 0.95,
      easing: (t) => Math.min(1, 1.001 - Math.pow(2, -10 * t)),
      orientation: "vertical",
      gestureOrientation: "vertical",
      smoothWheel: true,
      wheelMultiplier: 0.95,
      touchMultiplier: 1.5,
    });

    lenisRef.current = lenis;
    (window as any).__lenis = lenis;

    // Sync Lenis with GSAP ScrollTrigger
    lenis.on("scroll", ScrollTrigger.update);

    const tickerCallback = (time: number) => {
      lenis.raf(time * 1000);
    };
    gsap.ticker.add(tickerCallback);
    gsap.ticker.lagSmoothing(0);

    // 1. True GSAP Scrub Parallax for [data-speed] layers
    const ctx = gsap.context(() => {
      gsap.utils.toArray<HTMLElement>("[data-speed]").forEach((el) => {
        const speed = parseFloat(el.dataset.speed || "1");
        if (speed === 1) return;
        gsap.to(el, {
          y: () => (1 - speed) * 180,
          ease: "none",
          scrollTrigger: {
            trigger: el,
            start: "top bottom",
            end: "bottom top",
            scrub: true,
          },
        });
      });
    });

    // 2. Lenis Tricks: Stop / Start / Toggle & Smooth Anchor Links
    const handleLenisStop = () => lenis.stop();
    const handleLenisStart = () => lenis.start();
    const handleLenisToggle = () => {
      if ((lenis as any).isStopped) {
        lenis.start();
      } else {
        lenis.stop();
      }
    };

    window.addEventListener("lenis-stop", handleLenisStop);
    window.addEventListener("lenis-start", handleLenisStart);
    window.addEventListener("lenis-toggle", handleLenisToggle);

    const handleClick = (e: MouseEvent) => {
      const target = e.target as HTMLElement | null;
      if (!target) return;

      if (target.closest("[data-lenis-stop]")) {
        lenis.stop();
      } else if (target.closest("[data-lenis-start]")) {
        lenis.start();
      } else if (target.closest("[data-lenis-toggle]")) {
        handleLenisToggle();
      }

      const anchor = target.closest('a[href^="#"]') as HTMLAnchorElement | null;
      if (anchor) {
        const href = anchor.getAttribute("href");
        if (href && href.length > 1) {
          const section = document.querySelector(href);
          if (section) {
            e.preventDefault();
            lenis.scrollTo(section as HTMLElement, {
              offset: -60,
              duration: 0.9,
            });
            window.history.pushState(null, "", href);
          }
        }
      }
    };

    document.addEventListener("click", handleClick);

    return () => {
      ctx.revert();
      gsap.ticker.remove(tickerCallback);
      lenis.off("scroll", ScrollTrigger.update);
      window.removeEventListener("lenis-stop", handleLenisStop);
      window.removeEventListener("lenis-start", handleLenisStart);
      window.removeEventListener("lenis-toggle", handleLenisToggle);
      document.removeEventListener("click", handleClick);
      lenis.destroy();
      delete (window as any).__lenis;
    };
  }, []);

  return <>{children}</>;
}
