import React, { useEffect, useRef } from "react";
import { X, RotateCcw } from "lucide-react";
export default function Profile({ open, onClose, state, setState, onReset }) {
  const ref = useRef();
  useEffect(() => {
    if (!open) return;
    const key = (e) => {
      if (e.key === "Escape") onClose();
      if (e.key === "Tab") {
        const a = [...ref.current.querySelectorAll("button,input")];
        if (!a.length) return;
        const first = a[0],
          last = a.at(-1);
        if (e.shiftKey && document.activeElement === first) {
          e.preventDefault();
          last.focus();
        } else if (!e.shiftKey && document.activeElement === last) {
          e.preventDefault();
          first.focus();
        }
      }
    };
    document.addEventListener("keydown", key);
    setTimeout(() => ref.current?.querySelector("input")?.focus());
    return () => document.removeEventListener("keydown", key);
  }, [open, onClose]);
  if (!open) return null;
  return (
    <div
      className="modal-back"
      onMouseDown={(e) => e.target === e.currentTarget && onClose()}
    >
      <div
        className="modal card"
        role="dialog"
        aria-modal="true"
        aria-labelledby="profile-title"
        ref={ref}
      >
        <div className="card-head">
          <div>
            <small>PERSONAL SPACE</small>
            <h2 id="profile-title">Your profile</h2>
          </div>
          <button className="icon" onClick={onClose} aria-label="Close profile">
            <X />
          </button>
        </div>
        <label>
          Your name
          <input
            value={state.profile.name}
            maxLength="40"
            onChange={(e) =>
              setState((s) => ({
                ...s,
                profile: { ...s.profile, name: e.target.value },
              }))
            }
            placeholder="Your name"
          />
        </label>
        <p className="muted">
          Your data stays in this browser. No account needed.
        </p>
        <button className="secondary reset" onClick={onReset}>
          <RotateCcw /> Reset demo
        </button>
      </div>
    </div>
  );
}
