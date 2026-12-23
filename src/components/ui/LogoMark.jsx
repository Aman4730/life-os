import oneosMark from "../../assets/oneos-mark.png";
import oneosMarkBase from "../../assets/oneos-mark-base.png";
import MarkBall from "./MarkBall";
import "./Logo.css";

/**
 * The animated OneOS infinity logomark on its own (no wordmark, no link): the
 * logo's gold ball travels around the infinity. Reduced-motion users get the
 * static official mark. Pass `onDark` to render it inside a light chip so it
 * stays legible over dark backgrounds.
 *
 * @param {number} size    Mark height in px (width scales to the 1.81 ratio).
 * @param {boolean} onDark Wrap in a light chip for dark backgrounds.
 */
export default function LogoMark({ size = 30, onDark = false, className = "" }) {
  const prefersReduced =
    typeof window !== "undefined" &&
    window.matchMedia?.("(prefers-reduced-motion: reduce)").matches;

  return (
    <span
      className={`logo__mark ${onDark ? "logo__mark--on-dark" : ""} ${className}`.trim()}
      style={{ height: size, width: size * 1.81 }}
    >
      {prefersReduced ? (
        <img className="logo__img" src={oneosMark} alt="" draggable={false} />
      ) : (
        <svg
          className="logo__img"
          viewBox="-10 -10 660 307"
          aria-hidden="true"
          focusable="false"
        >
          <image href={oneosMarkBase} width="640" height="287" />
          <MarkBall />
        </svg>
      )}
    </span>
  );
}
