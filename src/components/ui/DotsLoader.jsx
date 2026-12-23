import "./DotsLoader.css";

/** Three-dot "flowing" loading indicator — inherits the surrounding text color. */
export default function DotsLoader({ className = "" }) {
  return (
    <span className={`dots-loader ${className}`.trim()} role="status" aria-label="Loading">
      <i />
      <i />
      <i />
    </span>
  );
}
