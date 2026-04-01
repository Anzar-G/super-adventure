interface SectionTransitionProps {
  type?: 'gradient-fade' | 'glow' | 'vignette'
  color?: string
}

const defaultColor = 'rgba(116, 164, 212, 0.08)'

export function SectionTransition({ type = 'gradient-fade', color = defaultColor }: SectionTransitionProps) {
  if (type === 'gradient-fade') {
    return (
      <div
        className="w-full pointer-events-none"
        style={{
          height: '120px',
          background: `linear-gradient(to bottom, transparent, ${color}, transparent)`,
        }}
        aria-hidden
      />
    )
  }

  if (type === 'glow') {
    return (
      <div
        className="w-full flex items-center justify-center pointer-events-none"
        style={{ height: '80px' }}
        aria-hidden
      >
        <div
          className="glow-line"
          style={{
            width: '3px',
            height: '60px',
          }}
        />
      </div>
    )
  }

  if (type === 'vignette') {
    return (
      <div
        className="w-full pointer-events-none bg-vignette"
        style={{
          height: '200px',
        }}
        aria-hidden
      />
    )
  }

  return null
}
