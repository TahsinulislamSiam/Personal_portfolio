/**
 * Infinite marquee strip.
 * The children are rendered twice so the translate loop looks seamless.
 * `direction="right"` scrolls the other way, `speed` is seconds per loop.
 */
export default function Marquee({
  items,
  direction = 'left',
  speed = 38,
  variant = 'default',
  ariaLabel,
}) {
  const track = [...items, ...items];

  return (
    <div
      className={`marquee marquee--${variant} marquee--${direction}`}
      style={{ '--speed': `${speed}s` }}
      role="marquee"
      aria-label={ariaLabel}
    >
      <div className="marquee__track">
        {track.map((item, i) => (
          <span className="marquee__item" key={`${item}-${i}`} aria-hidden={i >= items.length}>
            <span className="marquee__dot" aria-hidden="true" />
            {item}
          </span>
        ))}
      </div>
    </div>
  );
}
