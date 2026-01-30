import React from "react";
const DatePicker = (props) => {
  return (
    <input
      type="date"
      className="border rounded px-3 py-2"
      {...props}
    />
  )
}

export default DatePicker
