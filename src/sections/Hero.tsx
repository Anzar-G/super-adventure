import { ScrollReveal } from '../components/ScrollReveal'
import { CONFIG } from '../config'

export function Hero() {
  return (
    <section className="relative min-h-screen min-h-[100dvh] flex flex-col items-center justify-center text-center px-6 overflow-hidden">
      {/* Dynamic Background Effects */}
      <div className="absolute inset-0 pointer-events-none">
        {/* Large soft glow orb */}
        <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[500px] h-[500px] rounded-full bg-hero-halo orb-blur-60" />
        
        {/* Rotating dash rings (Celestial) */}
        <div className="celestial-halo w-[300px] h-[300px]" style={{ animationDuration: '60s' }} />
        <div className="celestial-halo w-[450px] h-[450px]" style={{ animationDuration: '90s', animationDirection: 'reverse', opacity: 0.5 }} />
      </div>

      <div className="flex flex-col items-center z-10 gap-6">
        {/* Decorative top line with fade-in */}
        <ScrollReveal variant="fade-in" delay={200}>
          <div className="flex items-center gap-3 mb-2">
            <div className="w-16 h-[2px] bg-gradient-to-r from-transparent to-[rgba(116,164,212,0.6)]" />
            <span className="text-[10px] tracking-[0.5em] uppercase text-[#74a4d4]/70 font-body">
              {CONFIG.eventDate}
            </span>
            <div className="w-16 h-[2px] bg-gradient-to-l from-transparent to-[rgba(116,164,212,0.6)]" />
          </div>
        </ScrollReveal>

        {/* Main title — large, shimmering */}
        <ScrollReveal variant="scale-up" delay={500}>
          <h1
            className="text-[3.2rem] sm:text-[4rem] md:text-[5.5rem] leading-[1.1] font-medium text-shimmer"
            style={{ fontFamily: '"Dancing Script", cursive', letterSpacing: '0.02em' }}
          >
            {CONFIG.hero.title}
          </h1>
        </ScrollReveal>

        {/* Subtitle with decorative dash */}
        <ScrollReveal variant="fade-up" delay={800}>
          <div className="flex flex-col items-center gap-4">
            <div className="w-12 h-[2px] bg-[#74a4d4]/60" />
            <p className="text-[#f0f7ff]/60 text-xs sm:text-sm uppercase tracking-[0.4em] font-body">
              {CONFIG.hero.subtitle}
            </p>
          </div>
        </ScrollReveal>

        {/* Birthday Badge with Pulse */}
        <ScrollReveal variant="fade-up" delay={1100}>
          <div className="mt-4 relative group">
            <div className="absolute -inset-1 bg-gradient-to-r from-[#74a4d4]/20 to-[#89c2d9]/20 rounded-full blur opacity-25 group-hover:opacity-50 transition duration-1000 group-hover:duration-200"></div>
            <div
              className="relative px-6 py-2 rounded-full border border-[rgba(116,164,212,0.2)] bg-[#050a15]/40 backdrop-blur-md"
            >
              <span className="text-[10px] tracking-[0.3em] uppercase text-[#89c2d9]/90 font-body flex items-center gap-2">
                <span className="animate-pulse">✨</span> {CONFIG.type} Celebration <span className="animate-pulse">✨</span>
              </span>
            </div>
          </div>
        </ScrollReveal>
      </div>

      {/* Floating scroll indicator */}
      <div className="absolute bottom-10 flex flex-col items-center gap-3 opacity-90 hover:opacity-100 transition-all duration-500 cursor-pointer float-infinite">
        <span className="text-[11px] tracking-[0.4em] uppercase text-[#f0f7ff] font-bold" style={{ textShadow: '0 0 10px rgba(240,247,255,0.6)' }}>Scroll</span>
        <div className="relative flex justify-center w-[24px] h-[40px] border-2 border-[#89c2d9]/60 rounded-full p-1" style={{ boxShadow: '0 0 15px rgba(137,194,217,0.3)' }}>
          <div className="w-[4px] h-[8px] bg-[#f0f7ff] rounded-full animate-bounce shadow-[0_0_8px_white]" />
        </div>
      </div>
    </section>
  )
}
