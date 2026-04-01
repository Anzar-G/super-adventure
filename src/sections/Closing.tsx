import { useState, useEffect } from 'react'
import { ScrollReveal } from '../components/ScrollReveal'
import { SectionTransition } from '../components/SectionTransition'
import { useIntersectionObserver } from '../hooks/useIntersectionObserver'
import { CONFIG } from '../config'

export function Closing() {
  const { ref, isVisible } = useIntersectionObserver<HTMLDivElement>({ threshold: 0.3 })
  const [showPulse, setShowPulse] = useState(false)

  useEffect(() => {
    if (!isVisible) return
    const t = setTimeout(() => setShowPulse(true), 800)
    return () => clearTimeout(t)
  }, [isVisible])

  return (
    <>
      <SectionTransition type="gradient-fade" color="rgba(116,164,212,0.06)" />
      <section ref={ref} className="relative z-10 py-20 sm:py-28 md:py-36 px-5 sm:px-8">
        <div className="max-w-[500px] mx-auto text-center">
          {/* Signature — large, dramatic */}
          <ScrollReveal variant="scale-up" delay={0}>
            <div className="relative inline-block">
              {/* Glow ring behind signature */}
              <div
                className="absolute inset-0 pointer-events-none"
                style={{
                  borderRadius: '50%',
                  width: '160px',
                  height: '160px',
                  top: '50%',
                  left: '50%',
                  transform: 'translate(-50%, -50%)',
                  background: 'radial-gradient(circle, rgba(116,164,212,0.08) 0%, transparent 70%)',
                  filter: 'blur(20px)',
                }}
                aria-hidden
              />
              <p
                className="relative text-[#74a4d4] text-2xl sm:text-3xl md:text-4xl mb-0"
                style={{
                  fontFamily: '"Dancing Script", cursive',
                  animation: showPulse ? 'heartbeat 2s cubic-bezier(0.4, 0, 0.2, 1) 2' : 'none',
                }}
              >
                {CONFIG.closing.signature}
              </p>
            </div>
          </ScrollReveal>

          {/* Small heart icon */}
          <ScrollReveal variant="fade-in" delay={300}>
            <div className="mt-6 flex justify-center">
              <div
                className="w-10 h-10 rounded-full flex items-center justify-center"
                style={{
                  background: 'rgba(116,164,212,0.1)',
                  border: '1px solid rgba(116,164,212,0.2)',
                }}
              >
                <span className="text-sm">💙</span>
              </div>
            </div>
          </ScrollReveal>

          {/* Date reminder */}
          <ScrollReveal variant="fade-up" delay={500}>
            <p className="mt-6 text-[#89c2d9]/30 text-[10px] tracking-[0.3em] uppercase font-body">
              {CONFIG.eventDate}
            </p>
          </ScrollReveal>
        </div>
      </section>
    </>
  )
}
