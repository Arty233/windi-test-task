import type { FC, InputHTMLAttributes } from "react";

interface InputProps extends InputHTMLAttributes<HTMLInputElement> {
  fullWidth?: boolean;
}

export const Input: FC<InputProps> = ({ fullWidth, style, ...props }) => {
  return (
    <input
      style={{
        padding: 10,
        border: "1px solid #ddd",
        borderRadius: 4,
        width: fullWidth ? "100%" : "auto",
        ...style,
      }}
      {...props}
    />
  );
};
