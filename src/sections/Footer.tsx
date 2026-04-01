import { CONFIG } from '../config'

export function Footer() {
  return (
    <footer className="relative z-10 py-10 md:py-14 px-5">
      <div className="max-w-[500px] mx-auto">
        {/* Top border */}
        <div className="w-full h-px mb-8 bg-gradient-to-r from-transparent via-[rgba(116,164,212,0.12)] to-transparent" />

        <div className="flex flex-col items-center gap-3">
          {/* Made with love */}
          <p className="text-[#74a4d4]/25 text-[9px] tracking-[0.4em] uppercase font-body">
            made with 💙
          </p>

          {/* Date */}
          <p className="text-[#74a4d4]/35 text-[10px] tracking-[0.2em] uppercase font-body">
            {CONFIG.footer.text}
          </p>
        </div>
      </div>
    </footer>
  )
}
