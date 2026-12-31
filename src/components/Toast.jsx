export function Toast({ message, isVisible }) {
  return (
    <div
      className={`toast ${isVisible ? "is-visible" : ""}`}
      role="status"
      aria-live="polite"
      aria-atomic="true"
    >
      {message}
    </div>
  );
}
