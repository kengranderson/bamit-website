/**
 * The BAMIT wordmark redrawn as SVG so it takes its colors from the theme:
 * the boxed letters use --color-chrome-accent, the rest uses the text color
 * around it (currentColor). The official logo file arrives with the content import.
 */
export function Logo() {
  return (
    <svg className="logo" viewBox="0 0 180 48" role="img" aria-label="BAMIT">
      <g fill="none" stroke="var(--color-chrome-accent)" strokeWidth="1.5">
        <rect x="1" y="9" width="30" height="30" />
        <rect x="35" y="9" width="30" height="30" />
      </g>
      <g className="logo-letters" fontSize="26" letterSpacing="0" textAnchor="middle">
        <text x="16" y="34" fill="var(--color-chrome-accent)">B</text>
        <text x="50" y="34" fill="var(--color-chrome-accent)">A</text>
        <text x="86" y="34" fill="currentColor">M</text>
        <text x="112" y="34" fill="currentColor">I</text>
        <text x="134" y="34" fill="currentColor">T</text>
      </g>
    </svg>
  );
}
