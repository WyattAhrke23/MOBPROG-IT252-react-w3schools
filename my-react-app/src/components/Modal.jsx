import { createPortal } from "react-dom";

export default function Modal({ open, onClose, children }) {
  if (!open) return null;
  return createPortal(
    <div
      style={{ position: "fixed", inset: 0, background: "rgba(0,0,0,.5)", display: "grid", placeItems: "center" }}
      onClick={onClose}
    >
      <div
        style={{ background: "var(--bg)", color: "var(--text)", padding: 24, borderRadius: 8 }}
        onClick={(e) => e.stopPropagation()}
      >
        {children}
        <button onClick={onClose}>Close</button>
      </div>
    </div>,
    document.body
  );
}