import { type ButtonHTMLAttributes, type ReactNode } from 'react'

interface Props extends ButtonHTMLAttributes<HTMLButtonElement> {
  variant?: 'primary' | 'outline' | 'ghost' | 'danger'
  fullWidth?: boolean
  size?: 'sm' | 'md' | 'lg'
  loading?: boolean
  children: ReactNode
}

const variants = {
  primary:
    'bg-[#e86f4b] text-white hover:bg-[#d15d3a] active:bg-[#c04d2c] disabled:bg-[#f0b09a]',
  outline:
    'border border-[#e86f4b] text-[#e86f4b] bg-white hover:bg-[#fdf3ef] disabled:opacity-50',
  ghost: 'text-[#e86f4b] bg-transparent hover:bg-[#fdf3ef] disabled:opacity-50',
  danger: 'bg-[#dc2626] text-white hover:bg-[#b91c1c] disabled:opacity-50',
}

const heights = {
  sm: 'h-10 text-sm px-4',
  md: 'h-12 text-sm px-6',
  lg: 'h-14 text-base px-6',
}

export default function Button({
  variant = 'primary',
  fullWidth = false,
  size = 'lg',
  loading = false,
  className = '',
  children,
  disabled,
  ...props
}: Props) {
  return (
    <button
      className={`
        ${variants[variant]}
        ${heights[size]}
        ${fullWidth ? 'w-full' : ''}
        flex items-center justify-center gap-2
        rounded-xl font-semibold transition-colors duration-150 cursor-pointer
        disabled:cursor-not-allowed
        ${className}
      `}
      disabled={disabled || loading}
      {...props}
    >
      {loading ? (
        <span className="w-5 h-5 border-2 border-current border-t-transparent rounded-full animate-spin" />
      ) : (
        children
      )}
    </button>
  )
}
