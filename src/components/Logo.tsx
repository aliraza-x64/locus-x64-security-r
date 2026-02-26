interface LogoProps {
  size?: number
  className?: string
}

export function Logo({ size = 48, className = "" }: LogoProps) {
  return (
    <svg
      width={size}
      height={size}
      viewBox="0 0 48 48"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      className={className}
    >
      <g opacity="0.9">
        <rect
          x="8"
          y="8"
          width="32"
          height="32"
          stroke="url(#logo-gradient)"
          strokeWidth="2"
          rx="2"
        />
        
        <path
          d="M 24 16 L 32 24 L 24 32 L 16 24 Z"
          fill="none"
          stroke="url(#logo-gradient-2)"
          strokeWidth="2.5"
          strokeLinecap="round"
          strokeLinejoin="round"
        />
        
        <circle
          cx="24"
          cy="24"
          r="3"
          fill="url(#logo-gradient-3)"
        />
        
        <line
          x1="24"
          y1="8"
          x2="24"
          y2="16"
          stroke="url(#logo-accent)"
          strokeWidth="2"
          strokeLinecap="round"
        />
        
        <line
          x1="24"
          y1="32"
          x2="24"
          y2="40"
          stroke="url(#logo-accent)"
          strokeWidth="2"
          strokeLinecap="round"
        />
      </g>

      <defs>
        <linearGradient id="logo-gradient" x1="8" y1="8" x2="40" y2="40" gradientUnits="userSpaceOnUse">
          <stop offset="0%" stopColor="oklch(0.72 0.19 330)" />
          <stop offset="100%" stopColor="oklch(0.68 0.21 145)" />
        </linearGradient>
        
        <linearGradient id="logo-gradient-2" x1="16" y1="16" x2="32" y2="32" gradientUnits="userSpaceOnUse">
          <stop offset="0%" stopColor="oklch(0.72 0.19 330)" stopOpacity="0.8" />
          <stop offset="100%" stopColor="oklch(0.68 0.21 145)" stopOpacity="0.9" />
        </linearGradient>
        
        <radialGradient id="logo-gradient-3" cx="24" cy="24" r="3" gradientUnits="userSpaceOnUse">
          <stop offset="0%" stopColor="oklch(0.72 0.19 330)" />
          <stop offset="100%" stopColor="oklch(0.72 0.19 330)" stopOpacity="0.7" />
        </radialGradient>
        
        <linearGradient id="logo-accent" x1="24" y1="8" x2="24" y2="40" gradientUnits="userSpaceOnUse">
          <stop offset="0%" stopColor="oklch(0.68 0.21 145)" stopOpacity="0.6" />
          <stop offset="50%" stopColor="oklch(0.72 0.19 330)" stopOpacity="0.9" />
          <stop offset="100%" stopColor="oklch(0.68 0.21 145)" stopOpacity="0.6" />
        </linearGradient>
      </defs>
    </svg>
  )
}
