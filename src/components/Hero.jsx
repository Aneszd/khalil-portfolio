import { useRef } from 'react'
import { motion, useScroll, useTransform } from 'framer-motion'

const WHATSAPP_LINK = 'https://wa.me/213555130806'

/* Staggered reveal container */
const containerVariants = {
  hidden: {},
  visible: {
    transition: { staggerChildren: 0.12, delayChildren: 0.3 },
  },
}

const fadeUp = {
  hidden: { opacity: 0, y: 28 },
  visible: { opacity: 1, y: 0, transition: { duration: 0.8, ease: [0.22, 1, 0.36, 1] } },
}

/* Animated stat counter */
function Stat({ value, label }) {
  return (
    <motion.div variants={fadeUp} className="flex flex-col gap-0.5">
      <span className="font-display text-3xl md:text-4xl font-bold text-white leading-none">
        {value}
      </span>
      <span className="font-ui text-[11px] font-medium tracking-[0.18em] uppercase text-white/40">
        {label}
      </span>
    </motion.div>
  )
}

export default function Hero() {
  const sectionRef = useRef(null)
  const { scrollYProgress } = useScroll({
    target: sectionRef,
    offset: ['start start', 'end start'],
  })

  /* Subtle parallax on portrait */
  const portraitY = useTransform(scrollYProgress, [0, 1], ['0%', '12%'])
  /* Fade out hero content on scroll */
  const contentOpacity = useTransform(scrollYProgress, [0, 0.45], [1, 0])

  return (
    <section
      ref={sectionRef}
      id="hero"
      aria-label="Hero — Mosabe Filmmaker & Photographer"
      className="relative min-h-screen overflow-hidden"
      style={{
        background:
          'radial-gradient(ellipse 90% 70% at 65% 40%, #1E4A7A 0%, #0A192F 45%, #050D1A 100%)',
      }}
    >
      {/* ── Atmospheric glow orbs ── */}
      <div
        aria-hidden="true"
        className="absolute top-[-10%] right-[-5%] w-[55vw] h-[55vw] rounded-full pointer-events-none"
        style={{
          background:
            'radial-gradient(circle, rgba(56,189,248,0.12) 0%, transparent 70%)',
          filter: 'blur(40px)',
        }}
      />
      <div
        aria-hidden="true"
        className="absolute bottom-[10%] left-[-10%] w-[40vw] h-[40vw] rounded-full pointer-events-none"
        style={{
          background:
            'radial-gradient(circle, rgba(30,74,122,0.5) 0%, transparent 70%)',
          filter: 'blur(60px)',
        }}
      />

      {/* ── Main content grid ── */}
      <motion.div
        style={{ opacity: contentOpacity }}
        className="relative z-10 max-w-7xl mx-auto px-6 md:px-12 pt-36 md:pt-40 pb-32 md:pb-40 min-h-screen flex items-center"
      >
        <div className="w-full grid grid-cols-1 lg:grid-cols-2 gap-12 lg:gap-0 items-center">

          {/* ── LEFT: Copy ── */}
          <motion.div
            variants={containerVariants}
            initial="hidden"
            animate="visible"
            className="flex flex-col gap-8 max-w-xl"
          >
            {/* Category label */}
            <motion.div variants={fadeUp} className="flex items-center gap-3">
              <span className="block w-8 h-[1px] bg-[#38BDF8]" aria-hidden="true" />
              <span className="font-ui text-[11px] font-semibold tracking-[0.25em] uppercase text-[#38BDF8]">
                Graduation · Portraits · Moments
              </span>
            </motion.div>

            {/* Main headline */}
            <motion.h1
              variants={fadeUp}
              className="font-display font-bold leading-[1.05] tracking-tight text-white"
              style={{ fontSize: 'clamp(2.6rem, 5.5vw, 5rem)' }}
            >
              Your Graduation
              <br />
              <em className="not-italic text-glow-cyan" style={{ color: '#38BDF8' }}>
                Deserves
              </em>{' '}
              More
              <br />
              Than Phone Photos.
            </motion.h1>

            {/* Body copy */}
            <motion.p
              variants={fadeUp}
              className="font-ui text-[15px] font-light leading-relaxed text-white/55 max-w-md"
            >
              Cinematic storytelling for the milestone that defines your journey.
              Every frame, intentional. Every memory, permanent.
            </motion.p>

            {/* CTA row */}
            <motion.div variants={fadeUp} className="flex flex-wrap items-center gap-4 pt-2">
              <a
                href={WHATSAPP_LINK}
                target="_blank"
                rel="noopener noreferrer"
                className={[
                  'font-ui text-[13px] font-semibold tracking-[0.1em] uppercase',
                  'px-8 py-4 rounded-3xl cursor-pointer',
                  'bg-[#38BDF8] text-[#050D1A]',
                  'hover:bg-white transition-all duration-200',
                  'shadow-[0_8px_30px_rgba(56,189,248,0.4)] hover:shadow-[0_8px_40px_rgba(56,189,248,0.6)]',
                  'active:scale-[0.98]',
                ].join(' ')}
              >
                Reserve Your Date
              </a>

              <a
                href="#work"
                className={[
                  'font-ui text-[13px] font-medium tracking-[0.1em] uppercase',
                  'px-6 py-4 rounded-3xl cursor-pointer',
                  'border border-white/15 text-white/70',
                  'hover:border-white/30 hover:text-white transition-all duration-200',
                ].join(' ')}
              >
                View Work
              </a>
            </motion.div>

            {/* Stats row */}
            <motion.div
              variants={containerVariants}
              className="flex gap-10 pt-6 border-t border-white/8"
            >

            </motion.div>
          </motion.div>

          {/* ── RIGHT: Portrait Section ── */}
          <motion.div
            initial={{ opacity: 0, scale: 1.04 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 1.2, ease: [0.22, 1, 0.36, 1], delay: 0.2 }}
            className="hidden lg:flex justify-end items-center relative"
          >
            <motion.div
              style={{ y: portraitY }}
              className="relative w-[420px] xl:w-[480px] aspect-[3/4]"
            >
              {/* Portrait frame */}
              <div
                className={[
                  'w-full h-full rounded-[2rem] overflow-hidden relative group',
                  'bg-gradient-to-br from-[#163354] via-[#0F2540] to-[#050D1A]',
                  'border border-white/15',
                  'shadow-[0_40px_100px_rgba(5,13,26,0.8),inset_0_1px_0_rgba(255,255,255,0.06)]',
                ].join(' ')}
              >
                {/* Actual Portrait Image */}
                <img
                  src="/assets/id0.jpg"
                  alt="Mosabe — Filmmaker and Photographer"
                  className="w-full h-full object-cover object-top transition-transform duration-700 group-hover:scale-[1.04]"
                />

                {/* Modern bottom overlay for clean typography layout */}
                <div
                  aria-hidden="true"
                  className="absolute inset-0 flex items-end p-8 pointer-events-none"
                  style={{
                    background:
                      'linear-gradient(to top, rgba(5,13,26,0.8) 0%, rgba(5,13,26,0.2) 35%, transparent 100%)',
                  }}
                />
              </div>



              {/* Top-right accent dot */}
              <motion.div
                initial={{ scale: 0, opacity: 0 }}
                animate={{ scale: 1, opacity: 1 }}
                transition={{ delay: 1.1, duration: 0.5 }}
                className="absolute -top-4 -right-4 w-8 h-8 rounded-full"
                style={{
                  background: 'radial-gradient(circle, #38BDF8 0%, rgba(56,189,248,0.2) 70%)',
                  boxShadow: '0 0 20px rgba(56,189,248,0.5)',
                }}
                aria-hidden="true"
              />
            </motion.div>
          </motion.div>

        </div>
      </motion.div>

      {/* Scroll indicator */}
      <motion.div
        initial={{ opacity: 0, y: 8 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 1.5, duration: 0.6 }}
        className="absolute bottom-10 left-1/2 -translate-x-1/2 z-10 flex flex-col items-center gap-2 cursor-pointer"
        onClick={() => document.getElementById('work')?.scrollIntoView({ behavior: 'smooth' })}
        role="button"
        aria-label="Scroll down"
        tabIndex={0}
        onKeyDown={(e) => e.key === 'Enter' && document.getElementById('work')?.scrollIntoView({ behavior: 'smooth' })}
      >
        <span className="font-ui text-[9px] tracking-[0.25em] uppercase text-white/30">
          Scroll
        </span>
        <motion.div
          animate={{ y: [0, 6, 0] }}
          transition={{ repeat: Infinity, duration: 1.8, ease: 'easeInOut' }}
          className="w-[1px] h-8 bg-gradient-to-b from-white/30 to-transparent"
          aria-hidden="true"
        />
      </motion.div>
    </section>
  )
}