import type { ReactNode } from "react";

interface FieldProps {
  label: string;
  hint?: string;
  children: ReactNode;
  className?: string;
}

export function Field({ label, hint, children, className = "" }: FieldProps) {
  return (
    <label className={`ob-field ${className}`.trim()}>
      <span className="ob-label">{label}</span>
      {children}
      {hint && <span className="ob-hint">{hint}</span>}
    </label>
  );
}
