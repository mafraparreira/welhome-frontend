interface Props {
  size?: 'sm' | 'md' | 'lg'
  inverted?: boolean
}

const sizes = {
  sm: { text: 'text-lg', iconW: 20, iconH: 14 },
  md: { text: 'text-2xl', iconW: 28, iconH: 19 },
  lg: { text: 'text-3xl', iconW: 36, iconH: 24 },
}

export default function WelhomeLogo({ size = 'md', inverted = false }: Props) {
  const { text, iconW, iconH } = sizes[size]
  const color = inverted ? '#ffffff' : '#142733'

  return (
    <div className="flex items-center gap-1.5">
      <span
        className={`${text} font-bold tracking-tight`}
        style={{ color, fontFamily: "'Rethink Sans', sans-serif" }}
      >
        welhome
      </span>
      {/* Two arch shapes — the Welhome brand mark */}
      <svg
        width={iconW}
        height={iconH}
        viewBox="0 0 38 26"
        fill={color}
        xmlns="http://www.w3.org/2000/svg"
      >
        <path d="M0 26V13A9 9 0 0 0 18 13V26Z" />
        <path d="M20 26V13A9 9 0 0 0 38 13V26Z" />
      </svg>
    </div>
  )
}
