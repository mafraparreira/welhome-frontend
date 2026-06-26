import { type InputHTMLAttributes, forwardRef } from 'react'

interface Props extends InputHTMLAttributes<HTMLInputElement> {
  label?: string
  hint?: string
  error?: string
  required?: boolean
}

const Input = forwardRef<HTMLInputElement, Props>(
  ({ label, hint, error, className = '', required, ...props }, ref) => {
    return (
      <div className="flex flex-col gap-1.5">
        {label && (
          <label className="text-sm font-semibold text-[#142733]">
            {label}
            {required && <span className="text-[#e86f4b] ml-0.5">*</span>}
          </label>
        )}
        <input
          ref={ref}
          className={`
            w-full h-12 px-4 rounded-xl border
            text-sm text-[#142733] placeholder-[#9ca3af]
            outline-none transition-colors
            ${
              error
                ? 'border-red-400 focus:border-red-500 focus:ring-2 focus:ring-red-100'
                : 'border-[#e5e7eb] focus:border-[#e86f4b] focus:ring-2 focus:ring-[#fdf3ef]'
            }
            ${className}
          `}
          {...props}
        />
        {hint && !error && <p className="text-xs text-[#6b7280]">{hint}</p>}
        {error && <p className="text-xs text-red-500">{error}</p>}
      </div>
    )
  }
)

Input.displayName = 'Input'
export default Input
