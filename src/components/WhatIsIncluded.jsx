import { motion } from 'framer-motion'
import { fadeUp, fadeLeft, stagger, VIEWPORT } from '../lib/motion'

const ITEMS = [
  { label: 'Guided posing', wide: true },
  { label: 'Outdoor location', wide: false },
  { label: 'Professional editing', wide: false },
  { label: 'High-resolution delivery', wide: true },
  { label: 'Delivered online', wide: false },
  { label: 'Optional cinematic reel', wide: true },
]

export default function WhatIsIncluded() {
  return (
    <section
      id="services"
      className="relative px-6 md:px-12 py-28 md:py-36 overflow-hidden"
      aria-label="What's Included"
    >
      <div className="max-w-7xl mx-auto">

        {/* ── Header ── */}
        <motion.div
          variants={stagger(0.1)}
          initial="hidden"
          whileInView="visible"
          viewport={VIEWPORT}
          className="mb-16 md:mb-20"
        >
          <motion.div variants={fadeLeft} className="flex items-center gap-3 mb-4">
            <span className="block w-6 h-[1px] bg-white/20" aria-hidden="true" />
            <span className="font-ui text-[10px] font-semibold tracking-[0.25em] uppercase text-[#9BA4B5]/60">
              Services
            </span>
          </motion.div>

          <motion.h2
            variants={fadeLeft}
            className="font-display font-bold leading-[1.05] tracking-tight text-white"
            style={{ fontSize: 'clamp(2.2rem, 4vw, 3.8rem)' }}
          >
            Every shoot includes.
          </motion.h2>
        </motion.div>

        {/* ── Brick Wall layout ── */}
        <motion.div
          variants={stagger(0.09, 0.05)}
          initial="hidden"
          whileInView="visible"
          viewport={VIEWPORT}
        >
          {/* Row 1 */}
          <div className="flex flex-wrap gap-3 mb-3">
            <BrickItem item={ITEMS[0]} flex="flex-[2_1_280px]" />
            <BrickItem item={ITEMS[1]} flex="flex-[1_1_160px]" />
            <BrickItem item={ITEMS[2]} flex="flex-[1_1_200px]" />
          </div>

          {/* Row 2 — offset */}
          <div className="flex flex-wrap gap-3 md:ml-[5%]">
            <BrickItem item={ITEMS[3]} flex="flex-[1.5_1_220px]" />
            <BrickItem item={ITEMS[4]} flex="flex-[1_1_140px]" />
            <BrickItem item={ITEMS[5]} flex="flex-[2_1_260px]" />
          </div>
        </motion.div>

        {/* ── Bottom note ── */}
        <motion.p
          initial={{ opacity: 0, y: 10 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={VIEWPORT}
          transition={{ delay: 0.5, duration: 0.6 }}
          className="font-ui text-[13px] font-light leading-relaxed text-[#9BA4B5]/60 mt-12 max-w-md"
        >
          All packages include everything above as a baseline.
          Premium tiers unlock additional locations, extended sessions, and advanced retouching.
        </motion.p>
      </div>
    </section>
  )
}

function BrickItem({ item, flex }) {
  return (
    <motion.div
      variants={fadeUp}
      className={[
        flex,
        'flex items-center gap-3',
        'px-6 py-4 rounded-xl',
        'bg-white/[0.02] border border-white/[0.07]',
        'backdrop-blur-sm',
        'hover:bg-white/[0.05] hover:border-white/[0.12]',
        'transition-all duration-200 cursor-default group',
      ].join(' ')}
    >
      <span
        className="shrink-0 w-5 h-5 rounded-full bg-white/[0.05] flex items-center justify-center group-hover:bg-[#38BDF8]/15 transition-colors duration-200"
        aria-hidden="true"
      >
        <svg viewBox="0 0 12 12" fill="none" className="w-2.5 h-2.5">
          <path
            d="M2 6l3 3 5-5"
            stroke="#38BDF8"
            strokeWidth="1.5"
            strokeLinecap="round"
            strokeLinejoin="round"
          />
        </svg>
      </span>

      <span className="font-ui text-[14px] font-medium text-white/65 group-hover:text-white/85 transition-colors duration-200 whitespace-nowrap">
        {item.label}
      </span>
    </motion.div>
  )
}
