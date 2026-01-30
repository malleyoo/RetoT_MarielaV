import React from "react";
const Switcher = ({ checked, onChange }) => {
  return (
    <button
      onClick={() => onChange(!checked)}
      className={`w-12 h-6 rounded-full p-1 transition ${
        checked ? 'bg-blue-600' : 'bg-gray-300'
      }`}
    >
      <div
        className={`bg-white w-4 h-4 rounded-full transition ${
          checked ? 'translate-x-6' : ''
        }`}
      />
    </button>
  )
}

export default Switcher
