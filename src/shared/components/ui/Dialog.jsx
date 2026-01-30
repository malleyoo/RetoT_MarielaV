import React from 'react'
const Dialog = ({ open, onClose, title, children }) => {
  if (!open) return null

  return (
    <div className="fixed inset-0 bg-black/50 flex items-center justify-center">
      <div className="bg-white rounded-lg w-full max-w-md p-4">
        <h3 className="text-lg font-semibold mb-2">{title}</h3>
        {children}
        <div className="mt-4 text-right">
          <button
            onClick={onClose}
            className="px-3 py-1 bg-gray-200 rounded"
          >
            Cerrar
          </button>
        </div>
      </div>
    </div>
  )
}

export default Dialog