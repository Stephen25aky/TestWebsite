export function Marquee({ children, pauseOnHover = false, className = '' }) {
  return (
    <div className={`group flex overflow-hidden ${className}`}>
      {/* Two identical copies for seamless loop */}
      <div
        className={`flex shrink-0 gap-6 animate-marquee ${
          pauseOnHover ? 'group-hover:[animation-play-state:paused]' : ''
        }`}
        aria-hidden={false}
      >
        {children}
      </div>
      <div
        className={`flex shrink-0 gap-6 animate-marquee ${
          pauseOnHover ? 'group-hover:[animation-play-state:paused]' : ''
        }`}
        aria-hidden
      >
        {children}
      </div>
    </div>
  )
}
