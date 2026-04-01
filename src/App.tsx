import { useState, useRef, useEffect } from 'react'
import { FallingPetals } from './components/FallingPetals'
import { BackgroundOrbs } from './components/BackgroundOrbs'
import { Stardust } from './components/Stardust'
import { WelcomeModal } from './components/WelcomeModal'
import { Hero } from './sections/Hero'
import { Greeting } from './sections/Greeting'
import { LoveLetter } from './sections/LoveLetter'
import { Closing } from './sections/Closing'
import { Footer } from './sections/Footer'
import { CONFIG } from './config'

function App() {
  const [showWelcome, setShowWelcome] = useState(true)
  const [scrollProgress, setScrollProgress] = useState(0)
  const audioRef = useRef<HTMLAudioElement>(null)

  useEffect(() => {
    const handleScroll = () => {
      const totalScroll = document.documentElement.scrollHeight - window.innerHeight
      const currentScroll = window.scrollY
      setScrollProgress((currentScroll / totalScroll) * 100)
    }
    window.addEventListener('scroll', handleScroll)
    return () => window.removeEventListener('scroll', handleScroll)
  }, [])

  const handleEnter = () => {
    if (audioRef.current && CONFIG.assets.music) {
      audioRef.current.volume = 0
      audioRef.current.play().then(() => {
        let vol = 0
        const step = 0.4 / 30
        const fadeInterval = setInterval(() => {
          vol += step
          if (vol >= 0.4) {
            vol = 0.4
            clearInterval(fadeInterval)
          }
          if (audioRef.current) {
            audioRef.current.volume = vol
          }
        }, 50)
      }).catch(() => { })
    }
    setShowWelcome(false)
  }

  return (
    <div className="relative min-h-screen bg-bg">
      {CONFIG.assets.music && (
        <audio ref={audioRef} preload="auto" loop src={CONFIG.assets.music} className="hidden" />
      )}

      <WelcomeModal isVisible={showWelcome} onEnter={handleEnter} />

      {/* Scroll Progress Bar */}
      <div 
        className="fixed top-0 left-0 h-[2px] bg-gradient-to-r from-[#74a4d4] to-[#89c2d9] z-50 transition-all duration-150"
        style={{ width: `${scrollProgress}%` }}
      />

      <BackgroundOrbs />
      <Stardust />
      <FallingPetals />
      <main className="relative z-10 overflow-x-hidden">
        <Hero />
        <Greeting />
        <LoveLetter />
        <Closing />
        <Footer />
      </main>
    </div>
  )
}

export default App
