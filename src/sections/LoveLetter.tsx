import { ScrollReveal } from '../components/ScrollReveal'
import { SectionTransition } from '../components/SectionTransition'
import { CONFIG } from '../config'

export function LoveLetter() {
  return (
    <>
      <SectionTransition type="vignette" />
      <section className="relative z-10 py-24 sm:py-32 px-5 sm:px-8">
        <div className="max-w-[700px] mx-auto">
          {/* Header */}
          <ScrollReveal variant="fade-in" delay={200}>
            <div className="flex items-center justify-center gap-4 mb-16">
              <div className="w-12 h-[2px] bg-[#74a4d4]/40" />
              <h3 className="text-[11px] tracking-[0.5em] uppercase text-[#74a4d4]/70 font-body font-medium">
                The Main Heart
              </h3>
              <div className="w-12 h-[2px] bg-[#74a4d4]/40" />
            </div>
          </ScrollReveal>

          {/* Main card */}
          <ScrollReveal variant="fade-up" delay={400}>
            <div
              className="relative rounded-3xl p-8 sm:p-12 md:p-16 overflow-hidden bg-glass-deep"
              style={{
                border: '2px solid rgba(116,164,212,0.2)',
              }}
            >
              {/* Background Decoration: Very subtle large flower silhouette */}
              <div className="absolute -bottom-10 -right-10 w-64 h-64 opacity-[0.03] pointer-events-none transform rotate-12">
                <svg viewBox="0 0 100 100" className="w-full h-full fill-[#74a4d4]">
                  <path d="M50 0 C60 30 90 40 100 50 C90 60 60 70 50 100 C40 70 10 60 0 50 C10 40 40 30 50 0" />
                </svg>
              </div>

              {/* Corner Accents */}
              <div className="absolute top-6 left-6 w-8 h-8 border-t-2 border-l-2 border-[#74a4d4]/30 rounded-tl-xl" />
              <div className="absolute bottom-6 right-6 w-8 h-8 border-b-2 border-r-2 border-[#74a4d4]/30 rounded-br-xl" />

              {/* Content */}
              <div className="relative z-10">
                {CONFIG.loveLetter.paragraphs.map((p, i) => (
                  <p
                    key={i}
                    className={`${i === 0 ? 'drop-cap' : ''} text-[#f0f7ff]/90 text-[1.05rem] sm:text-[1.15rem] leading-[1.95] mb-8`}
                    style={{ fontFamily: '"Lora", serif', fontWeight: 300 }}
                  >
                    {p}
                  </p>
                ))}
              </div>
            </div>
          </ScrollReveal>

          {/* Signature / Final Note */}
          {CONFIG.loveLetter.finalParagraph && (
            <ScrollReveal variant="fade-up" delay={700}>
              <div className="mt-20 text-center px-4">
                <p
                  className="text-[#74a4d4] text-[1.5rem] sm:text-[1.8rem] leading-[1.8] font-heading italic text-script-shadow"
                >
                  "{CONFIG.loveLetter.finalParagraph}"
                </p>
                <div className="mt-8 flex items-center justify-center gap-2 text-[#74a4d4]/40">
                  <span className="text-xs tracking-[0.3em] uppercase font-body">Yours Always,</span>
                  <span className="text-lg">💙</span>
                </div>
              </div>
            </ScrollReveal>
          )}
        </div>
      </section>
    </>
  )
}
