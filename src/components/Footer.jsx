import { motion } from 'framer-motion'
import { VIEWPORT, EASE_EXPO } from '../lib/motion'

const NAV_LINKS = [
  { label: 'Work', href: '#work' },
  { label: 'Services', href: '#services' },
  { label: 'Pricing', href: '#pricing' },
  { label: 'About', href: '#about' },
  { label: 'Process', href: '#process' },
]

const WHATSAPP = 'https://wa.me/213555130806'

export default function Footer() {
  return (
    <footer
      className="relative px-6 md:px-12 pt-16 pb-10 border-t border-white/[0.05]"
      aria-label="Site footer"
    >
      <div className="max-w-7xl mx-auto">

        {/* ── Main footer row ── */}
        <motion.div
          initial={{ opacity: 0, y: 16 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={VIEWPORT}
          transition={{ duration: 0.8, ease: EASE_EXPO }}
          className="flex flex-col md:flex-row items-start md:items-center justify-between gap-10"
        >
          {/* Left: branding */}
          <div className="flex flex-col gap-2">
            <a
              href="#"
              className="flex flex-col leading-none group cursor-pointer"
              aria-label="Mosabe — Back to top"
            >
              <span className="font-display text-2xl font-bold text-white group-hover:text-[#38BDF8] transition-colors duration-200">
                Mosabe
              </span>
              <span className="font-ui text-[10px] font-light tracking-[0.22em] uppercase text-[#9BA4B5]/40 mt-1">
                Filmmaker · Photographer
              </span>
            </a>
          </div>

          {/* Center: nav */}
          <nav aria-label="Footer navigation">
            <ul className="flex flex-wrap items-center gap-x-7 gap-y-3">
              {NAV_LINKS.map(({ label, href }) => (
                <li key={label}>
                  <a
                    href={href}
                    className="font-ui text-[11px] font-medium tracking-[0.12em] uppercase text-[#9BA4B5]/40 hover:text-[#9BA4B5]/80 transition-colors duration-200 cursor-pointer"
                  >
                    {label}
                  </a>
                </li>
              ))}
            </ul>
          </nav>

          {/* Right: WhatsApp pill */}
          <a
            href={WHATSAPP}
            target="_blank"
            rel="noopener noreferrer"
            className={[
              'font-ui text-[11px] font-semibold tracking-[0.12em] uppercase',
              'flex items-center gap-2',
              'px-5 py-2.5 rounded-2xl cursor-pointer',
              'border border-white/[0.08] text-[#9BA4B5]/50',
              'hover:border-[#38BDF8]/30 hover:text-[#38BDF8] transition-all duration-200',
            ].join(' ')}
          >
            <svg viewBox="0 0 24 24" fill="currentColor" className="w-3.5 h-3.5" aria-hidden="true">
              <path d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51-.173-.008-.371-.01-.57-.01-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347m-5.421 7.403h-.004a9.87 9.87 0 01-5.031-1.378l-.361-.214-3.741.982.998-3.648-.235-.374a9.86 9.86 0 01-1.51-5.26c.001-5.45 4.436-9.884 9.888-9.884 2.64 0 5.122 1.03 6.988 2.898a9.825 9.825 0 012.893 6.994c-.003 5.45-4.437 9.884-9.885 9.884m8.413-18.297A11.815 11.815 0 0012.05 0C5.495 0 .16 5.335.157 11.892c0 2.096.547 4.142 1.588 5.945L.057 24l6.305-1.654a11.882 11.882 0 005.683 1.448h.005c6.554 0 11.89-5.335 11.893-11.893a11.821 11.821 0 00-3.48-8.413z"/>
            </svg>
            WhatsApp
          </a>
        </motion.div>

        {/* ── Bottom bar ── */}
        <motion.div
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          viewport={VIEWPORT}
          transition={{ delay: 0.3, duration: 0.7 }}
          className="mt-12 pt-8 border-t border-white/[0.04] flex flex-col md:flex-row items-center justify-between gap-4"
        >
          <p className="font-ui text-[11px] tracking-[0.12em] text-[#9BA4B5]/30">
            © 2026 Mosabe. Made with intention.
          </p>
          <p className="font-ui text-[11px] tracking-[0.1em] text-[#9BA4B5]/20">
            Algeria · Filmmaker · Photographer
          </p>
        </motion.div>
      </div>
    </footer>
  )
}
