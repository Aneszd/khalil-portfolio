import { useState } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import { fadeUp, fadeLeft, stagger, VIEWPORT } from '../lib/motion'
const FILTERS = ['All', 'Solo Portraits', 'Cinematic Moments']

const PHOTOS = [
  {
    id: 1,
    category: 'Solo Portraits',
    label: 'Golden Hour Portrait',
    span: 'row-span-2',
    image: "/assets/DSC00638.jpg",

  },
  {
    id: 2,
    category: 'Cinematic Moments',
    label: 'Ceremony Walk',
    span: 'row-span-2',
    image: "/assets/id5.JPG",
  },
  {
    id: 3,
    category: 'Solo Portraits',
    label: 'Cap & Gown',
    span: 'row-span-2',
    image: "/assets/IMG_5094.JPEG",
  },
  {
    id: 4,
    category: 'Cinematic Moments',
    label: 'Diploma Moment',
    span: 'row-span-2',
    image: "/assets/IMG_5095.JPEG",
  },
  {
    id: 5,
    category: 'Solo Portraits',
    label: 'Editorial Frame',
    span: 'row-span-2',
    image: "/assets/id1.jpg",
  },
  {
    id: 6,
    category: 'Cinematic Moments',
    label: 'Cinematic Still',
    span: 'row-span-2',
    image: "/assets/DSC08122.jpg",
  },
]

function PhotoCard({ photo }) {
  return (
    <motion.article
      layout
      initial={{ opacity: 0, scale: 0.96 }}
      animate={{ opacity: 1, scale: 1 }}
      exit={{ opacity: 0, scale: 0.94 }}
      transition={{ duration: 0.5, ease: [0.22, 1, 0.36, 1] }}
      className={['relative overflow-hidden rounded-3xl cursor-pointer group border border-white/[0.06]', photo.span].join(' ')}
      style={{ minHeight: photo.span ? '420px' : '220px' }}
    >
      {/* ── Background Layer (Image or Gradient) ── */}
      <div className="absolute inset-0 transition-transform duration-700 ease-out group-hover:scale-[1.08]">
        {photo.image ? (
          <img
            src={photo.image}
            alt={photo.label}
            className="w-full h-full object-cover"
          />
        ) : (
          <div
            className="w-full h-full"
            style={{ background: photo.gradient }}
          />
        )}
      </div>

      {/* ── Overlays ── */}
      {/* Subtle Grain/Noise Overlay */}
      <div
        className="absolute inset-0 opacity-[0.04] pointer-events-none"
        style={{
          backgroundImage:
            "url(\"data:image/svg+xml,%3Csvg viewBox='0 0 200 200' xmlns='http://www.w3.org/2000/svg'%3E%3Cfilter id='n'%3E%3CfeTurbulence type='fractalNoise' baseFrequency='0.75' numOctaves='4'/%3E%3C/filter%3E%3Crect width='100%25' height='100%25' filter='url(%23n)'/%3E%3C/svg%3E\")",
        }}
      />

      {/* Dark Overlay on Hover */}
      <div className="absolute inset-0 bg-gradient-to-t from-[#020614]/80 via-transparent to-transparent opacity-60 group-hover:opacity-90 transition-opacity duration-500" />

      {/* ── Content ── */}
      <div className="absolute bottom-0 left-0 right-0 p-6 translate-y-2 opacity-0 group-hover:translate-y-0 group-hover:opacity-100 transition-all duration-400">
        <span className="font-ui text-[10px] font-semibold tracking-[0.2em] uppercase text-white/50 block mb-1">
          {photo.category}
        </span>
        <p className="font-display text-lg font-medium text-white leading-tight">
          {photo.label}
        </p>
      </div>
    </motion.article>
  )
}

export default function Gallery() {
  const [active, setActive] = useState('All')

  const filtered =
    active === 'All' ? PHOTOS : PHOTOS.filter((p) => p.category === active)

  return (
    <section
      id="work"
      className="relative px-6 md:px-12 py-28 md:py-36 overflow-hidden"
      aria-label="Portfolio Gallery"
    >
      {/* Ambient spotlight — deep blue behind gallery */}
      <div
        aria-hidden="true"
        className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[80vw] h-[60vw] pointer-events-none"
        style={{
          background:
            'radial-gradient(ellipse at center, rgba(11,48,154,0.22) 0%, rgba(32,86,212,0.10) 40%, transparent 70%)',
          filter: 'blur(80px)',
        }}
      />

      <div className="relative z-10 max-w-7xl mx-auto">

        {/* ── Split header ── */}
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-8 mb-14">

          <motion.div
            variants={stagger(0.1)}
            initial="hidden"
            whileInView="visible"
            viewport={VIEWPORT}
            className="flex flex-col gap-3"
          >
            <motion.div variants={fadeLeft} className="flex items-center gap-3">
              <span className="block w-6 h-[1px] bg-white/20" aria-hidden="true" />
              <span className="font-ui text-[10px] font-semibold tracking-[0.25em] uppercase text-[#9BA4B5]/60">
                Portfolio
              </span>
            </motion.div>

            <motion.h2
              variants={fadeLeft}
              className="font-display font-bold leading-[1.05] tracking-tight text-white"
              style={{ fontSize: 'clamp(2rem, 3.8vw, 3.5rem)' }}
            >
              Recent Graduation
              <br />
              Stories.
            </motion.h2>
          </motion.div>

          {/* Filter pills */}
          <motion.div
            initial={{ opacity: 0, y: 12 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={VIEWPORT}
            transition={{ duration: 0.6, ease: [0.22, 1, 0.36, 1] }}
            className="flex gap-2 flex-wrap"
            role="group"
            aria-label="Filter gallery"
          >
            {FILTERS.map((f) => (
              <button
                key={f}
                onClick={() => setActive(f)}
                className={[
                  'font-ui text-[12px] font-medium tracking-[0.08em] uppercase',
                  'px-5 py-2.5 rounded-full cursor-pointer',
                  'transition-all duration-200',
                  active === f
                    ? 'bg-white text-[#020614] shadow-[0_4px_20px_rgba(255,255,255,0.1)]'
                    : 'bg-white/[0.03] text-white/40 hover:bg-white/[0.07] hover:text-white/70 border border-white/10',
                ].join(' ')}
              >
                {f}
              </button>
            ))}
          </motion.div>
        </div>

        {/* ── Asymmetric masonry grid ── */}
        <motion.div
          layout
          className="grid grid-cols-1 md:grid-cols-3 auto-rows-[220px] gap-4"
        >
          <AnimatePresence mode="popLayout">
            {filtered.map((photo) => (
              <PhotoCard key={photo.id} photo={photo} />
            ))}
          </AnimatePresence>
        </motion.div>

        <motion.p
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          viewport={VIEWPORT}
          transition={{ delay: 0.4, duration: 0.6 }}
          className="font-ui text-[11px] tracking-[0.2em] uppercase text-white/20 text-center mt-10"
        >
          More work available on request
        </motion.p>
      </div>
    </section>
  )
}
