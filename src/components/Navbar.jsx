import { useState, useEffect } from 'react'
import { motion, AnimatePresence } from 'framer-motion'

const NAV_LINKS = [
  { label: 'Work', href: '#work' },
  { label: 'Services', href: '#services' },
  { label: 'Pricing', href: '#pricing' },
  { label: 'About', href: '#about' },
]

const WHATSAPP_LINK = 'https://wa.me/213555130806'

export default function Navbar() {
  const [scrolled, setScrolled] = useState(false)
  const [menuOpen, setMenuOpen] = useState(false)

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 40)
    window.addEventListener('scroll', onScroll, { passive: true })
    return () => window.removeEventListener('scroll', onScroll)
  }, [])

  return (
    <>
      <motion.nav
        initial={{ y: -80, opacity: 0 }}
        animate={{ y: 0, opacity: 1 }}
        transition={{ duration: 0.7, ease: [0.22, 1, 0.36, 1] }}
        className={[
          'fixed top-4 left-4 right-4 z-50 transition-all duration-500',
          'flex items-center justify-between',
          'px-6 py-3.5 rounded-3xl',
          scrolled
            ? 'bg-[#0A192F]/90 backdrop-blur-xl border border-white/10 shadow-[0_8px_32px_rgba(5,13,26,0.5)]'
            : 'bg-transparent',
        ].join(' ')}
      >
        {/* Logo / Brand */}
        <a
          href="#"
          className="flex flex-col leading-none group cursor-pointer"
          aria-label="Mosabe — Home"
        >
          <span className="font-display text-xl font-bold text-white tracking-tight group-hover:text-[#38BDF8] transition-colors duration-200">
            Mosabe
          </span>
          <span className="font-ui text-[10px] font-light tracking-[0.2em] uppercase text-white/40 mt-0.5">
            Filmmaker · Photographer
          </span>
        </a>

        {/* Desktop nav links */}
        <ul className="hidden md:flex items-center gap-8" role="navigation">
          {NAV_LINKS.map(({ label, href }) => (
            <li key={label}>
              <a
                href={href}
                className="font-ui text-[13px] font-medium tracking-[0.1em] uppercase text-white/60 hover:text-white transition-colors duration-200 cursor-pointer"
              >
                {label}
              </a>
            </li>
          ))}
        </ul>

        {/* CTA Button */}
        <div className="hidden md:flex items-center gap-4">
          <a
            href={WHATSAPP_LINK}
            target="_blank"
            rel="noopener noreferrer"
            className={[
              'font-ui text-[13px] font-semibold tracking-[0.08em] uppercase',
              'px-5 py-2.5 rounded-2xl cursor-pointer',
              'bg-[#38BDF8] text-[#050D1A]',
              'hover:bg-white transition-all duration-200',
              'shadow-[0_4px_20px_rgba(56,189,248,0.35)] hover:shadow-[0_4px_24px_rgba(56,189,248,0.5)]',
            ].join(' ')}
          >
            Reserve Date
          </a>
        </div>

        {/* Mobile hamburger */}
        <button
          className="md:hidden flex flex-col gap-[5px] p-2 cursor-pointer"
          onClick={() => setMenuOpen((v) => !v)}
          aria-label={menuOpen ? 'Close menu' : 'Open menu'}
        >
          <motion.span
            animate={menuOpen ? { rotate: 45, y: 7 } : { rotate: 0, y: 0 }}
            transition={{ duration: 0.2 }}
            className="block w-6 h-[1.5px] bg-white rounded-full origin-center"
          />
          <motion.span
            animate={menuOpen ? { opacity: 0, scaleX: 0 } : { opacity: 1, scaleX: 1 }}
            transition={{ duration: 0.2 }}
            className="block w-4 h-[1.5px] bg-white/60 rounded-full"
          />
          <motion.span
            animate={menuOpen ? { rotate: -45, y: -7 } : { rotate: 0, y: 0 }}
            transition={{ duration: 0.2 }}
            className="block w-6 h-[1.5px] bg-white rounded-full origin-center"
          />
        </button>
      </motion.nav>

      {/* Mobile menu overlay */}
      <AnimatePresence>
        {menuOpen && (
          <motion.div
            key="mobile-menu"
            initial={{ opacity: 0, y: -16 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -16 }}
            transition={{ duration: 0.3, ease: [0.22, 1, 0.36, 1] }}
            className={[
              'fixed top-[4.5rem] left-4 right-4 z-40',
              'bg-[#0A192F]/95 backdrop-blur-2xl rounded-3xl',
              'border border-white/10',
              'px-6 py-8 flex flex-col gap-6',
              'shadow-[0_20px_60px_rgba(5,13,26,0.7)]',
            ].join(' ')}
          >
            {NAV_LINKS.map(({ label, href }, i) => (
              <motion.a
                key={label}
                href={href}
                initial={{ opacity: 0, x: -12 }}
                animate={{ opacity: 1, x: 0 }}
                transition={{ delay: i * 0.06, duration: 0.3 }}
                onClick={() => setMenuOpen(false)}
                className="font-display text-2xl font-medium text-white/80 hover:text-white transition-colors duration-200 cursor-pointer"
              >
                {label}
              </motion.a>
            ))}

            <motion.a
              href={WHATSAPP_LINK}
              target="_blank"
              rel="noopener noreferrer"
              initial={{ opacity: 0, y: 8 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.28, duration: 0.3 }}
              className={[
                'mt-2 text-center',
                'font-ui text-[14px] font-semibold tracking-[0.08em] uppercase',
                'px-6 py-3.5 rounded-2xl cursor-pointer',
                'bg-[#38BDF8] text-[#050D1A]',
                'shadow-[0_4px_20px_rgba(56,189,248,0.35)]',
              ].join(' ')}
            >
              Reserve Your Date
            </motion.a>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  )
}
