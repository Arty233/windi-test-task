import type { FC, ButtonHTMLAttributes } from "react";

interface ButtonProps extends ButtonHTMLAttributes<HTMLButtonElement> {
  variant?: "primary" | "secondary";
}

export const Button: FC<ButtonProps> = ({
  variant = "primary",
  children,
  style,
  ...props
}) => {
  return (
    <button
      style={{
        padding: 10,
        border: "none",
        borderRadius: 4,
        background: "#007bff",
        color: "white",
        cursor: "pointer",
        ...style,
      }}
      {...props}
    >
      {children}
    </button>
  );
};
