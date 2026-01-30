import React from "react";
const VARIANTS = {
  solid: "bg-blue-500 hover:bg-blue-600 text-white",
  twoTone: "bg-sky-800 hover:bg-slate-400 text-white",
  outline: "border border-gray-300 text-gray-700 hover:bg-gray-100",
};

const Button = ({
  children,
  variant = "solid",
  type = "button",
  disabled = false,
  className = "",
  onClick,
  ...props
}) => {
  return (
    <button
      type={type}
      disabled={disabled}
      onClick={onClick}
      className={`
        px-4 py-2 rounded-md font-medium transition
        ${VARIANTS[variant]}
        ${className}
        ${disabled ? "opacity-50 cursor-not-allowed" : ""}
      `}
      {...props}
    >
      {children}
    </button>
  );
};

export default Button;