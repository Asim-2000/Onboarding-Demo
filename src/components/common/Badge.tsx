import type { ReactNode } from "react";

type BadgeTone = "teal" | "green" | "amber" | "sand";

interface BadgeProps {
  tone?: BadgeTone;
  children: ReactNode;
}

export function Badge({ tone = "teal", children }: BadgeProps) {
  return <span className={`ob-badge ob-badge-${tone}`}>{children}</span>;
}
