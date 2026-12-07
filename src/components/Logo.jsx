/**
 * Brand logo tile. Uses the monogram extracted from the TS logo artwork
 * (public/logo-mark.png — transparent PNG), on a dark navy plate with a
 * thin gold rim so it reads cleanly against the site's near-black background.
 */
export default function Logo({ size = 38, className = '', label }) {
  return (
    <span
      className={`logo ${className}`.trim()}
      style={{ '--logo-size': `${size}px` }}
      role={label ? 'img' : undefined}
      aria-label={label}
      aria-hidden={label ? undefined : 'true'}
    >
      <img
        src="/logo-mark.png"
        alt=""
        width="512"
        height="512"
        decoding="async"
        draggable="false"
      />
    </span>
  );
}
