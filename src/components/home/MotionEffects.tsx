"use client";

import { useEffect } from "react";

const REVEAL_SELECTOR = "[data-reveal]";

export default function MotionEffects() {
  useEffect(() => {
    if (
      !("IntersectionObserver" in window) ||
      window.matchMedia("(prefers-reduced-motion: reduce)").matches
    ) {
      return;
    }

    const root = document.documentElement;

    const intersection = new IntersectionObserver(
      (entries) => {
        for (const entry of entries) {
          if (!entry.isIntersecting) continue;
          (entry.target as HTMLElement).dataset.revealed = "animate";
          intersection.unobserve(entry.target);
        }
      },
      { rootMargin: "0px 0px -10% 0px" },
    );

    const track = (element: HTMLElement) => {
      if (!element.dataset.revealed) intersection.observe(element);
    };

    // Content already on screen at load is shown as-is so it doesn't flash out and back in.
    document.querySelectorAll<HTMLElement>(REVEAL_SELECTOR).forEach((element) => {
      const { top, bottom } = element.getBoundingClientRect();
      if (top < window.innerHeight && bottom > 0) {
        element.dataset.revealed = "instant";
      } else {
        track(element);
      }
    });

    // Keyed lists (category tabs, testimonial pages) mount fresh cards that also need tracking.
    const mutations = new MutationObserver((records) => {
      for (const record of records) {
        record.addedNodes.forEach((node) => {
          if (!(node instanceof HTMLElement)) return;
          if (node.matches(REVEAL_SELECTOR)) track(node);
          node.querySelectorAll<HTMLElement>(REVEAL_SELECTOR).forEach(track);
        });
      }
    });
    mutations.observe(document.body, { childList: true, subtree: true });

    root.dataset.revealReady = "";

    return () => {
      intersection.disconnect();
      mutations.disconnect();
      delete root.dataset.revealReady;
    };
  }, []);

  return null;
}
