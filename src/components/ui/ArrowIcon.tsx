interface ArrowIconProps {
  direction?: 'right' | 'down' | 'down-right' | 'up-right' | 'up'
  size?: number
  className?: string
  strokeWidth?: number
}

export default function ArrowIcon({
  direction = 'right',
  size = 20,
  className = '',
  strokeWidth = 2,
}: ArrowIconProps) {
  const paths: Record<string, string> = {
    right: 'M5 12h14M13 6l6 6-6 6',
    down: 'M12 5v14M6 13l6 6 6-6',
    up: 'M12 19V5M6 11l6-6 6 6',
    'down-right': 'M5 5l14 14M19 5v14H5',
    'up-right': 'M5 19L19 5M5 5h14v14',
  }

  return (
    <svg
      width={size}
      height={size}
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth={strokeWidth}
      strokeLinecap="round"
      strokeLinejoin="round"
      className={className}
      aria-hidden="true"
    >
      <path d={paths[direction]} />
    </svg>
  )
}
