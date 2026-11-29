interface ArrowProps {
  className?: string
}

export function Arrow({ className = 'btn__arrow' }: ArrowProps) {
  return (
    <svg
      className={className}
      width="14"
      height="14"
      viewBox="0 0 14 14"
      fill="none"
      aria-hidden="true"
      focusable="false"
    >
      <path d="M1 7h11M7.6 2.1 12.5 7l-4.9 4.9" stroke="currentColor" strokeWidth="1.4" />
    </svg>
  )
}
