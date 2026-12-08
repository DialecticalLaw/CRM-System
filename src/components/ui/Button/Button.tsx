import type { ComponentProps } from "react";
import styles from "./Button.module.scss";

type ButtonProps = Omit<ComponentProps<"button">, "className"> & {
  variant: "primary" | "secondary" | "danger";
};

export function Button({
  variant,
  type = "button",
  children,
  ...props
}: ButtonProps) {
  return (
    <button
      {...props}
      type={type}
      className={`${styles.btn} ${styles[variant]}`}
    >
      {children}
    </button>
  );
}
