import React from 'react'
const Select = ({ label, options = [], ...props }) => {
  return (
    <div className="space-y-1">
      {label && <label className="text-sm">{label}</label>}
      <select
        className="w-full border rounded px-3 py-2"
        {...props}
      >
        {options.map(opt => (
          <option key={opt.value} value={opt.value}>
            {opt.label}
          </option>
        ))}
      </select>
    </div>
  )
}

export default Select