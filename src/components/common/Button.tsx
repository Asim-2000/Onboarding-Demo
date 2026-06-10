import type { ButtonHTMLAttributes, ReactNode } from "react";

type Variant = "primary" | "secondary" | "ghost";

interface ButtonProps extends ButtonHTMLAttributes<HTMLButtonElement> {
  variant?: Variant;
  block?: boolean;
  children: ReactNode;
}

export function Button({
  variant = "primary",
  block = false,
  children,
  className = "",
  ...rest
}: ButtonProps) {
  const variantClass =
    variant === "primary"
      ? "ob-btn-primary"
      : variant === "secondary"
        ? "ob-btn-secondary"
        : "ob-btn-ghost";

  const classes = [
    "ob-btn",
    variantClass,
    block ? "ob-btn-block" : "",
    className,
  ]
    .filter(Boolean)
    .join(" ");

  return (
    <button className={classes} {...rest}>
      {children}
    </button>
  );
}
