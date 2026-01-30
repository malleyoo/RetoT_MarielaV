import React from 'react'
const Input = ({ label, error, className = "", ...props }) => {
  return (
    <div className="flex flex-col gap-1.5 w-full">
      {label && (
        <label className="text-sm font-semibold text-slate-700 ml-0.5">
          {label}
        </label>
      )}
      
      <div className="relative">
        <input
          className={`
            w-full px-4 py-2.5 
            text-sm text-slate-900 bg-white
            border border-slate-200 rounded-lg
            placeholder:text-slate-400
            transition-all duration-200 ease-in-out
            outline-none
            
            /* Estado Focus: El brillo azul suave característico */
            focus:border-sky-500 
            focus:ring-[3px] focus:ring-sky-500/10
            
            /* Estado Hover */
            hover:border-slate-300
            
            /* Estado Deshabilitado */
            disabled:bg-slate-50 disabled:text-slate-400 disabled:cursor-not-allowed
            
            /* Borde rojo si hay error */
            ${error ? 'border-red-500 focus:border-red-500 focus:ring-red-500/10' : ''}
            
            ${className}
          `}
          {...props}
        />
      </div>

      {error && (
        <span className="text-xs text-red-500 ml-1 mt-0.5 font-medium">
          {error}
        </span>
      )}
    </div>
  );
};

export default Input;