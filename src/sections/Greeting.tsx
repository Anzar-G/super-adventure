import { ScrollReveal } from '../components/ScrollReveal'
import { SectionTransition } from '../components/SectionTransition'
import { CONFIG } from '../config'

export function Greeting() {
  return (
    <>
      <SectionTransition type="glow" />
      <section className="relative z-10 py-24 sm:py-32 px-5 sm:px-8">
        <div className="max-w-[700px] mx-auto text-center sm:text-left">
          
          <div className="grid grid-cols-1 md:grid-cols-[1fr_2fr] gap-10 items-center">
            {/* Left Decor: Polaroid frame effect */}
            <ScrollReveal variant="fade-right" delay={200}>
              <div className="relative group mx-auto sm:mx-0 w-[200px] sm:w-full max-w-[280px]">
                <div className="absolute -inset-1 bg-gradient-to-tr from-[#74a4d4]/30 to-transparent rounded-lg blur-sm"></div>
                <div className="relative aspect-[4/5] bg-[#f0f7ff]/5 backdrop-blur-sm border-2 border-[#f0f7ff]/20 rounded-lg p-3 shadow-2xl overflow-hidden transform group-hover:rotate-1 transition-transform duration-500">
                  <div className="absolute inset-0 bg-gradient-to-b from-transparent via-[#74a4d4]/5 to-[#74a4d4]/10"></div>
                  {/* Inner Frame */}
                  <div className="w-full h-full border-2 border-white/10 flex flex-col justify-between p-4 rounded-sm">
                    <div className="text-[4rem] text-[#74a4d4]/20 font-heading leading-none">"</div>
                    <div className="self-end text-[#74a4d4]/50 italic text-base font-heading tracking-wider">
                      ~ {CONFIG.senderName}
                    </div>
                  </div>
                </div>
                {/* Decorative Sticker */}
                <div className="absolute -top-4 -right-4 w-12 h-12 flex items-center justify-center bg-[#050a15] border-2 border-[#74a4d4]/40 rounded-full text-xl shadow-lg float-infinite">
                  💙
                </div>
              </div>
            </ScrollReveal>

            {/* Right Content */}
            <div className="flex flex-col gap-6">
              <ScrollReveal variant="fade-up" delay={400}>
                <div>
                  <p className="text-[#89c2d9] text-[10px] tracking-[0.4em] uppercase mb-4 opacity-70">
                    A short note for you
                  </p>
                  <h2
                    className="text-[2.2rem] sm:text-[2.8rem] md:text-[3.5rem] font-semibold text-[#f0f7ff] leading-[1.1]"
                    style={{ fontFamily: '"Cormorant Garamond", serif' }}
                  >
                    {CONFIG.greeting.title}
                  </h2>
                </div>
              </ScrollReveal>

              <ScrollReveal variant="fade-up" delay={600}>
                <div className="relative">
                  <div className="absolute -left-6 top-0 bottom-0 w-[2px] bg-gradient-to-b from-[#74a4d4]/60 to-transparent hidden sm:block"></div>
                  <p
                    className="text-[#f0f7ff]/80 text-[1.1rem] sm:text-[1.2rem] leading-[1.8] font-light"
                    style={{ fontFamily: '"Lora", serif' }}
                  >
                    {CONFIG.greeting.text}
                  </p>
                </div>
              </ScrollReveal>
            </div>
          </div>

          {/* Bottom Flourish */}
          <ScrollReveal variant="fade-in" delay={800}>
            <div className="flex items-center justify-center gap-4 mt-20 opacity-40">
              <div className="w-16 h-[2px] bg-gradient-to-r from-transparent to-[#74a4d4]" />
              <span className="text-xl">✨</span>
              <div className="w-16 h-[2px] bg-gradient-to-l from-transparent to-[#74a4d4]" />
            </div>
          </ScrollReveal>
        </div>
      </section>
    </>
  )
}
