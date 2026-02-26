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
        <circle
          cx="24"
          cy="24"
          r="18"
          stroke="url(#logo-gradient-ring)"
          strokeWidth="2"
          fill="none"
          opacity="0.6"
        />
        
        <path
          d="M 16 24 L 24 16 L 32 24 L 24 32 Z"
          fill="none"
          stroke="url(#logo-gradient-diamond)"
          strokeWidth="2.5"
          strokeLinecap="round"
          strokeLinejoin="round"
        />
        
        <circle
          cx="24"
          cy="24"
          r="4"
          fill="url(#logo-gradient-core)"
        />
        
        <line
          x1="24"
          y1="6"
          x2="24"
          y2="14"
          stroke="url(#logo-gradient-accent)"
          strokeWidth="2"
          strokeLinecap="round"
          opacity="0.8"
        />
        
        <line
          x1="24"
          y1="34"
          x2="24"
          y2="42"
          stroke="url(#logo-gradient-accent-2)"
          strokeWidth="2"
          strokeLinecap="round"
          opacity="0.8"
        />
        
        <circle
          cx="24"
          cy="24"
          r="11"
          stroke="url(#logo-gradient-inner)"
          strokeWidth="1"
          fill="none"
          opacity="0.3"
          strokeDasharray="2 3"
        />
      </g>

      <defs>
        <linearGradient id="logo-gradient-ring" x1="6" y1="6" x2="42" y2="42" gradientUnits="userSpaceOnUse">
          <stop offset="0%" stopColor="oklch(0.75 0.21 340)" />
          <stop offset="50%" stopColor="oklch(0.70 0.24 160)" />
          <stop offset="100%" stopColor="oklch(0.75 0.21 340)" />
        </linearGradient>
        
        <linearGradient id="logo-gradient-diamond" x1="16" y1="16" x2="32" y2="32" gradientUnits="userSpaceOnUse">
          <stop offset="0%" stopColor="oklch(0.75 0.21 340)" stopOpacity="0.9" />
          <stop offset="50%" stopColor="oklch(0.70 0.24 160)" stopOpacity="1" />
          <stop offset="100%" stopColor="oklch(0.75 0.21 340)" stopOpacity="0.9" />
        </linearGradient>
        
        <radialGradient id="logo-gradient-core" cx="24" cy="24" r="4" gradientUnits="userSpaceOnUse">
          <stop offset="0%" stopColor="oklch(0.75 0.21 340)" />
          <stop offset="100%" stopColor="oklch(0.70 0.24 160)" />
        </radialGradient>
        
        <linearGradient id="logo-gradient-accent" x1="24" y1="6" x2="24" y2="14" gradientUnits="userSpaceOnUse">
          <stop offset="0%" stopColor="oklch(0.75 0.21 340)" stopOpacity="0.4" />
          <stop offset="100%" stopColor="oklch(0.75 0.21 340)" stopOpacity="1" />
        </linearGradient>
        
        <linearGradient id="logo-gradient-accent-2" x1="24" y1="34" x2="24" y2="42" gradientUnits="userSpaceOnUse">
          <stop offset="0%" stopColor="oklch(0.70 0.24 160)" stopOpacity="1" />
          <stop offset="100%" stopColor="oklch(0.70 0.24 160)" stopOpacity="0.4" />
        </linearGradient>
        
        <linearGradient id="logo-gradient-inner" x1="13" y1="13" x2="35" y2="35" gradientUnits="userSpaceOnUse">
          <stop offset="0%" stopColor="oklch(0.75 0.21 340)" />
          <stop offset="100%" stopColor="oklch(0.70 0.24 160)" />
        </linearGradient>
      </defs>
    </svg>
  )
}
