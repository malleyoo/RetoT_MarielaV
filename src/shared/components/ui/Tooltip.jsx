import React from "react";
const Tooltip = ({ text, children }) => {
  return (
    <div className="relative group inline-block">
      {children}
      <span className="absolute hidden group-hover:block bg-black text-white text-xs rounded px-2 py-1 -top-8 left-1/2 -translate-x-1/2">
        {text}
      </span>
    </div>
  )
}

export default Tooltip