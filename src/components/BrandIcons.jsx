const baseProps = {
  viewBox: '0 0 24 24',
  fill: 'none',
  stroke: 'currentColor',
  strokeWidth: 1.8,
  strokeLinecap: 'round',
  strokeLinejoin: 'round',
}

function Svg({ children, className = 'brand-icon' }) {
  return (
    <svg aria-hidden="true" className={className} {...baseProps}>
      {children}
    </svg>
  )
}

export function SparkIcon({ className }) {
  return (
    <Svg className={className}>
      <path d="M12 3l1.6 3.9L18 8.5l-3.3 2.3L15.8 15 12 12.9 8.2 15l1.1-4.2L6 8.5l4.4-1.6L12 3z" />
    </Svg>
  )
}

export function LayersIcon({ className }) {
  return (
    <Svg className={className}>
      <path d="M12 4l8 4-8 4-8-4 8-4z" />
      <path d="M4 12l8 4 8-4" />
      <path d="M4 16l8 4 8-4" />
    </Svg>
  )
}

export function PulseIcon({ className }) {
  return (
    <Svg className={className}>
      <path d="M2 12h4l2.2-5 3.4 10 2.6-6H22" />
    </Svg>
  )
}

export function CompassIcon({ className }) {
  return (
    <Svg className={className}>
      <circle cx="12" cy="12" r="9" />
      <path d="M15.8 8.2l-2.4 6-6 2.4 2.4-6 6-2.4z" />
    </Svg>
  )
}

export function GridIcon({ className }) {
  return (
    <Svg className={className}>
      <rect x="3" y="3" width="8" height="8" rx="1.3" />
      <rect x="13" y="3" width="8" height="8" rx="1.3" />
      <rect x="3" y="13" width="8" height="8" rx="1.3" />
      <rect x="13" y="13" width="8" height="8" rx="1.3" />
    </Svg>
  )
}

export function WaveIcon({ className }) {
  return (
    <Svg className={className}>
      <path d="M2 14c2 0 2-4 4-4s2 4 4 4 2-4 4-4 2 4 4 4 2-4 4-4" />
      <path d="M2 18c2 0 2-4 4-4s2 4 4 4 2-4 4-4 2 4 4 4 2-4 4-4" />
    </Svg>
  )
}

export function CrownIcon({ className }) {
  return (
    <Svg className={className}>
      <path d="M4 18h16l-1-10-5 4-2-6-2 6-5-4-1 10z" />
    </Svg>
  )
}

export function SudokuIcon({ className }) {
  return (
    <Svg className={className}>
      <rect x="3" y="3" width="18" height="18" rx="1.5" />
      <path d="M9 3v18M15 3v18M3 9h18M3 15h18" />
      <path d="M4.8 4.8h4.4v4.4H4.8zM14.8 14.8h4.4v4.4h-4.4z" />
    </Svg>
  )
}

export function ArrowIcon({ className }) {
  return (
    <Svg className={className}>
      <path d="M5 12h14" />
      <path d="M13 6l6 6-6 6" />
    </Svg>
  )
}
