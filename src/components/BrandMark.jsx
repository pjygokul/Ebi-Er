export default function BrandMark({ className = 'w-8 h-8' }) {
  return (
    <svg
      viewBox="0 0 40 40"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      className={className}
      aria-hidden="true"
    >
      <rect x="1" y="1" width="38" height="38" stroke="currentColor" strokeOpacity="0.22" strokeWidth="1" />
      <path d="M9 10H27V14.5H14V18H24.5V22H14V25.5H27V30H9V10Z" fill="currentColor" />
      <rect x="28" y="10" width="3.5" height="4.5" fill="#FF6B00" />
      <rect x="28" y="25.5" width="3.5" height="4.5" fill="currentColor" fillOpacity="0.45" />
    </svg>
  )
}
