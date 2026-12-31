import { useCallback } from "react";

export function SpotlightCard({ as: Tag = "div", className = "", onPointerMove, children, ...rest }) {
  const handlePointerMove = useCallback(
    (event) => {
      if (!window.matchMedia("(prefers-reduced-motion: reduce)").matches) {
        const rect = event.currentTarget.getBoundingClientRect();
        event.currentTarget.style.setProperty("--mx", `${event.clientX - rect.left}px`);
        event.currentTarget.style.setProperty("--my", `${event.clientY - rect.top}px`);
      }
      if (onPointerMove) onPointerMove(event);
    },
    [onPointerMove]
  );

  return (
    <Tag
      className={`spotlight-card ${className}`.trim()}
      onPointerMove={handlePointerMove}
      {...rest}
    >
      {children}
    </Tag>
  );
}
