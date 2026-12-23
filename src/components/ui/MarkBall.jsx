import { useId } from "react";

/* Centre-line of the infinity band, in the mark image's own 640×287 space. */
const INFINITY_PATH =
  "M319 143C246 82 209 27 141 27C73 27 26 91 26 140C26 209 79 261 147 261C215 261 246 205 319 143C392 82 426 25 496 25C559 25 614 76 614 142C614 208 558 260 496 260C425 260 392 205 319 143Z";

/** The gold ball that travels around the infinity mark. Render inside an SVG. */
export default function MarkBall() {
  const id = `ball${useId().replace(/[^\w-]/g, "")}`;
  return (
    <g>
      <defs>
        <radialGradient id={id} cx="36%" cy="30%" r="75%">
          <stop offset="0%" stopColor="#fff3c9" />
          <stop offset="28%" stopColor="#e9c063" />
          <stop offset="68%" stopColor="#b57d1f" />
          <stop offset="100%" stopColor="#6e4708" />
        </radialGradient>
      </defs>
      <circle cx="3" cy="8" r="32" fill="#1a1405" opacity="0.28" />
      <circle r="32" fill={`url(#${id})`} />
      <animateMotion dur="9.17s" repeatCount="indefinite" path={INFINITY_PATH} />
    </g>
  );
}
