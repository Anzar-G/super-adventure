import { useState, useEffect, useMemo } from 'react'

function StarParticle({ style }: { style: React.CSSProperties }) {
  return (
    <svg viewBox="0 0 24 24" className="absolute fill-current" style={style}>
      <path d="M12 2l3.09 6.26L22 9.27l-5 4.87 1.18 6.88L12 17.77l-6.18 3.25L7 14.14 2 9.27l6.91-1.01L12 2z" />
    </svg>
  )
}

function HeartParticle({ style }: { style: React.CSSProperties }) {
  return (
    <svg viewBox="0 0 24 24" className="absolute fill-current" style={style}>
      <path d="M12 21.35l-1.45-1.32C5.4 15.36 2 12.28 2 8.5 2 5.42 4.42 3 7.5 3c1.74 0 3.41.81 4.5 2.09C13.09 3.81 14.76 3 16.5 3 19.58 3 22 5.42 22 8.5c0 3.78-3.4 6.86-8.55 11.54L12 21.35z" />
    </svg>
  )
}

const colors = [
  'rgba(116, 164, 212, 0.15)', // Blue
  'rgba(137, 194, 217, 0.12)', // Cyan
  'rgba(240, 247, 255, 0.1)',  // White
  'rgba(191, 219, 254, 0.08)', // Lavender
  'rgba(212, 175, 106, 0.05)', // Subtle Gold hint
]

function getRandom(min: number, max: number) {
  return Math.random() * (max - min) + min
}

export function FallingPetals() {
  const [isMobile, setIsMobile] = useState(() => {
    if (typeof window !== 'undefined') {
      return window.matchMedia('(max-width: 600px)').matches
    }
    return false
  })

  useEffect(() => {
    if (typeof window === 'undefined') return
    const mq = window.matchMedia('(max-width: 600px)')
    const handler = (e: MediaQueryListEvent) => setIsMobile(e.matches)
    mq.addEventListener('change', handler)
    return () => mq.removeEventListener('change', handler)
  }, [])

  const particles = useMemo(() => {
    const count = isMobile ? 12 : 25
    return Array.from({ length: count }).map((_, i) => ({
      type: i % 3 === 0 ? 'star' : i % 3 === 1 ? 'heart' : 'dot',
      left: getRandom(0, 100),
      size: getRandom(8, i % 2 === 0 ? 20 : 12),
      duration: getRandom(15, 30),
      delay: getRandom(0, 20),
      color: colors[i % colors.length],
      rotation: getRandom(0, 360),
      drift: getRandom(-50, 50),
    }))
  }, [isMobile])

  return (
    <div className="fixed inset-0 pointer-events-none overflow-hidden z-0" aria-hidden>
      {particles.map((p, i) => {
        const style: React.CSSProperties = {
          left: `${p.left}%`,
          width: `${p.size}px`,
          height: `${p.size}px`,
          color: p.color,
          animation: `petal-fall ${p.duration}s linear infinite`,
          animationDelay: `${p.delay}s`,
          opacity: 0.8,
          willChange: 'transform',
        }

        if (p.type === 'star') return <StarParticle key={i} style={style} />
        if (p.type === 'heart') return <HeartParticle key={i} style={style} />
        return (
          <div
            key={i}
            className="absolute rounded-full"
            style={{ ...style, background: p.color }}
          />
        )
      })}
    </div>
  )
}
