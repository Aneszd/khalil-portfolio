import { motion } from 'framer-motion'
import { fadeUp, fadeLeft, fadeRight, stagger, scaleIn, VIEWPORT } from '../lib/motion'

const FEATURES = [
  {
    number: '01',
    title: 'Professional Sony Setup',
    body: 'Full-frame cinema-grade Sony mirrorless system with prime lenses. Every frame is technically flawless — sharp, color-graded, and cinematic.',
    icon: (
      <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.4" className="w-6 h-6">
        <path d="M23 19a2 2 0 0 1-2 2H3a2 2 0 0 1-2-2V8a2 2 0 0 1 2-2h4l2-3h6l2 3h4a2 2 0 0 1 2 2z"/>
        <circle cx="12" cy="13" r="4"/>
      </svg>
    ),
  },
  {
    number: '02',
    title: 'Guided Posing',
    body: 'You never have to figure out what to do with your hands. I direct every frame so you look natural, confident, and authentically yourself.',
    icon: (
      <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.4" className="w-6 h-6">
        <path d="M17 21v-2a4 4 0 0 0-4-4H5a4 4 0 0 0-4 4v2"/>
        <circle cx="9" cy="7" r="4"/>
        <path d="M23 21v-2a4 4 0 0 0-3-3.87"/>
        <path d="M16 3.13a4 4 0 0 1 0 7.75"/>
      </svg>
    ),
  },
  {
    number: '03',
    title: 'Fast Edited Delivery',
    body: 'Professionally retouched high-res photos delivered online within days. Cinematic graduation reels available — 20–30 sec short film of your session.',
    icon: (
      <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.4" className="w-6 h-6">
        <polygon points="23 7 16 12 23 17 23 7"/>
        <rect x="1" y="5" width="15" height="14" rx="2" ry="2"/>
      </svg>
    ),
  },
]

export default function WhyChooseMe() {
  return (
    <section
      id="about"
      className="relative px-6 md:px-12 py-28 md:py-36"
      aria-label="Why Choose Mosabe"
    >
      <div className="max-w-7xl mx-auto">

        {/* ── Split header ── */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 lg:gap-16 mb-20 md:mb-24">

          <motion.div
            variants={stagger(0.1, 0.0)}
            initial="hidden"
            whileInView="visible"
            viewport={VIEWPORT}
            className="flex flex-col gap-4"
          >
            <motion.div variants={fadeLeft} className="flex items-center gap-3">
              <span className="block w-6 h-[1px] bg-white/20" aria-hidden="true" />
              <span className="font-ui text-[10px] font-semibold tracking-[0.25em] uppercase text-[#9BA4B5]/60">
                Who I Am
              </span>
            </motion.div>

            <motion.h2
              variants={fadeLeft}
              className="font-display font-bold leading-[1.05] tracking-tight text-white"
              style={{ fontSize: 'clamp(2.2rem, 4vw, 3.8rem)' }}
            >
              More than
              <br />
              just photos.
            </motion.h2>
          </motion.div>

          <motion.p
            variants={fadeRight}
            initial="hidden"
            whileInView="visible"
            viewport={VIEWPORT}
            className="font-ui text-[15px] font-light leading-[1.8] text-[#9BA4B5] lg:pt-16 max-w-md"
          >
            I don't just press a shutter button. I craft an experience — from scouting
            the right light to directing every pose — so what you receive feels like
            editorial art, not a snapshot.
          </motion.p>
        </div>

        {/* ── Features grid ── */}
        <motion.div
          variants={stagger(0.12, 0.1)}
          initial="hidden"
          whileInView="visible"
          viewport={VIEWPORT}
          className="grid grid-cols-1 md:grid-cols-3 gap-5"
        >
          {FEATURES.map((f) => (
            <motion.article
              key={f.number}
              variants={scaleIn}
              className={[
                'group relative flex flex-col gap-6 p-8 md:p-10',
                'rounded-3xl',
                'bg-white/[0.02] border border-white/[0.07]',
                'backdrop-blur-md',
                'hover:bg-white/[0.04] hover:border-white/[0.12]',
                'transition-all duration-300 cursor-default',
              ].join(' ')}
            >
              <span className="font-ui text-[11px] font-semibold tracking-[0.2em] uppercase text-white/20">
                {f.number}
              </span>

              <div className="text-white/25 group-hover:text-white/50 transition-colors duration-300">
                {f.icon}
              </div>

              <div className="flex flex-col gap-3 mt-auto">
                <h3 className="font-display text-xl font-semibold text-white leading-tight">
                  {f.title}
                </h3>
                <p className="font-ui text-[14px] font-light leading-[1.75] text-[#9BA4B5]">
                  {f.body}
                </p>
              </div>

              <div
                className="absolute bottom-0 left-8 right-8 h-[1px] bg-gradient-to-r from-transparent via-[#38BDF8]/25 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-500 rounded-full"
                aria-hidden="true"
              />
            </motion.article>
          ))}
        </motion.div>
      </div>
    </section>
  )
}
