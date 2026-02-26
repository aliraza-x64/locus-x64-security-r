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
      <g opacity="0.95">
        <rect
          x="12"
          y="12"
          width="24"
          height="24"
          stroke="url(#logo-gradient-square)"
          strokeWidth="2"
          fill="none"
          opacity="0.5"
        />
        
        <path
          d="M 18 24 L 24 18 L 30 24 L 24 30 Z"
          fill="none"
          stroke="url(#logo-gradient-diamond)"
          strokeWidth="2.5"
          strokeLinecap="square"
          strokeLinejoin="miter"
        />
        
        <circle
          cx="24"
          cy="24"
          r="3"
          fill="url(#logo-gradient-core)"
        />
        
        <line
          x1="24"
          y1="8"
          x2="24"
          y2="12"
          stroke="oklch(0.65 0.19 145)"
          strokeWidth="2"
          strokeLinecap="square"
        />
        
        <line
          x1="24"
          y1="36"
          x2="24"
          y2="40"
          stroke="oklch(0.65 0.19 145)"
          strokeWidth="2"
          strokeLinecap="square"
        />
        
        <line
          x1="8"
          y1="24"
          x2="12"
          y2="24"
          stroke="oklch(0.65 0.19 145)"
          strokeWidth="2"
          strokeLinecap="square"
        />
        
        <line
          x1="36"
          y1="24"
          x2="40"
          y2="24"
          stroke="oklch(0.65 0.19 145)"
          strokeWidth="2"
          strokeLinecap="square"
        />
        
        <rect
          x="20"
          y="20"
          width="8"
          height="8"
          stroke="oklch(0.65 0.19 145)"
          strokeWidth="0.5"
          fill="none"
          opacity="0.3"
        />
      </g>

      <defs>
        <linearGradient id="logo-gradient-square" x1="12" y1="12" x2="36" y2="36" gradientUnits="userSpaceOnUse">
          <stop offset="0%" stopColor="oklch(0.65 0.19 145)" />
          <stop offset="50%" stopColor="oklch(0.75 0.15 35)" />
          <stop offset="100%" stopColor="oklch(0.65 0.19 145)" />
        </linearGradient>
        
        <linearGradient id="logo-gradient-diamond" x1="18" y1="18" x2="30" y2="30" gradientUnits="userSpaceOnUse">
          <stop offset="0%" stopColor="oklch(0.65 0.19 145)" stopOpacity="1" />
          <stop offset="50%" stopColor="oklch(0.75 0.15 35)" stopOpacity="0.9" />
          <stop offset="100%" stopColor="oklch(0.65 0.19 145)" stopOpacity="1" />
        </linearGradient>
        
        <radialGradient id="logo-gradient-core" cx="24" cy="24" r="3" gradientUnits="userSpaceOnUse">
          <stop offset="0%" stopColor="oklch(0.75 0.15 35)" />
          <stop offset="100%" stopColor="oklch(0.65 0.19 145)" />
        </radialGradient>
      </defs>
    </svg>
  )
}
