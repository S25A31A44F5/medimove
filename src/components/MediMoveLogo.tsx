interface MediMoveLogoProps {
  size?: number;
}

export function MediMoveLogo({ size = 38 }: MediMoveLogoProps) {
  return (
    <svg
      width={size}
      height={size}
      viewBox="0 0 64 64"
      fill="none"
      aria-hidden="true"
    >
      <rect width="64" height="64" rx="16" fill="#0F294A" />
      <rect
        x="7"
        y="7"
        width="50"
        height="50"
        rx="12"
        fill="#0D9488"
        fillOpacity="0.18"
        stroke="#2DD4BF"
        strokeWidth="2"
      />
      <path
        d="M27 17H37V27H47V37H37V47H27V37H17V27H27V17Z"
        fill="#FFFFFF"
      />
      <path
        d="M15 32H23.5L27 24.5L32.5 39.5L36.5 32H49"
        stroke="#0D9488"
        strokeWidth="3"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
    </svg>
  );
}
