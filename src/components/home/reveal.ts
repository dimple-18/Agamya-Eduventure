import type { CSSProperties } from "react";

/** Fade-up-on-scroll props (driven by `MotionEffects`); `index` staggers items in a row. */
export function reveal(index = 0) {
  return {
    "data-reveal": "",
    style: { "--reveal-index": index } as CSSProperties,
  };
}
