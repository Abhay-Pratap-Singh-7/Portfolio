export function NextjsIcon({ className }: { className?: string }) {
  return (
    <svg
      className={className}
      aria-label="Next.js logomark"
      role="img"
      viewBox="0 0 180 180"
      width="36"
      height="36"
    >
      <mask
        id="a"
        style={{ maskType: "alpha" }}
        maskUnits="userSpaceOnUse"
        x="0"
        y="0"
        width="180"
        height="180"
      >
        <circle cx="90" cy="90" r="90" fill="currentColor"></circle>
      </mask>
      <g mask="url(#a)">
        <circle
          cx="90"
          cy="90"
          r="90"
          data-circle="true"
          fill="currentColor"
        ></circle>
        <path
          d="M149.509 157.52L69.543 54H54V125.97H66.1141V69.5755L139.999 157.52C143.999 157.52 149.509 157.52 149.509 157.52Z"
          fill="hsla(0, 0%, 100%, 1)"
        ></path>
        <path
          d="M126 126H113.886L126 109.245V126Z"
          fill="hsla(0, 0%, 100%, 1)"
        ></path>
      </g>
    </svg>
  );
}
